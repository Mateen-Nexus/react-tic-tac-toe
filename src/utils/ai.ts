// Strategic game AI engine supporting multiple difficulty tiers

import { AIDifficulty, BoardState, Player } from '../types';

/**
 * Checks if a player has won the game
 */
export function checkWin(board: BoardState, player: Player): { won: boolean; combination: number[] } {
  const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
    [0, 4, 8], [2, 4, 6]             // Diagonals
  ];

  for (const cond of winningConditions) {
    const [a, b, c] = cond;
    if (board[a] === player && board[b] === player && board[c] === player) {
      return { won: true, combination: cond };
    }
  }
  return { won: false, combination: [] };
}

/**
 * Gets empty cells on the board
 */
export function getAvailableMoves(board: BoardState): number[] {
  return board
    .map((val, idx) => (val === null ? idx : null))
    .filter((val): val is number => val !== null);
}

/**
 * Finds if there's a winning or blocking move for a player
 */
function findStrategicMove(board: BoardState, player: Player): number | null {
  const available = getAvailableMoves(board);
  for (const move of available) {
    const tempBoard = [...board];
    tempBoard[move] = player;
    if (checkWin(tempBoard, player).won) {
      return move;
    }
  }
  return null;
}

/**
 * Easy difficulty: Completely random move
 */
function getEasyMove(board: BoardState): number {
  const available = getAvailableMoves(board);
  const randomIndex = Math.floor(Math.random() * available.length);
  return available[randomIndex];
}

/**
 * Medium difficulty: Block player from winning or take immediate win, otherwise random.
 */
function getMediumMove(board: BoardState, aiPlayer: Player, humanPlayer: Player): number {
  // 1. Take immediate winning move for AI
  const winMove = findStrategicMove(board, aiPlayer);
  if (winMove !== null) return winMove;

  // 2. Block human's immediate winning move
  const blockMove = findStrategicMove(board, humanPlayer);
  if (blockMove !== null) return blockMove;

  // 3. Play center if available (highly strategic)
  if (board[4] === null && Math.random() > 0.3) {
    return 4;
  }

  // 4. Fallback to random
  return getEasyMove(board);
}

/**
 * Unbeatable difficulty: Minimax algorithm implementation
 */
function minimax(board: BoardState, depth: number, isMax: boolean, aiPlayer: 'O' | 'X', humanPlayer: 'O' | 'X'): { score: number; move: number } {
  const scoreWin = checkWin(board, aiPlayer);
  const scoreLose = checkWin(board, humanPlayer);

  if (scoreWin.won) return { score: 10 - depth, move: -1 };
  if (scoreLose.won) return { score: -10 + depth, move: -1 };
  if (!board.includes(null)) return { score: 0, move: -1 };

  const available = getAvailableMoves(board);
  let bestMove = -1;

  if (isMax) {
    let bestScore = -Infinity;
    for (const move of available) {
      const nextBoard = [...board];
      nextBoard[move] = aiPlayer;
      const result = minimax(nextBoard, depth + 1, false, aiPlayer, humanPlayer);
      if (result.score > bestScore) {
        bestScore = result.score;
        bestMove = move;
      }
    }
    return { score: bestScore, move: bestMove };
  } else {
    let bestScore = Infinity;
    for (const move of available) {
      const nextBoard = [...board];
      nextBoard[move] = humanPlayer;
      const result = minimax(nextBoard, depth + 1, true, aiPlayer, humanPlayer);
      if (result.score < bestScore) {
        bestScore = result.score;
        bestMove = move;
      }
    }
    return { score: bestScore, move: bestMove };
  }
}

/**
 * Calculates correct AI move based on difficulty
 * @returns Object indicating index chosen and whether it was a block move
 */
export function calculateAIMove(
  board: BoardState,
  difficulty: AIDifficulty,
  aiPlayer: Player,
  humanPlayer: Player
): { move: number; isBlock: boolean } {
  const activeAI = aiPlayer || 'O';
  const activeHuman = humanPlayer || 'X';

  // Check if AI would have blocked human with this move, for conversational quote trigger
  const potentialBlock = findStrategicMove(board, activeHuman);

  let chosenMove = -1;

  switch (difficulty) {
    case 'easy':
      chosenMove = getEasyMove(board);
      break;

    case 'medium':
      chosenMove = getMediumMove(board, activeAI, activeHuman);
      break;

    case 'unbeatable': {
      // For fast feedback / startup, if board is empty, take a center/corner instantly without recursing
      const available = getAvailableMoves(board);
      if (available.length === 9) {
        const standardFirsts = [4, 0, 2, 6, 8];
        const randomStart = standardFirsts[Math.floor(Math.random() * standardFirsts.length)];
        chosenMove = randomStart;
      } else {
        const minimaxResult = minimax(board, 0, true, activeAI as 'O' | 'X', activeHuman as 'X' | 'O');
        chosenMove = minimaxResult.move !== -1 ? minimaxResult.move : getEasyMove(board);
      }
      break;
    }

    case 'chaotic': {
      // 60% unbeatable perfect play, 40% random
      if (Math.random() < 0.6) {
        const minimaxResult = minimax(board, 0, true, activeAI as 'O' | 'X', activeHuman as 'X' | 'O');
        chosenMove = minimaxResult.move !== -1 ? minimaxResult.move : getEasyMove(board);
      } else {
        chosenMove = getEasyMove(board);
      }
      break;
    }

    default:
      chosenMove = getEasyMove(board);
  }

  return {
    move: chosenMove,
    isBlock: potentialBlock !== null && chosenMove === potentialBlock
  };
}
