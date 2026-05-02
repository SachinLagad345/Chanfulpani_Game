// src/engine/gameEngine.ts
import type { GameState, Player, DiceValue } from '../types/gameTypes';
import { BLUEPATH, REDPATH } from './path';

export class GameEngine {
  players: Player[] = ['red', 'blue'];
  currentPlayerIndex: number = 0;

  state: GameState = {
    red: [0, 0, 0, 0],
    blue: [0, 0, 0, 0],
  };

  getCurrentPlayer(): Player {
    return this.players[this.currentPlayerIndex];
  }

  rollDice(): DiceValue {
    const values: DiceValue[] = [1, 2, 3, 4, 5, 6];
    return values[Math.floor(Math.random() * values.length)];
  }

movePiece(player: Player, pieceIndex: number, value: DiceValue): GameState {
  if (typeof value !== 'number') return this.state;

  const newState: GameState = {
    red: [...this.state.red],
    blue: [...this.state.blue],
  };

  let currentPos = newState[player][pieceIndex];

  let newPos = currentPos + value;

  // loop if exceeds path
  if (player === 'red') {
    if (newPos >= REDPATH.length) {
      newPos = newPos % REDPATH.length;
    }
  } else if (player === 'blue') {
    if (newPos >= BLUEPATH.length) {
      newPos = newPos % BLUEPATH.length;
    }
  }

  newState[player][pieceIndex] = newPos;

  this.state = newState;
  return this.state;
}

  nextTurn(diceValue?: DiceValue): void {
    if (diceValue === 4 || diceValue === 8) {
      // Allow re-roll for the same player
      return;
    }
    this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
  }
}