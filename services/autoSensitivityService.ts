// Auto Sensitivity Generator Service
// Based on MK-PUBG-Mobile-Tool approach - device-specific optimization

import { SensitivitySettings } from '../types';

// Device profiles with optimized sensitivity presets
interface DeviceProfile {
  name: string;
  screenSize: 'small' | 'medium' | 'large' | 'tablet';
  processor: 'low' | 'mid' | 'high' | 'flagship';
  gyroQuality: 'none' | 'basic' | 'good' | 'excellent';
  refreshRate: 60 | 90 | 120 | 144;
}

// Preset sensitivity configurations based on device capabilities
const sensitivityPresets = {
  // Low-end devices (2-3GB RAM, older processors)
  lowEnd: {
    camera: {
      freeLook: 85,
      noScope: 95,
      redDot: 60,
      twoX: 45,
      threeX: 35,
      fourX: 25,
      sixX: 18,
      eightX: 12,
    },
    adsCamera: {
      noScope: 90,
      redDot: 55,
      twoX: 42,
      threeX: 32,
      fourX: 22,
      sixX: 15,
      eightX: 10,
    },
    gyroscope: {
      enabled: false,
      noScope: 200,
      redDot: 200,
      twoX: 180,
      threeX: 160,
      fourX: 140,
      sixX: 100,
      eightX: 80,
    },
  },

  // Mid-range devices (4-6GB RAM)
  midRange: {
    camera: {
      freeLook: 95,
      noScope: 100,
      redDot: 70,
      twoX: 55,
      threeX: 45,
      fourX: 35,
      sixX: 25,
      eightX: 18,
    },
    adsCamera: {
      noScope: 95,
      redDot: 65,
      twoX: 52,
      threeX: 42,
      fourX: 32,
      sixX: 22,
      eightX: 15,
    },
    gyroscope: {
      enabled: true,
      noScope: 250,
      redDot: 250,
      twoX: 220,
      threeX: 190,
      fourX: 160,
      sixX: 120,
      eightX: 90,
    },
  },

  // High-end devices (8GB+ RAM, flagship processors)
  highEnd: {
    camera: {
      freeLook: 100,
      noScope: 110,
      redDot: 85,
      twoX: 70,
      threeX: 55,
      fourX: 45,
      sixX: 32,
      eightX: 22,
    },
    adsCamera: {
      noScope: 105,
      redDot: 80,
      twoX: 65,
      threeX: 52,
      fourX: 42,
      sixX: 28,
      eightX: 18,
    },
    gyroscope: {
      enabled: true,
      noScope: 300,
      redDot: 300,
      twoX: 270,
      threeX: 240,
      fourX: 200,
      sixX: 160,
      eightX: 120,
    },
  },

  // Tablets/iPads
  tablet: {
    camera: {
      freeLook: 110,
      noScope: 115,
      redDot: 90,
      twoX: 75,
      threeX: 60,
      fourX: 50,
      sixX: 35,
      eightX: 25,
    },
    adsCamera: {
      noScope: 110,
      redDot: 85,
      twoX: 70,
      threeX: 55,
      fourX: 45,
      sixX: 32,
      eightX: 22,
    },
    gyroscope: {
      enabled: true,
      noScope: 280,
      redDot: 280,
      twoX: 250,
      threeX: 220,
      fourX: 180,
      sixX: 140,
      eightX: 100,
    },
  },
};

// Playstyle modifiers
const playstyleModifiers = {
  Aggressive: {
    cameraMultiplier: 1.15,
    adsMultiplier: 1.1,
    gyroMultiplier: 1.1,
  },
  Balanced: {
    cameraMultiplier: 1.0,
    adsMultiplier: 1.0,
    gyroMultiplier: 1.0,
  },
  Passive: {
    cameraMultiplier: 0.9,
    adsMultiplier: 0.85,
    gyroMultiplier: 0.9,
  },
};

