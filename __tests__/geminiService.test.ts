import axios from 'axios';
import { generateSensitivity } from '../services/geminiService';

jest.mock('axios');
const post = axios.post as jest.Mock;

const request = {
  deviceType: 'phone',
  deviceModel: 'iPhone 13',
  controlSetup: '4-finger',
  playstyle: 'Balanced',
  gyroscopeEnabled: false,
};

const scopes = {
  noScope: 100, redDot: 60, twoX: 45, threeX: 35, fourX: 25, sixX: 18, eightX: 12,
};
const settings = {
  camera: { freeLook: 100, ...scopes },
  adsCamera: { ...scopes },
  gyroscope: { enabled: true, ...scopes, redDot: 999 },
};

const reply = (body: unknown) => ({
  data: { candidates: [{ content: { parts: [{ text: JSON.stringify(body) }] } }] },
});

beforeEach(() => {
  post.mockReset();
  process.env.EXPO_PUBLIC_GEMINI_API_KEY = 'test-key';
});
afterAll(() => {
  delete process.env.EXPO_PUBLIC_GEMINI_API_KEY;
});

it('makes no network call when no API key is configured', async () => {
  delete process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  await expect(generateSensitivity(request)).rejects.toThrow();
  expect(post).not.toHaveBeenCalled();
});

it('calls a current model and keeps the key out of the URL', async () => {
  post.mockResolvedValue(reply({ settings, explanation: 'why', tips: ['a'] }));
  await generateSensitivity(request);
  const [url, , config] = post.mock.calls[0];
  expect(url).toContain('/models/gemini-3.8-flash:generateContent');
  expect(url).not.toContain('test-key');
  expect(config.headers['x-goog-api-key']).toBe('test-key');
});

it('rejects a reply that is missing a section', async () => {
  const { gyroscope, ...partial } = settings;
  post.mockResolvedValue(reply({ settings: partial, explanation: 'why', tips: [] }));
  await expect(generateSensitivity(request)).rejects.toThrow();
});

it('caps values at 300 and takes the gyroscope switch from the player', async () => {
  post.mockResolvedValue(reply({ settings, explanation: 'why', tips: ['a'] }));
  const result = await generateSensitivity(request);
  expect(result.settings.gyroscope.redDot).toBe(300);
  expect(result.settings.gyroscope.enabled).toBe(false);
});
