import { Alert, Platform } from 'react-native';

// Alert.alert does nothing on web, so fall back to the browser's own dialog there.
export const notify = (title: string, message: string): void => {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
    return;
  }
  Alert.alert(title, message);
};
