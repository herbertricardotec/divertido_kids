export enum GameMode {
  COLORS = 'COLORS',
  ANIMALS = 'ANIMALS',
  NUMBERS = 'NUMBERS'
}

export interface GameItem {
  id: string;
  label: string; // Spoken/written Portuguese name (e.g., "Vermelho", "Cachorro")
  article: 'o' | 'a'; // Grammatical gender for natural Portuguese phrasing
  emoji: string;
  bgColor?: string;
  tileClass?: string;
  textColor?: string;
  accentHex?: string;
}

export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  RESULT = 'RESULT'
}

export interface RoundData {
  target: GameItem;
  options: GameItem[];
}