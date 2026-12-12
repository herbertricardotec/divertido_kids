import { GameItem, GameMode } from './types';

export const COLORS_DATA: GameItem[] = [
  {
    id: 'red',
    label: 'Vermelho',
    article: 'o',
    emoji: '🔴',
    bgColor: 'bg-red-500',
    tileClass: 'tile-3d-red',
    textColor: 'text-red-600',
    accentHex: '#EF352E',
  },
  {
    id: 'blue',
    label: 'Azul',
    article: 'o',
    emoji: '🔵',
    bgColor: 'bg-sky-500',
    tileClass: 'tile-3d-blue',
    textColor: 'text-sky-600',
    accentHex: '#0EA5E9',
  },
  {
    id: 'green',
    label: 'Verde',
    article: 'o',
    emoji: '🟢',
    bgColor: 'bg-emerald-500',
    tileClass: 'tile-3d-green',
    textColor: 'text-emerald-600',
    accentHex: '#10B981',
  },
  {
    id: 'yellow',
    label: 'Amarelo',
    article: 'o',
    emoji: '🟡',
    bgColor: 'bg-amber-400',
    tileClass: 'tile-3d-yellow',
    textColor: 'text-amber-600',
    accentHex: '#F59E0B',
  },
  {
    id: 'purple',
    label: 'Roxo',
    article: 'o',
    emoji: '🟣',
    bgColor: 'bg-purple-500',
    tileClass: 'tile-3d-purple',
    textColor: 'text-purple-600',
    accentHex: '#9333EA',
  },
  {
    id: 'orange',
    label: 'Laranja',
    article: 'o',
    emoji: '🟠',
    bgColor: 'bg-orange-500',
    tileClass: 'tile-3d-orange',
    textColor: 'text-orange-600',
    accentHex: '#F97316',
  },
];

export const ANIMALS_DATA: GameItem[] = [
  { id: 'dog', label: 'Cachorro', article: 'o', emoji: '🐶', accentHex: '#F59E0B' },
  { id: 'cat', label: 'Gato', article: 'o', emoji: '🐱', accentHex: '#F97316' },
  { id: 'mouse', label: 'Rato', article: 'o', emoji: '🐭', accentHex: '#64748B' },
  { id: 'cow', label: 'Vaca', article: 'a', emoji: '🐮', accentHex: '#EC4899' },
  { id: 'pig', label: 'Porco', article: 'o', emoji: '🐷', accentHex: '#F472B6' },
  { id: 'frog', label: 'Sapo', article: 'o', emoji: '🐸', accentHex: '#10B981' },
  { id: 'chicken', label: 'Galinha', article: 'a', emoji: '🐔', accentHex: '#EF4444' },
  { id: 'fish', label: 'Peixe', article: 'o', emoji: '🐠', accentHex: '#0EA5E9' },
];

export const NUMBERS_DATA: GameItem[] = [
  { id: '0', label: 'Número 0', article: 'o', emoji: '0️⃣', accentHex: '#64748B' },
  { id: '1', label: 'Número 1', article: 'o', emoji: '1️⃣', accentHex: '#EF352E' },
  { id: '2', label: 'Número 2', article: 'o', emoji: '2️⃣', accentHex: '#0EA5E9' },
  { id: '3', label: 'Número 3', article: 'o', emoji: '3️⃣', accentHex: '#F59E0B' },
  { id: '4', label: 'Número 4', article: 'o', emoji: '4️⃣', accentHex: '#10B981' },
  { id: '5', label: 'Número 5', article: 'o', emoji: '5️⃣', accentHex: '#9333EA' },
  { id: '6', label: 'Número 6', article: 'o', emoji: '6️⃣', accentHex: '#EC4899' },
  { id: '7', label: 'Número 7', article: 'o', emoji: '7️⃣', accentHex: '#14B8A6' },
  { id: '8', label: 'Número 8', article: 'o', emoji: '8️⃣', accentHex: '#F97316' },
  { id: '9', label: 'Número 9', article: 'o', emoji: '9️⃣', accentHex: '#6366F1' },
];

export const GAME_CONFIG = {
  ROUNDS_PER_GAME: 5,
  MIN_OPTIONS: 4,
  MAX_OPTIONS: 6,
};

export const POSITIVE_MESSAGES = [
  'Muito bem!',
  'Parabéns!',
  'Incrível!',
  'Isso aí!',
  'Fantástico!',
  'Brilhante!',
];

export const getDataForMode = (mode: GameMode): GameItem[] => {
  switch (mode) {
    case GameMode.COLORS:
      return COLORS_DATA;
    case GameMode.ANIMALS:
      return ANIMALS_DATA;
    case GameMode.NUMBERS:
      return NUMBERS_DATA;
    default:
      return [];
  }
};