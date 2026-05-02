// src/controller/gameController.ts
import { GameEngine } from '../engine/gameEngine';
import type { Player, DiceValue, GameState } from '../types/gameTypes';

export class GameController {
  engine: GameEngine;

  constructor() {
    this.engine = new GameEngine();
  }

  rollDice(): DiceValue {
    return this.engine.rollDice();
  }

  move(player: Player, pieceIndex: number, value: DiceValue): GameState {
    const state = this.engine.movePiece(player, pieceIndex, value);
    this.engine.nextTurn();
    return state;
  }

  getCurrentPlayer(): Player {
    return this.engine.getCurrentPlayer();
  }
}