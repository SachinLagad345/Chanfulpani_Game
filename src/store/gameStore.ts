// src/store/gameStore.ts
import { create } from 'zustand';
import { GameController } from '../controller/gameController';
import type { GameState, Player, DiceValue } from '../types/gameTypes';

const controller = new GameController();

type GameStore = {
  state: GameState;
  currentPlayer: Player;
  diceValue: DiceValue | null;
  rollDice: () => void;
  movePiece: (pieceIndex: number) => void;
};

export const useGameStore = create<GameStore>((set) => ({
  state: controller.engine.state,
  currentPlayer: controller.getCurrentPlayer(),
  diceValue: null,

  rollDice: () => {
    const value = controller.rollDice();
    set({ diceValue: value });
  },

  movePiece: (pieceIndex) => {
    set((prev) => {
      if (!prev.diceValue) return prev;

      const newState = controller.move(
        prev.currentPlayer,
        pieceIndex,
        prev.diceValue
      );

      return {
        state: newState,
        currentPlayer: controller.getCurrentPlayer(),
        diceValue: null,
      };
    });
  },
}));