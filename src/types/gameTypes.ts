// src/types/gameTypes.ts

export type Player = 'red' | 'blue';

export type DiceValue = number | 'BOOST' | 'KILL';

export type GameState = {
  red: number[];
  blue: number[];
};