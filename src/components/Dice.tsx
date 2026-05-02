// src/components/Dice.tsx
import { useGameStore } from '../store/gameStore';

export default function Dice() {
  const { rollDice, diceValue } = useGameStore();

  return (
    <div>
      <button onClick={rollDice}>Roll Dice</button>
      <h2>{diceValue ? `Value: ${diceValue}` : 'Roll the dice'}</h2>
    </div>
  );
}