// Control setup modifiers
const controlSetupModifiers = {
  '2-finger': {
    cameraMultiplier: 0.85,
    adsMultiplier: 0.8,
  },
  '3-finger': {
    cameraMultiplier: 0.95,
    adsMultiplier: 0.9,
  },
  '4-finger': {
    cameraMultiplier: 1.0,
    adsMultiplier: 1.0,
  },
  '5-finger': {
    cameraMultiplier: 1.1,
    adsMultiplier: 1.05,
  },
};

// Device detection database
const deviceDatabase: Record<string, DeviceProfile> = {
  // iPhones
  'iphone 15 pro max': { name: 'iPhone 15 Pro Max', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'iphone 15 pro': { name: 'iPhone 15 Pro', screenSize: 'medium', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'iphone 15': { name: 'iPhone 15', screenSize: 'medium', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 60 },
  'iphone 14 pro max': { name: 'iPhone 14 Pro Max', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'iphone 14 pro': { name: 'iPhone 14 Pro', screenSize: 'medium', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'iphone 14': { name: 'iPhone 14', screenSize: 'medium', processor: 'high', gyroQuality: 'excellent', refreshRate: 60 },
  'iphone 13 pro max': { name: 'iPhone 13 Pro Max', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'iphone 13 pro': { name: 'iPhone 13 Pro', screenSize: 'medium', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'iphone 13': { name: 'iPhone 13', screenSize: 'medium', processor: 'high', gyroQuality: 'excellent', refreshRate: 60 },
  'iphone 12 pro max': { name: 'iPhone 12 Pro Max', screenSize: 'large', processor: 'high', gyroQuality: 'excellent', refreshRate: 60 },
  'iphone 12 pro': { name: 'iPhone 12 Pro', screenSize: 'medium', processor: 'high', gyroQuality: 'excellent', refreshRate: 60 },
  'iphone 12': { name: 'iPhone 12', screenSize: 'medium', processor: 'high', gyroQuality: 'excellent', refreshRate: 60 },
  'iphone 11 pro max': { name: 'iPhone 11 Pro Max', screenSize: 'large', processor: 'high', gyroQuality: 'excellent', refreshRate: 60 },
  'iphone 11 pro': { name: 'iPhone 11 Pro', screenSize: 'medium', processor: 'high', gyroQuality: 'excellent', refreshRate: 60 },
  'iphone 11': { name: 'iPhone 11', screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 60 },
  'iphone se': { name: 'iPhone SE', screenSize: 'small', processor: 'mid', gyroQuality: 'good', refreshRate: 60 },

  // iPads
  'ipad pro 12.9': { name: 'iPad Pro 12.9', screenSize: 'tablet', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'ipad pro 11': { name: 'iPad Pro 11', screenSize: 'tablet', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'ipad air': { name: 'iPad Air', screenSize: 'tablet', processor: 'high', gyroQuality: 'excellent', refreshRate: 60 },
  'ipad mini': { name: 'iPad Mini', screenSize: 'tablet', processor: 'high', gyroQuality: 'excellent', refreshRate: 60 },
  'ipad': { name: 'iPad', screenSize: 'tablet', processor: 'mid', gyroQuality: 'good', refreshRate: 60 },

  // Samsung Galaxy S series
  'samsung s24 ultra': { name: 'Samsung S24 Ultra', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'samsung s24+': { name: 'Samsung S24+', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'samsung s24': { name: 'Samsung S24', screenSize: 'medium', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'samsung s23 ultra': { name: 'Samsung S23 Ultra', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'samsung s23+': { name: 'Samsung S23+', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'samsung s23': { name: 'Samsung S23', screenSize: 'medium', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'samsung s22 ultra': { name: 'Samsung S22 Ultra', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'samsung s22+': { name: 'Samsung S22+', screenSize: 'large', processor: 'high', gyroQuality: 'excellent', refreshRate: 120 },
  'samsung s22': { name: 'Samsung S22', screenSize: 'medium', processor: 'high', gyroQuality: 'excellent', refreshRate: 120 },
  'samsung s21 ultra': { name: 'Samsung S21 Ultra', screenSize: 'large', processor: 'high', gyroQuality: 'excellent', refreshRate: 120 },
  'samsung s21': { name: 'Samsung S21', screenSize: 'medium', processor: 'high', gyroQuality: 'excellent', refreshRate: 120 },
  'galaxy s24 ultra': { name: 'Samsung S24 Ultra', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'galaxy s23 ultra': { name: 'Samsung S23 Ultra', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },

  // Samsung Galaxy A series
  'samsung a54': { name: 'Samsung A54', screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 120 },
  'samsung a53': { name: 'Samsung A53', screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 120 },
  'samsung a34': { name: 'Samsung A34', screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 120 },
  'samsung a33': { name: 'Samsung A33', screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 90 },
  'samsung a14': { name: 'Samsung A14', screenSize: 'medium', processor: 'low', gyroQuality: 'basic', refreshRate: 90 },
  'samsung a13': { name: 'Samsung A13', screenSize: 'medium', processor: 'low', gyroQuality: 'basic', refreshRate: 60 },

  // OnePlus
  'oneplus 12': { name: 'OnePlus 12', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'oneplus 11': { name: 'OnePlus 11', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'oneplus 10 pro': { name: 'OnePlus 10 Pro', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'oneplus 9 pro': { name: 'OnePlus 9 Pro', screenSize: 'large', processor: 'high', gyroQuality: 'excellent', refreshRate: 120 },
  'oneplus 9': { name: 'OnePlus 9', screenSize: 'medium', processor: 'high', gyroQuality: 'excellent', refreshRate: 120 },
  'oneplus nord': { name: 'OnePlus Nord', screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 90 },

  // Xiaomi/Redmi/POCO
  'xiaomi 14 ultra': { name: 'Xiaomi 14 Ultra', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'xiaomi 14': { name: 'Xiaomi 14', screenSize: 'medium', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'xiaomi 13 pro': { name: 'Xiaomi 13 Pro', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 120 },
  'poco f5': { name: 'POCO F5', screenSize: 'medium', processor: 'high', gyroQuality: 'good', refreshRate: 120 },
  'poco x5 pro': { name: 'POCO X5 Pro', screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 120 },
  'redmi note 13 pro': { name: 'Redmi Note 13 Pro', screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 120 },
  'redmi note 12 pro': { name: 'Redmi Note 12 Pro', screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 120 },
  'redmi note 11 pro': { name: 'Redmi Note 11 Pro', screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 120 },

  // Realme
  'realme gt 5': { name: 'Realme GT 5', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 144 },
  'realme gt 3': { name: 'Realme GT 3', screenSize: 'medium', processor: 'high', gyroQuality: 'excellent', refreshRate: 144 },
  'realme 11 pro': { name: 'Realme 11 Pro', screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 120 },

  // IQOO
  'iqoo 12': { name: 'iQOO 12', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 144 },
  'iqoo 11': { name: 'iQOO 11', screenSize: 'large', processor: 'flagship', gyroQuality: 'excellent', refreshRate: 144 },
  'iqoo neo 7': { name: 'iQOO Neo 7', screenSize: 'medium', processor: 'high', gyroQuality: 'good', refreshRate: 120 },

  // Google Pixel
  'pixel 8 pro': { name: 'Pixel 8 Pro', screenSize: 'large', processor: 'high', gyroQuality: 'excellent', refreshRate: 120 },
  'pixel 8': { name: 'Pixel 8', screenSize: 'medium', processor: 'high', gyroQuality: 'excellent', refreshRate: 120 },
  'pixel 7 pro': { name: 'Pixel 7 Pro', screenSize: 'large', processor: 'high', gyroQuality: 'excellent', refreshRate: 120 },
  'pixel 7': { name: 'Pixel 7', screenSize: 'medium', processor: 'high', gyroQuality: 'excellent', refreshRate: 90 },
};

// Detect device profile from model name
const detectDeviceProfile = (deviceModel: string): DeviceProfile => {
  const normalizedModel = deviceModel.toLowerCase().trim();

  // Try exact match first
  if (deviceDatabase[normalizedModel]) {
    return deviceDatabase[normalizedModel];
  }

  // Try partial match
  for (const [key, profile] of Object.entries(deviceDatabase)) {
    if (normalizedModel.includes(key) || key.includes(normalizedModel)) {
      return profile;
    }
  }

  // Default profile based on keywords
  if (normalizedModel.includes('pro') || normalizedModel.includes('ultra') || normalizedModel.includes('max')) {
    return { name: deviceModel, screenSize: 'large', processor: 'high', gyroQuality: 'excellent', refreshRate: 120 };
  }

  if (normalizedModel.includes('ipad') || normalizedModel.includes('tablet') || normalizedModel.includes('tab')) {
    return { name: deviceModel, screenSize: 'tablet', processor: 'mid', gyroQuality: 'good', refreshRate: 60 };
  }

  // Default mid-range profile
  return { name: deviceModel, screenSize: 'medium', processor: 'mid', gyroQuality: 'good', refreshRate: 60 };
};

// Get base preset based on device profile
const getBasePreset = (profile: DeviceProfile) => {
  if (profile.screenSize === 'tablet') {
    return sensitivityPresets.tablet;
  }

  switch (profile.processor) {
    case 'flagship':
    case 'high':
      return sensitivityPresets.highEnd;
    case 'mid':
      return sensitivityPresets.midRange;
    case 'low':
    default:
      return sensitivityPresets.lowEnd;
  }
};

// Apply multiplier to sensitivity values
const applyMultiplier = (value: number, multiplier: number): number => {
  return Math.round(Math.min(300, Math.max(1, value * multiplier)));
};

// Generate sensitivity code (similar to BGMI format)
export const generateSensitivityCode = (settings: SensitivitySettings): string => {
  const values = [
    settings.camera.freeLook,
    settings.camera.redDot,
    settings.camera.twoX,
    settings.camera.fourX,
    settings.adsCamera.redDot,
  ];

  const sum = values.reduce((a, b) => a + b, 0);
  const hash = Math.floor((sum * 7919) % 10000);

  return `${hash.toString().padStart(4, '0')}-${settings.camera.redDot.toString().padStart(4, '0')}-${settings.camera.fourX.toString().padStart(4, '0')}-${settings.adsCamera.redDot.toString().padStart(4, '0')}-${Math.floor(Math.random() * 999).toString().padStart(3, '0')}`;
};

// Main auto-sensitivity generator function
export const autoGenerateSensitivity = (
  deviceModel: string,
  deviceType: string,
  controlSetup: string,
  playstyle: string,
  gyroscopeEnabled: boolean
): { settings: SensitivitySettings; deviceInfo: DeviceProfile; tips: string[] } => {
  // Detect device profile
  let deviceProfile = detectDeviceProfile(deviceModel);

  // Override screen size based on device type
  if (deviceType === 'tablet' || deviceType === 'ipad') {
    deviceProfile = { ...deviceProfile, screenSize: 'tablet' };
  }

  // Get base preset
  const basePreset = getBasePreset(deviceProfile);

  // Get modifiers
  const playstyleMod = playstyleModifiers[playstyle as keyof typeof playstyleModifiers] || playstyleModifiers.Balanced;
  const controlMod = controlSetupModifiers[controlSetup as keyof typeof controlSetupModifiers] || controlSetupModifiers['4-finger'];

  // Calculate final sensitivity values
  const cameraMultiplier = playstyleMod.cameraMultiplier * controlMod.cameraMultiplier;
  const adsMultiplier = playstyleMod.adsMultiplier * controlMod.adsMultiplier;
  const gyroMultiplier = playstyleMod.gyroMultiplier;

  // Screen size adjustment
  let screenMultiplier = 1.0;
  switch (deviceProfile.screenSize) {
    case 'small':
      screenMultiplier = 0.9;
      break;
    case 'large':
      screenMultiplier = 1.05;
      break;
    case 'tablet':
      screenMultiplier = 1.1;
      break;
  }

  const settings: SensitivitySettings = {
    camera: {
      freeLook: applyMultiplier(basePreset.camera.freeLook, cameraMultiplier * screenMultiplier),
      noScope: applyMultiplier(basePreset.camera.noScope, cameraMultiplier * screenMultiplier),
      redDot: applyMultiplier(basePreset.camera.redDot, cameraMultiplier),
      twoX: applyMultiplier(basePreset.camera.twoX, cameraMultiplier),
      threeX: applyMultiplier(basePreset.camera.threeX, cameraMultiplier),
      fourX: applyMultiplier(basePreset.camera.fourX, cameraMultiplier),
      sixX: applyMultiplier(basePreset.camera.sixX, cameraMultiplier),
      eightX: applyMultiplier(basePreset.camera.eightX, cameraMultiplier),
    },
    adsCamera: {
      noScope: applyMultiplier(basePreset.adsCamera.noScope, adsMultiplier),
      redDot: applyMultiplier(basePreset.adsCamera.redDot, adsMultiplier),
      twoX: applyMultiplier(basePreset.adsCamera.twoX, adsMultiplier),
      threeX: applyMultiplier(basePreset.adsCamera.threeX, adsMultiplier),
      fourX: applyMultiplier(basePreset.adsCamera.fourX, adsMultiplier),
      sixX: applyMultiplier(basePreset.adsCamera.sixX, adsMultiplier),
      eightX: applyMultiplier(basePreset.adsCamera.eightX, adsMultiplier),
    },
    gyroscope: {
      enabled: gyroscopeEnabled && deviceProfile.gyroQuality !== 'none',
      noScope: applyMultiplier(basePreset.gyroscope.noScope, gyroMultiplier),
      redDot: applyMultiplier(basePreset.gyroscope.redDot, gyroMultiplier),
      twoX: applyMultiplier(basePreset.gyroscope.twoX, gyroMultiplier),
      threeX: applyMultiplier(basePreset.gyroscope.threeX, gyroMultiplier),
      fourX: applyMultiplier(basePreset.gyroscope.fourX, gyroMultiplier),
      sixX: applyMultiplier(basePreset.gyroscope.sixX, gyroMultiplier),
      eightX: applyMultiplier(basePreset.gyroscope.eightX, gyroMultiplier),
    },
  };

  // Generate device-specific tips
  const tips: string[] = [];

  if (deviceProfile.processor === 'flagship' || deviceProfile.processor === 'high') {
    tips.push('Your device supports high sensitivity - these settings are optimized for smooth tracking.');
  } else if (deviceProfile.processor === 'low') {
    tips.push('These settings are optimized for stability on your device. Avoid high graphics settings.');
  }

  if (deviceProfile.refreshRate >= 90) {
    tips.push(`Your ${deviceProfile.refreshRate}Hz display allows for smoother aiming. Consider enabling 90/120 FPS in game.`);
  }

  if (gyroscopeEnabled && deviceProfile.gyroQuality === 'excellent') {
    tips.push('Your device has excellent gyroscope - use it for recoil control on close-range fights.');
  } else if (gyroscopeEnabled && deviceProfile.gyroQuality === 'basic') {
    tips.push('Your gyroscope is basic - consider using it only for scope adjustments, not full recoil control.');
  }

  if (controlSetup === '2-finger') {
    tips.push('With 2-finger setup, focus on positioning and pre-aiming rather than fast flicks.');
  } else if (controlSetup === '4-finger' || controlSetup === '5-finger') {
    tips.push('Your claw setup allows for aggressive plays - practice quick scope transitions.');
  }

  if (playstyle === 'Aggressive') {
    tips.push('Higher sensitivity values are set for quick target acquisition. Practice in TDM first.');
  } else if (playstyle === 'Passive') {
    tips.push('Lower sensitivity values help with long-range precision. Focus on positioning.');
  }

  tips.push('Practice with these settings for at least 10-15 matches before making adjustments.');
  tips.push('Fine-tune individual scope sensitivities based on your most-used weapons.');

  return { settings, deviceInfo: deviceProfile, tips };
};

export default autoGenerateSensitivity;
