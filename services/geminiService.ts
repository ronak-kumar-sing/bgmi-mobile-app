// Gemini AI service for sensitivity generation.
//
// EXPO_PUBLIC_* values are copied into the JavaScript bundle, so anyone holding
// the app can read the key. Only set it for local development or a personal
// build. A published app should call a server that holds the key instead.
import axios from 'axios';
import { SensitivitySettings } from '../types';

const DEFAULT_MODEL = 'gemini-3.8-flash';
const API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const MAX_VALUE = 300;
const TIMEOUT_MS = 30_000;

interface GenerateSensitivityRequest {
  deviceType: string;
  deviceModel: string;
  controlSetup: string;
  playstyle: string;
  gyroscopeEnabled: boolean;
  additionalInfo?: string;
}

export interface GeneratedSensitivity {
  settings: SensitivitySettings;
  explanation: string;
  tips: string[];
}

export const isAiConfigured = (): boolean => Boolean(process.env.EXPO_PUBLIC_GEMINI_API_KEY);

const SCOPES = ['noScope', 'redDot', 'twoX', 'threeX', 'fourX', 'sixX', 'eightX'] as const;

// The model can return anything, so every number is checked before the UI reads it.
const readValues = <K extends string>(
  section: unknown,
  keys: readonly K[]
): Record<K, number> => {
  const source = (section ?? {}) as Record<string, unknown>;
  const values = {} as Record<K, number>;
  for (const key of keys) {
    const value = source[key];
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
      throw new Error(`AI reply has no usable value for "${key}"`);
    }
    values[key] = Math.min(MAX_VALUE, Math.round(value));
  }
  return values;
};

export const parseSensitivityReply = (
  text: string,
  gyroscopeEnabled: boolean
): GeneratedSensitivity => {
  // The reply may be wrapped in a Markdown code block.
  const json = text.match(/\{[\s\S]*\}/)?.[0] ?? text;
  const reply = JSON.parse(json);

  return {
    settings: {
      camera: readValues(reply?.settings?.camera, ['freeLook', ...SCOPES]),
      adsCamera: readValues(reply?.settings?.adsCamera, SCOPES),
      gyroscope: {
        ...readValues(reply?.settings?.gyroscope, SCOPES),
        enabled: gyroscopeEnabled,
      },
    },
    explanation: typeof reply?.explanation === 'string' ? reply.explanation : '',
    tips: Array.isArray(reply?.tips)
      ? reply.tips.filter((tip: unknown): tip is string => typeof tip === 'string')
      : [],
  };
};

export const generateSensitivity = async (
  request: GenerateSensitivityRequest
): Promise<GeneratedSensitivity> => {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('AI mode is not configured');
  }
  const model = process.env.EXPO_PUBLIC_GEMINI_MODEL || DEFAULT_MODEL;

  const prompt = `You are an expert BGMI/PUBG Mobile sensitivity advisor. Generate sensitivity settings for this player:

Device Type: ${request.deviceType}
Device Model: ${request.deviceModel}
Control Setup: ${request.controlSetup}
Playstyle: ${request.playstyle}
Gyroscope: ${request.gyroscopeEnabled ? 'Enabled' : 'Disabled'}
${request.additionalInfo ? `Additional Info: ${request.additionalInfo}` : ''}

Every value is a percentage between 0 and ${MAX_VALUE}. Always include all three sections.
Reply with JSON only, in this shape:
{
  "settings": {
    "camera": { "freeLook": 0, "noScope": 0, "redDot": 0, "twoX": 0, "threeX": 0, "fourX": 0, "sixX": 0, "eightX": 0 },
    "adsCamera": { "noScope": 0, "redDot": 0, "twoX": 0, "threeX": 0, "fourX": 0, "sixX": 0, "eightX": 0 },
    "gyroscope": { "noScope": 0, "redDot": 0, "twoX": 0, "threeX": 0, "fourX": 0, "sixX": 0, "eightX": 0 }
  },
  "explanation": "why these settings suit this player",
  "tips": ["5 short practical tips"]
}`;

  const response = await axios.post(
    `${API_BASE}/${model}:generateContent`,
    {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' },
    },
    {
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      timeout: TIMEOUT_MS,
    }
  );

  const parts: { text?: string; thought?: boolean }[] =
    response.data?.candidates?.[0]?.content?.parts ?? [];
  const text = parts
    .filter((part) => !part.thought)
    .map((part) => part.text ?? '')
    .join('');

  return parseSensitivityReply(text, request.gyroscopeEnabled);
};
