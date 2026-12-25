import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { Provider as PaperProvider, MD3DarkTheme, MD3LightTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useStore } from './store/useStore';

// Screens
import HomeScreen from './screens/HomeScreen';
import SensitivityScreen from './screens/SensitivityScreen';
import GFXToolScreen from './screens/GFXToolScreen';
import ProSettingsScreen from './screens/ProSettingsScreen';
import ProfileScreen from './screens/ProfileScreen';
import WeaponCombosScreen from './screens/WeaponCombosScreen';

const Tab = createBottomTabNavigator();

// Clear potentially corrupted data on first app version with fixes
const clearCorruptedData = async () => {
  try {
    const dataVersion = await AsyncStorage.getItem('dataVersion');
    if (dataVersion !== '2.0.1') {
      // Clear old data that might have incorrect types
      await AsyncStorage.multiRemove(['isDarkMode', 'gfxSettings', 'userProfile']);
      await AsyncStorage.setItem('dataVersion', '2.0.1');
      console.log('Cleared potentially corrupted data');
    }
  } catch (error) {
    console.error('Error clearing corrupted data:', error);
  }
};

export default function App() {
  const { isDarkMode, loadFromStorage } = useStore();
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Ensure isDarkMode is always a boolean to prevent casting errors
  const darkMode = isDarkMode === true;

  useEffect(() => {
    const initialize = async () => {
      try {
        await clearCorruptedData();
        await loadFromStorage();
        setIsReady(true);
      } catch (err) {
        console.error('Initialization error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setIsReady(true); // Still show app even with error
      }
    };
    initialize();
  }, []);

  const theme = darkMode ? MD3DarkTheme : MD3LightTheme;

  // Show loading screen while initializing
  if (!isReady) {
    return (
      <SafeAreaProvider>
        <PaperProvider theme={MD3DarkTheme}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#ff6b35" />
          </View>
        </PaperProvider>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              tabBarIcon: ({ focused, color, size }) => {
                let iconName: string;

                switch (route.name) {
                  case 'Home':
                    iconName = focused ? 'home' : 'home-outline';
                    break;
                  case 'Sensitivity':
                    iconName = focused ? 'tune-variant' : 'tune';
                    break;
                  case 'GFX':
                    iconName = focused ? 'image-filter-hdr' : 'image-filter-hdr';
                    break;
                  case 'Pro Settings':
                    iconName = focused ? 'star' : 'star-outline';
                    break;
                  case 'Profile':
                    iconName = focused ? 'account' : 'account-outline';
                    break;
                  default:
                    iconName = 'circle';
                }

                return <Icon name={iconName} size={Number(size)} color={String(color)} />;
              },
              tabBarActiveTintColor: '#ff6b35',
              tabBarInactiveTintColor: 'gray',
              tabBarStyle: {
                backgroundColor: darkMode ? '#1a1a1a' : '#ffffff',
                borderTopColor: darkMode ? '#2a2a2a' : '#e0e0e0',
                elevation: 0,
              },
              headerStyle: {
                backgroundColor: darkMode ? '#1a1a1a' : '#ffffff',
                elevation: 0,
              },
              headerTintColor: darkMode ? '#ffffff' : '#000000',
              headerShown: true,
            })}
          >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Sensitivity" component={SensitivityScreen} />
            <Tab.Screen name="GFX" component={GFXToolScreen} />
            <Tab.Screen name="Pro Settings" component={ProSettingsScreen} options={{ title: 'Presets' }} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
            {/* Opened from the Home screen, so it has no button in the tab bar. */}
            <Tab.Screen
              name="Weapon Combos"
              component={WeaponCombosScreen}
              options={{ tabBarButton: () => null, tabBarItemStyle: { display: 'none' } }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
});
