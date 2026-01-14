// Gemini AI Service for Sensitivity Generation
import axios from 'axios';
import { SensitivitySettings } from '../types';

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || 'YOUR_API_KEY_HERE';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';

interface GenerateSensitivityRequest {
  deviceType: string;
  deviceModel: string;
  controlSetup: string;
  playstyle: string;
  gyroscopeEnabled: boolean;
  currentSensitivity?: SensitivitySettings;
  additionalInfo?: string;
}

export const generateSensitivity = async (
  request: GenerateSensitivityRequest
): Promise<{ settings: SensitivitySettings; explanation: string; tips: string[] }> => {
  const prompt = `You are an expert BGMI/PUBG Mobile sensitivity advisor. Generate optimal sensitivity settings based on the following player profile:

Device Type: ${request.deviceType}
Device Model: ${request.deviceModel}
Control Setup: ${request.controlSetup}
Playstyle: ${request.playstyle}
Gyroscope: ${request.gyroscopeEnabled ? 'Enabled' : 'Disabled'}
${request.additionalInfo ? `Additional Info: ${request.additionalInfo}` : ''}

Please provide:
1. Complete sensitivity settings (camera, ADS, gyroscope) with values between 0-300%
2. Detailed explanation of why these settings work for this profile
3. 5-7 practical tips for using these settings effectively

Format your response as JSON with this structure:
{
  "settings": {
    "camera": {
      "freeLook": number,
      "noScope": number,
      "redDot": number,
      "twoX": number,
      "threeX": number,
      "fourX": number,
      "sixX": number,
      "eightX": number
    },
    "adsCamera": {
      "noScope": number,
      "redDot": number,
      "twoX": number,
      "threeX": number,
      "fourX": number,
      "sixX": number,
      "eightX": number
    },
    "gyroscope": {
      "enabled": boolean,
      "noScope": number,
      "redDot": number,
      "twoX": number,
      "threeX": number,
      "fourX": number,
      "sixX": number,
      "eightX": number
    }
  },
  "explanation": "detailed explanation here",
  "tips": ["tip1", "tip2", "tip3", "tip4", "tip5"]
}`;

  try {
    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        }
      },
      {
        headers: {
          'Content-Type': 'application/json',
        }
      }
    );

    const text = response.data.candidates[0].content.parts[0].text;

    // Extract JSON from markdown code blocks if present
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/\{[\s\S]*\}/);
    const jsonText = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : text;

    const result = JSON.parse(jsonText);

    return {
      settings: result.settings,
      explanation: result.explanation,
      tips: result.tips
    };
  } catch (error) {
    console.error('Error generating sensitivity:', error);
    throw new Error('Failed to generate sensitivity settings. Please try again.');
  }
};

export const analyzeSensitivity = async (
  currentSettings: SensitivitySettings,
  deviceInfo: string
): Promise<string> => {
  const prompt = `Analyze these BGMI sensitivity settings and provide recommendations for improvement:

Settings: ${JSON.stringify(currentSettings)}
Device: ${deviceInfo}

Provide a detailed analysis covering:
1. Overall balance of the settings
2. Potential issues or inconsistencies
3. Specific recommendations for improvement
4. How these settings compare to pro player standards`;

  try {
    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [{
          parts: [{ text: prompt }]
        }]
      }
    );

    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Error analyzing sensitivity:', error);
    throw new Error('Failed to analyze settings.');
  }
};
