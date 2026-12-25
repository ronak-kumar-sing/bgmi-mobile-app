import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { PaperProvider } from 'react-native-paper';
import axios from 'axios';
import HomeScreen from '../screens/HomeScreen';
import SensitivityScreen from '../screens/SensitivityScreen';

jest.mock('axios');
const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ navigate: mockNavigate }),
}));

const show = (node: React.ReactElement) => render(<PaperProvider>{node}</PaperProvider>);

beforeEach(() => {
  process.env.EXPO_PUBLIC_GEMINI_API_KEY = 'test-key';
});

it('opens the weapon combos screen from the home card', () => {
  show(<HomeScreen />);
  fireEvent.press(screen.getByText('Weapon Combos'));
  expect(mockNavigate).toHaveBeenCalledWith('Weapon Combos');
});

it('shows no usage numbers the app cannot back up', () => {
  show(<HomeScreen />);
  expect(screen.queryByText('50K+')).toBeNull();
  expect(screen.queryByText('100K+')).toBeNull();
});

it('falls back to offline results when the AI reply is incomplete', async () => {
  (axios.post as jest.Mock).mockResolvedValue({
    data: {
      candidates: [{ content: { parts: [{ text:
        '{"settings":{"camera":{"freeLook":100,"redDot":60,"twoX":50,"fourX":30},"adsCamera":{"redDot":55}},"explanation":"x","tips":["t"]}',
      }] } }],
    },
  });
  show(<SensitivityScreen />);
  fireEvent.changeText(screen.getAllByDisplayValue('')[0], 'iPhone 13');
  fireEvent.press(screen.getByText('Generate Settings'));
  await waitFor(() => expect(screen.getByText(/\[Offline Mode\]/)).toBeTruthy());
});
