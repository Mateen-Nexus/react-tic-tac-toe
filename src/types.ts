// Custom type definitions for the Tic Tac Toe portfolio application

export type Player = 'X' | 'O' | null;

export type BoardState = Player[];

export type GameMode = 'local' | 'ai';

export type AIDifficulty = 'easy' | 'medium' | 'unbeatable' | 'chaotic';

export interface GameStats {
  xWins: number;
  oWins: number;
  draws: number;
  totalGames: number;
  streak: number;
}

export interface GameHistoryEntry {
  id: string;
  winner: 'X' | 'O' | 'Draw';
  board: BoardState;
  timestamp: string;
  mode: GameMode;
  difficulty?: AIDifficulty;
  totalMoves: number;
}

export type ThemeName = 'cosmic' | 'arcade' | 'zen' | 'cyberpunk';

export interface ThemeColors {
  name: ThemeName;
  label: string;
  bg: string;
  cardBg: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  gridBg: string;
  cellBg: string;
  cellHoverBg: string;
  xColor: string;
  oColor: string;
  accent: string;
  buttonPrimary: string;
  buttonSecondary: string;
}

