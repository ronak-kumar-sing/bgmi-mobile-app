// Zustand store for global state management
import { create } from 'zustand';
import { SensitivitySettings, UserProfile, GFXSettings } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Helper function to safely parse boolean from storage
const parseBoolean = (value: string | null, defaultValue: boolean): boolean => {
  if (value === null || value === undefined) return defaultValue;
  if (value === 'true') return true;
  if (value === 'false') return false;
  try {
    const parsed = JSON.parse(value);
    return typeof parsed === 'boolean' ? parsed : defaultValue;
  } catch {
    return defaultValue;
  }
};

// Helper function to safely parse JSON from storage
const safeJSONParse = <T>(value: string | null, defaultValue: T): T => {
  if (value === null || value === undefined) return defaultValue;
  try {
    return JSON.parse(value) as T;
  } catch {
    return defaultValue;
  }
};

interface AppState {
  // User Profile
  userProfile: UserProfile | null;
  setUserProfile: (profile: UserProfile) => void;

  // Sensitivity Settings
  currentSensitivity: SensitivitySettings | null;
  setCurrentSensitivity: (settings: SensitivitySettings) => void;
  generationCount: number;

  // GFX Settings
  gfxSettings: GFXSettings;
  setGFXSettings: (settings: GFXSettings) => void;

  // Theme
  isDarkMode: boolean;
  toggleTheme: () => void;

  // Loading States
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // Persistence
  loadFromStorage: () => Promise<void>;
  saveToStorage: () => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
  // Initial State
  userProfile: null,
  currentSensitivity: null,
  generationCount: 0,
  gfxSettings: {
    graphicsQuality: 'HD',
    fps: '60',
    style: 'Colorful',
    antiAliasing: true,
    shadowQuality: 'Medium',
  },
  isDarkMode: true,
  isLoading: false,

  // Actions
  setUserProfile: (profile) => {
    set({ userProfile: profile });
    get().saveToStorage();
  },

  setCurrentSensitivity: (settings) => {
    set((state) => ({
      currentSensitivity: settings,
      generationCount: state.generationCount + 1,
    }));
    get().saveToStorage();
  },

  setGFXSettings: (settings) => {
    set({ gfxSettings: settings });
    get().saveToStorage();
  },

  toggleTheme: () => {
    set((state) => ({ isDarkMode: !state.isDarkMode }));
    get().saveToStorage();
  },

  setIsLoading: (loading) => set({ isLoading: loading }),

  // Persistence
  loadFromStorage: async () => {
    try {
      const [userProfileData, sensitivityData, gfxData, themeData, countData] = await Promise.all([
        AsyncStorage.getItem('userProfile'),
        AsyncStorage.getItem('currentSensitivity'),
        AsyncStorage.getItem('gfxSettings'),
        AsyncStorage.getItem('isDarkMode'),
        AsyncStorage.getItem('generationCount'),
      ]);

      const defaultGfxSettings: GFXSettings = {
        graphicsQuality: 'HD',
        fps: '60',
        style: 'Colorful',
        antiAliasing: true,
        shadowQuality: 'Medium',
      };

      // Parse GFX settings and ensure antiAliasing is boolean
      let parsedGfxSettings = safeJSONParse<GFXSettings>(gfxData, defaultGfxSettings);
      if (parsedGfxSettings && typeof parsedGfxSettings.antiAliasing !== 'boolean') {
        parsedGfxSettings = {
          ...parsedGfxSettings,
          antiAliasing: parsedGfxSettings.antiAliasing === 'true' || parsedGfxSettings.antiAliasing === true,
        };
      }

      // Parse user profile and ensure gyroscopeEnabled is boolean
      let parsedUserProfile = safeJSONParse<UserProfile | null>(userProfileData, null);
      if (parsedUserProfile && typeof parsedUserProfile.gyroscopeEnabled !== 'boolean') {
        parsedUserProfile = {
          ...parsedUserProfile,
          gyroscopeEnabled: parsedUserProfile.gyroscopeEnabled === 'true' || parsedUserProfile.gyroscopeEnabled === true,
        };
      }

      set({
        userProfile: parsedUserProfile,
        currentSensitivity: safeJSONParse<SensitivitySettings | null>(sensitivityData, null),
        gfxSettings: parsedGfxSettings,
        generationCount: safeJSONParse<number>(countData, 0),
        isDarkMode: parseBoolean(themeData, true),
      });
    } catch (error) {
      console.error('Error loading from storage:', error);
    }
  },

  saveToStorage: async () => {
    try {
      const state = get();
      await Promise.all([
        AsyncStorage.setItem('userProfile', JSON.stringify(state.userProfile)),
        AsyncStorage.setItem('currentSensitivity', JSON.stringify(state.currentSensitivity)),
        AsyncStorage.setItem('gfxSettings', JSON.stringify(state.gfxSettings)),
        AsyncStorage.setItem('isDarkMode', JSON.stringify(state.isDarkMode)),
        AsyncStorage.setItem('generationCount', JSON.stringify(state.generationCount)),
      ]);
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  },
}));
