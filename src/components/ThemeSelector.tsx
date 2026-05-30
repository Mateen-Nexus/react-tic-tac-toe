// Interactive theme manager enabling visual swaps across aesthetic presets

import React from 'react';
import { ThemeName } from '../types';
import { GAME_THEMES } from '../utils/themes';
import { audio } from '../utils/audio';
import { Paintbrush } from 'lucide-react';

interface ThemeSelectorProps {
  currentTheme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ currentTheme, onThemeChange }) => {
  const handleThemeChange = (theme: ThemeName) => {
    if (theme !== currentTheme) {
      audio.playUISweep();
      onThemeChange(theme);
    }
  };

  const themeKeys = Object.keys(GAME_THEMES) as ThemeName[];

  return (
    <div id="theme-selector-container" className="flex flex-col gap-3">
      <div className="flex items-center gap-2 mb-1">
        <Paintbrush id="icon-paintbrush" className="w-4 h-4 opacity-70" />
        <span id="txt-theme-label" className="text-xs uppercase tracking-wider font-semibold opacity-75">
          Aesthetic Theme
        </span>
      </div>
      <div id="theme-buttons-grid" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {themeKeys.map((key) => {
          const theme = GAME_THEMES[key];
          const isSelected = key === currentTheme;

          return (
            <button
              key={key}
              id={`theme-btn-${key}`}
              onClick={() => handleThemeChange(key)}
              className={`flex items-center gap-2 p-2 rounded-xl text-left border transition-all text-xs cursor-pointer ${
                isSelected
                  ? key === 'cosmic'
                    ? 'border-indigo-500 bg-indigo-500/10 font-bold'
                    : key === 'arcade'
                    ? 'border-emerald-500 bg-emerald-505/10 font-bold'
                    : key === 'zen'
                    ? 'border-slate-500 bg-slate-500/15 font-bold'
                    : 'border-[#f3e600] bg-[#f3e600]/10 font-bold'
                  : 'border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50 hover:border-zinc-700'
              } flex-1 min-w-[max-content]`}
            >
              {/* Colored Indicator Dot */}
              <span
                id={`theme-dot-${key}`}
                className={`w-3 h-3 rounded-full flex-shrink-0 ${
                  key === 'cosmic'
                    ? 'bg-indigo-500 bg-gradient-to-br from-indigo-400 to-purple-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]'
                    : key === 'arcade'
                    ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                    : key === 'zen'
                    ? 'bg-[#7c7261]'
                    : 'bg-[#f3e600] shadow-[0_0_10px_rgba(243,230,0,0.5)]'
                }`}
              />
              <span id={`theme-lbl-${key}`}>{theme.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
