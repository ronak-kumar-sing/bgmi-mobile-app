import { WeaponCombo } from '../types';

export const weaponCombos: WeaponCombo[] = [
  {
    id: '1',
    primary: 'M416',
    secondary: 'Kar98k',
    category: 'Versatile',
    playstyle: 'Balanced',
    description: 'The most popular and balanced combo. M416 for close-mid range, Kar98k for long-range eliminations.',
    effectiveness: {
      close: 85,
      mid: 90,
      long: 95,
    },
    recommended: true,
  },
  {
    id: '2',
    primary: 'AKM',
    secondary: 'M416',
    category: 'Aggressive',
    playstyle: 'Aggressive',
    description: 'Double AR setup for aggressive players. High damage output at all ranges.',
    effectiveness: {
      close: 95,
      mid: 90,
      long: 70,
    },
    recommended: true,
  },
  {
    id: '3',
    primary: 'Groza',
    secondary: 'AWM',
    category: 'Pro',
    playstyle: 'Aggressive',
    description: 'The ultimate crate weapon combo. Devastating damage at all ranges.',
    effectiveness: {
      close: 100,
      mid: 95,
      long: 100,
    },
    recommended: true,
  },
  {
    id: '4',
    primary: 'M416',
    secondary: 'UMP45',
    category: 'Beginner Friendly',
    playstyle: 'Balanced',
    description: 'Easy to control, low recoil combo perfect for beginners.',
    effectiveness: {
      close: 80,
      mid: 85,
      long: 65,
    },
    recommended: true,
  },
  {
    id: '5',
    primary: 'SCAR-L',
    secondary: 'Mini14',
    category: 'Long Range',
    playstyle: 'Passive',
    description: 'Perfect for players who prefer to engage from distance.',
    effectiveness: {
      close: 70,
      mid: 85,
      long: 95,
    },
    recommended: false,
  },
  {
    id: '6',
    primary: 'DP-28',
    secondary: 'Vector',
    category: 'Spray Master',
    playstyle: 'Aggressive',
    description: 'High capacity weapons for continuous spraying without reload.',
    effectiveness: {
      close: 90,
      mid: 85,
      long: 60,
    },
    recommended: false,
  },
  {
    id: '7',
    primary: 'M762',
    secondary: 'Kar98k',
    category: 'High Risk High Reward',
    playstyle: 'Aggressive',
    description: 'Extremely high damage but difficult to control. For experienced players only.',
    effectiveness: {
      close: 95,
      mid: 85,
      long: 95,
    },
    recommended: false,
  },
  {
    id: '8',
    primary: 'AUG A3',
    secondary: 'MK14',
    category: 'Pro',
    playstyle: 'Balanced',
    description: 'Crate weapon combo with excellent stability and damage.',
    effectiveness: {
      close: 90,
      mid: 95,
      long: 90,
    },
    recommended: true,
  },
];

export const getWeaponCombosByPlaystyle = (playstyle: string): WeaponCombo[] => {
  return weaponCombos.filter(combo => combo.playstyle === playstyle);
};

export const getRecommendedCombos = (): WeaponCombo[] => {
  return weaponCombos.filter(combo => combo.recommended);
};
