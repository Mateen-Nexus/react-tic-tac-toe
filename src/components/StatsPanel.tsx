// Matches tracking module illustrating wins, draws, streaks, and history data streams

import React from 'react';
import { GameHistoryEntry, GameStats, ThemeColors } from '../types';
import { Activity, Clock, Award, Trash2 } from 'lucide-react';
import { audio } from '../utils/audio';

interface StatsPanelProps {
  stats: GameStats;
  history: GameHistoryEntry[];
  onResetStats: () => void;
  theme: ThemeColors;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ stats, history, onResetStats, theme }) => {
  const total = stats.totalGames;
  const xPercent = total > 0 ? Math.round((stats.xWins / total) * 100) : 0;
  const oPercent = total > 0 ? Math.round((stats.oWins / total) * 100) : 0;
  const drawPercent = total > 0 ? Math.round((stats.draws / total) * 100) : 100 - xPercent - oPercent;

  // SVG parameters for neat Win Ring
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (xPercent / 100) * circumference;

  const handleClearHistory = () => {
    audio.playUISweep();
    onResetStats();
  };

  // Determine dynamic accent color class for SVG ring and progress bars based on the theme
  const getThemeAccentClass = () => {
    if (theme.name === 'cosmic') return 'stroke-indigo-400';
    if (theme.name === 'arcade') return 'stroke-emerald-400';
    if (theme.name === 'zen') return 'stroke-stone-700';
    return 'stroke-[#f3e600]';
  };

  const getThemeTextAccentClass = () => {
    if (theme.name === 'cosmic') return 'text-indigo-400';
    if (theme.name === 'arcade') return 'text-emerald-400';
    if (theme.name === 'zen') return 'text-stone-700';
    return 'text-[#f3e600]';
  };

  const getThemeBarColorClass = (player: 'X' | 'O') => {
    if (player === 'X') {
      if (theme.name === 'cosmic') return 'bg-indigo-400';
      if (theme.name === 'arcade') return 'bg-fuchsia-500';
      if (theme.name === 'zen') return 'bg-[#7c7261]';
      return 'bg-[#ff003c]';
    } else {
      if (theme.name === 'cosmic') return 'bg-purple-400';
      if (theme.name === 'arcade') return 'bg-cyan-400';
      if (theme.name === 'zen') return 'bg-[#9b7e64]';
      return 'bg-[#00f0ff]';
    }
  };

  return (
    <div id="stats-panel-content" className={`flex flex-col gap-5 p-5 rounded-2xl ${theme.cardBg} border ${theme.border}`}>
      {/* Metrics Row */}
      <div id="stats-header-bar" className={`flex items-center justify-between border-b ${theme.border} pb-3`}>
        <div className="flex items-center gap-2">
          <Activity id="activity-icon" className={`w-4 h-4 ${getThemeTextAccentClass()}`} />
          <span id="stats-title-text" className={`text-xs uppercase tracking-widest font-bold ${theme.textPrimary}`}>
            Match Stats
          </span>
        </div>
        {total > 0 && (
          <button
            id="clear-stats-btn"
            onClick={handleClearHistory}
            className="flex items-center gap-1 text-[10px] text-rose-500 hover:text-rose-450 font-bold py-1 px-2.5 rounded-lg hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      <div id="stats-dashboard-grid" className="grid grid-cols-2 gap-4">
        {/* Dynamic circular SVG gauge */}
        <div id="stats-gauge-card" className={`flex items-center gap-3 p-3 rounded-xl bg-black/15 border ${theme.border}`}>
          <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="24"
                cy="24"
                r={radius}
                className="stroke-black/10"
                strokeWidth="3.5"
                fill="transparent"
              />
              <circle
                cx="24"
                cy="24"
                r={radius}
                className={`${getThemeAccentClass()} transition-all duration-500`}
                strokeWidth="3.5"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <span id="percentage-lbl" className={`absolute text-[10px] font-bold ${getThemeTextAccentClass()}`}>
              {xPercent}%
            </span>
          </div>

          <div id="gauge-numbers" className="flex flex-col min-w-0">
            <span id="gauge-label" className={`text-[9px] uppercase tracking-wider font-semibold opacity-60 ${theme.textPrimary}`}>
              X Wins
            </span>
            <span id="gauge-val" className={`text-base font-bold tracking-tight leading-none mt-1 ${theme.textPrimary}`}>
              {stats.xWins}
            </span>
          </div>
        </div>

        {/* Hot game-streak visual indicators */}
        <div id="stats-streak-card" className={`flex items-center gap-3 p-3 rounded-xl bg-black/15 border ${theme.border}`}>
          <div id="streak-icon-box" className={`w-10 h-10 rounded-lg flex items-center justify-center border flex-shrink-0 bg-amber-500/5 border-amber-500/20 text-amber-500`}>
            <Award className="w-5 h-5" />
          </div>
          <div id="streak-numbers" className="flex flex-col">
            <span id="streak-lbl" className={`text-[9px] uppercase tracking-wider font-semibold opacity-60 ${theme.textPrimary}`}>
              Streak
            </span>
            <span id="streak-val" className={`text-base font-bold tracking-tight leading-none mt-1 ${theme.textPrimary}`}>
              {stats.streak}
            </span>
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div id="ratio-bars-container" className="flex flex-col gap-2 pt-1">
        <div className={`flex justify-between items-center text-[9px] uppercase tracking-wider font-bold opacity-75 ${theme.textPrimary}`}>
          <span className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${getThemeBarColorClass('O')}`} />
            O Wins ({oPercent}%)
          </span>
          <span>Draws ({drawPercent}%)</span>
        </div>
        <div id="ratio-bars-progress" className="w-full h-1.5 bg-black/15 rounded-full overflow-hidden flex">
          <div
            id="bar-x"
            style={{ width: `${xPercent}%` }}
            className={`h-full ${getThemeBarColorClass('X')} transition-all duration-500`}
            title={`Player X: ${xPercent}%`}
          />
          <div
            id="bar-o"
            style={{ width: `${oPercent}%` }}
            className={`h-full ${getThemeBarColorClass('O')} transition-all duration-500`}
            title={`Player O: ${oPercent}%`}
          />
          <div
            id="bar-draw"
            style={{ width: `${drawPercent}%` }}
            className="h-full bg-stone-500/30 transition-all duration-500"
            title={`Draws: ${drawPercent}%`}
          />
        </div>
      </div>

      {/* Historical Ledger Table */}
      <div id="history-section" className={`flex flex-col gap-2 pt-3 border-t ${theme.border}`}>
        <span id="history-header" className={`text-[9px] uppercase tracking-wider font-bold opacity-50 ${theme.textPrimary}`}>
          Session History ({history.length})
        </span>

        {history.length === 0 ? (
          <div id="history-empty" className={`flex flex-col items-center justify-center py-6 text-center rounded-xl border border-dashed ${theme.border} bg-black/5`}>
            <Clock className="w-4 h-4 opacity-30 mb-1" />
            <p id="empty-history-txt" className={`text-[10px] opacity-50 ${theme.textPrimary}`}>
              No matches logged yet.
            </p>
          </div>
        ) : (
          <div id="history-table-wrapper" className="max-h-[140px] overflow-y-auto pr-1 flex flex-col gap-1.5 scrollbar-thin scrollbar-thumb-white/10">
            {history.slice(0, 5).map((game) => (
              <div
                key={game.id}
                id={`history-row-${game.id}`}
                className={`flex items-center justify-between p-2 rounded-xl bg-black/10 border ${theme.border} text-[10px]`}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    id={`history-win-badge-${game.id}`}
                    className={`px-1.5 py-0.5 rounded-md font-bold ${
                      game.winner === 'X'
                        ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                        : game.winner === 'O'
                        ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                        : 'bg-stone-500/10 text-stone-400 border border-stone-500/20'
                    }`}
                  >
                    {game.winner === 'Draw' ? 'Draw' : `Winner: ${game.winner}`}
                  </span>
                  <span id={`history-mode-badge-${game.id}`} className={`opacity-60 truncate capitalize ${theme.textPrimary}`}>
                    {game.mode === 'ai' ? `vs ${game.difficulty === 'unbeatable' ? 'Hard' : game.difficulty === 'chaotic' ? 'Wild' : game.difficulty} bot` : 'local'}
                  </span>
                </div>
                <span id={`history-time-${game.id}`} className={`font-mono opacity-40 flex-shrink-0 text-right ${theme.textPrimary}`}>
                  {game.timestamp}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
