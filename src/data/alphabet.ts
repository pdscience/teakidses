import type { AlphabetItem } from '../types/models';

export const alphabetData: AlphabetItem[] = [
  { letter: 'A', word: 'Avión', icon: '✈️' },
  { letter: 'B', word: 'Balón', icon: '⚽' },
  { letter: 'C', word: 'Casa', icon: '🏠' },
  { letter: 'D', word: 'Dado', icon: '🎲' },
  { letter: 'E', word: 'Estrella', icon: '⭐' },
  { letter: 'F', word: 'Flor', icon: '🌸' },
  { letter: 'G', word: 'Gato', icon: '🐱' },
  { letter: 'H', word: 'Helicóptero', icon: '🚁' },
  { letter: 'I', word: 'Iglesia', icon: '⛪' },
  { letter: 'J', word: 'Jardín', icon: '🪟' },
  { letter: 'K', word: 'Kiwi', icon: '🥝' },
  { letter: 'L', word: 'León', icon: '🦁' },
  { letter: 'M', word: 'Manzana', icon: '🍎' },
  { letter: 'N', word: 'Nave', icon: '🚢' },
  { letter: 'O', word: 'Oveja', icon: '🐑' },
  { letter: 'P', word: 'Perro', icon: '🐕' },
  { letter: 'Q', word: 'Queso', icon: '🧀' },
  { letter: 'R', word: 'Ratón', icon: '🐭' },
  { letter: 'S', word: 'Sol', icon: '☀️' },
  { letter: 'T', word: 'Tren', icon: '🚂' },
  { letter: 'U', word: 'Uva', icon: '🍇' },
  { letter: 'V', word: 'Vaca', icon: '🐮' },
  { letter: 'W', word: 'Waffle', icon: '🧇' },
  { letter: 'X', word: 'Xilófono', icon: '🎵' },
  { letter: 'Y', word: 'Yema', icon: '🥚' },
  { letter: 'Z', word: 'Zorro', icon: '🦊' },
];

export function getAlphabetItems(): AlphabetItem[] {
  return alphabetData;
}

export function getAlphabetByLetter(letter: string): AlphabetItem | undefined {
  return alphabetData.find(item => item.letter === letter.toUpperCase());
}
