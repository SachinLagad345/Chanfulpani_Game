// src/components/Board.tsx
import './Board.css';
import { useGameStore } from '../store/gameStore';
import { BLUEPATH, REDPATH } from '../engine/path';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Howl } from 'howler';

const diceRollSound = new Howl({
  src: ['/sounds/dice-roll.mp3'],
});

const pieceMoveSound = new Howl({
  src: ['/sounds/piece-move.mp3'],
});

const buttonClickSound = new Howl({
  src: ['/sounds/button-click.mp3'],
});

const SIZE = 5;

export default function Board() {
  const { state, movePiece, currentPlayer, diceValue, rollDice } = useGameStore();
  const [highlightedPieces, setHighlightedPieces] = useState<number[]>([]);

  useEffect(() => {
    if (diceValue) {
      const movablePieces = (currentPlayer === 'red' ? state.red : state.blue)
        .map((pos, i) => (pos + diceValue <= 56 ? i : -1))
        .filter((i) => i !== -1);
      setHighlightedPieces(movablePieces);
    } else {
      setHighlightedPieces([]);
    }
  }, [diceValue, currentPlayer, state]);

  const renderCell = (row: number, col: number) => {
    const isCenter = row === 2 && col === 2;

    const isRedHome = row === 2 && col === 0;
    const isBlueHome = row === 2 && col === 4;

    let className = 'cell';

    if (isRedHome || isBlueHome) className += ' home';
    if (isCenter) className += ' center';

    return (
      <div key={`${row}-${col}`} className={className}>
        {isCenter && <span>🏠</span>}

        <div className="pieces">{getPiecesAtCell(row, col)}</div>
      </div>
    );
  };

  const getPiecesAtCell = (row: number, col: number) => {
    const pieces: JSX.Element[] = [];

    state.red.forEach((pos, i) => {
      const [r, c] = REDPATH[pos] || [2, 0];
      if (r === row && c === col) {
        pieces.push(
          <motion.div
            key={`r-${i}`}
            data-piece-index={i}
            className={`piece red ${currentPlayer === 'red' && highlightedPieces.includes(i) ? 'highlight' : ''}`}
            onClick={() => handlePieceClick(i)}
            animate={{ x: 0, y: 0, scale: currentPlayer === 'red' && highlightedPieces.includes(i) ? 1.3 : 1 }}
            initial={{ x: -10, y: -10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          ></motion.div>
        );
      }
    });

    state.blue.forEach((pos, i) => {
      const [r, c] = BLUEPATH[pos] || [2, 4];
      if (r === row && c === col) {
        pieces.push(
          <motion.div
            key={`b-${i}`}
            data-piece-index={i}
            className={`piece blue ${currentPlayer === 'blue' && highlightedPieces.includes(i) ? 'highlight' : ''}`}
            onClick={() => handlePieceClick(i)}
            animate={{ x: 0, y: 0, scale: currentPlayer === 'blue' && highlightedPieces.includes(i) ? 1.3 : 1 }}
            initial={{ x: 10, y: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          ></motion.div>
        );
      }
    });

    return pieces;
  };

  const handlePieceClick = (index: number) => {
    if (!diceValue || !highlightedPieces.includes(index)) return;
    pieceMoveSound.play();
    movePiece(index);
  };

  const handleRollDice = (player: string) => {
    if (player !== currentPlayer) return;
    buttonClickSound.play();
    rollDice();
    diceRollSound.play();
  };

  const renderRollDiceButtons = () => (
    <>
      <motion.div
        className="roll-dice red"
        style={{ position: 'absolute', left: '10px', top: '50%' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <button
          onClick={() => handleRollDice('red')}
          disabled={currentPlayer !== 'red'}
          className="neumorphic-button"
        >
          Roll Dice (Red)
        </button>
      </motion.div>
      <motion.div
        className="roll-dice blue"
        style={{ position: 'absolute', right: '10px', top: '50%' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <button
          onClick={() => handleRollDice('blue')}
          disabled={currentPlayer !== 'blue'}
          className="neumorphic-button"
        >
          Roll Dice (Blue)
        </button>
      </motion.div>
    </>
  );

  return (
    <div>
      <div className="board">
        {Array.from({ length: SIZE }).map((_, row) =>
          Array.from({ length: SIZE }).map((_, col) => renderCell(row, col))
        )}
      </div>
      {renderRollDiceButtons()}
    </div>
  );
}