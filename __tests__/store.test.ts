import AsyncStorage from '@react-native-async-storage/async-storage';
import { useStore } from '../store/useStore';
import { autoGenerateSensitivity } from '../services/autoSensitivityService';

const { settings } = autoGenerateSensitivity('iPhone 13', 'phone', '4-finger', 'Balanced', true);

it('counts generated settings and restores the count after a restart', async () => {
  useStore.getState().setCurrentSensitivity(settings);
  useStore.getState().setCurrentSensitivity(settings);
  expect(useStore.getState().generationCount).toBe(2);

  await useStore.getState().saveToStorage();
  useStore.setState({ generationCount: 0 });
  await useStore.getState().loadFromStorage();

  expect(useStore.getState().generationCount).toBe(2);
  expect(await AsyncStorage.getItem('generationCount')).toBe('2');
});
