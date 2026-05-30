// Interactive grid container representing the dual-axis Tic Tac Toe cells

import React from 'react';
import { BoardState, Player, ThemeColors } from '../types';
import { audio } from '../utils/audio';

interface GameBoardProps {
  board: BoardState;
  onCellClick: (index: number) => void;
  winningCombo: number[];
  theme: ThemeColors;
  gameActive: boolean;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  board,
  onCellClick,
  winningCombo,
  theme,
  gameActive,
}) => {
  const handleCellClick = (index: number) => {
    // If cell is taken or game is over, play blocked sound feedback
    if (board[index] !== null || !gameActive) {
      audio.playBlocked();
      return;
    }
    onCellClick(index);
  };

  return (
    <div
      id="game-board-container"
      className={`${theme.gridBg} grid grid-cols-3 gap-3 w-full aspect-square max-w-[340px] mx-auto transition-all duration-300 relative`}
    >
      {board.map((cellValue, idx) => {
        const isWinnerCell = winningCombo.includes(idx);
        const isTaken = cellValue !== null;

        // Custom marker classes based on theme and marker type
        let markerColor = '';
        if (cellValue === 'X') {
          markerColor = theme.xColor;
        } else if (cellValue === 'O') {
          markerColor = theme.oColor;
        }

        // Custom winner background override
        let winnerBgClass = '';
        if (isWinnerCell) {
          if (theme.name === 'cosmic') {
            winnerBgClass = 'bg-cyan-500/20 border-cyan-400 border-2 shadow-[0_0_20px_rgba(34,208,244,0.3)] scale-[1.03] animate-pulse';
          } else if (theme.name === 'arcade') {
            winnerBgClass = 'bg-emerald-500/20 border-emerald-400 border-2 shadow-[0_0_20px_rgba(52,211,153,0.3)] scale-[1.03] animate-pulse';
          } else if (theme.name === 'zen') {
            winnerBgClass = 'bg-[#efebe2] border-[#7c7261] border shadow-sm scale-[1.01] animate-pulse';
          } else if (theme.name === 'cyberpunk') {
            winnerBgClass = 'bg-[#f3e600]/20 border-2 border-[#f3e600] shadow-[0_0_20px_#f3e600] scale-[1.03]';
          }
        }

        return (
          <button
            key={idx}
            id={`cell-${idx}`}
            onClick={() => handleCellClick(idx)}
            className={`
              aspect-square ${theme.cellBg} ${theme.cellHoverBg}
              rounded-xl flex items-center justify-center font-black text-4xl sm:text-5xl
              transition-all duration-200 cursor-pointer border select-none
              ${winnerBgClass}
              ${isTaken ? 'cursor-not-allowed' : 'active:scale-95'}
              ${theme.name === 'arcade' || theme.name === 'cyberpunk' ? 'rounded-none' : ''}
              ${theme.name !== 'arcade' && theme.name !== 'cyberpunk' && !winnerBgClass ? 'border-zinc-800/10' : ''}
            `}
            disabled={(!gameActive && !isWinnerCell)}
          >
            <span
              id={`cell-marker-${idx}`}
              className={`
                transition-all duration-300 transform scale-100
                ${isTaken ? 'animate-scaleUp' : ''}
                ${markerColor}
              `}
            >
              {cellValue}
            </span>
          </button>
        );
      })}

      {/* Styled inline animation block for keyframes of cell placement */}
      <style>{`
        @keyframes scaleUp {
          0% { transform: scale(0.3); opacity: 0; }
          75% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-scaleUp {
          animation: scaleUp 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </div>
  );
};
