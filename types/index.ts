// Type definitions for BGMI Pro Tool

export interface SensitivitySettings {
  camera: {
    freeLook: number;
    noScope: number;
    redDot: number;
    twoX: number;
    threeX: number;
    fourX: number;
    sixX: number;
    eightX: number;
  };
  adsCamera: {
    noScope: number;
    redDot: number;
    twoX: number;
    threeX: number;
    fourX: number;
    sixX: number;
    eightX: number;
  };
  gyroscope: {
    enabled: boolean;
    noScope: number;
    redDot: number;
    twoX: number;
    threeX: number;
    fourX: number;
    sixX: number;
    eightX: number;
  };
}

export interface ProPlayerSettings {
  name: string;
  sensitivityCode: string;
  camera_sensitivity: string;
  ADS_sensitivity: string;
  gyroScope: string;
  ADS_red_dot: string;
  ADS_2x: string;
  ADS_3x: string;
  ADS_4x: string;
  ADS_6x: string;
  ADS_8x: string;
  gyro_red_dot?: string;
  gyro_2x?: string;
  gyro_3x?: string;
  gyro_4x?: string;
  gyro_6x?: string;
  gyro_8x?: string;
  control_layout: string;
  peekScope: string;
  colorblindMode: string;
}

export interface WeaponCombo {
  id: string;
  primary: string;
  secondary: string;
  category: string;
  playstyle: string;
  description: string;
  effectiveness: {
    close: number;
    mid: number;
    long: number;
  };
  recommended: boolean;
}

export interface GFXSettings {
  graphicsQuality: 'Smooth' | 'Balanced' | 'HD' | 'HDR' | 'Ultra HD';
  fps: '30' | '40' | '60' | '90' | '120';
  style: 'Colorful' | 'Realistic' | 'Soft' | 'Movie';
  antiAliasing: boolean;
  shadowQuality: 'Off' | 'Low' | 'Medium' | 'High';
}

export interface UserProfile {
  id: string;
  username: string;
  deviceModel: string;
  playstyle: 'Aggressive' | 'Balanced' | 'Passive';
  controlSetup: '2-finger' | '3-finger' | '4-finger' | '5-finger';
  gyroscopeEnabled: boolean;
  savedSettings: SensitivitySettings[];
}

export interface DeviceOptimization {
  deviceName: string;
  ram: string;
  processor: string;
  recommendedGraphics: string;
  recommendedFPS: number;
  gyroscopeSupport: boolean;
  tips: string[];
}
