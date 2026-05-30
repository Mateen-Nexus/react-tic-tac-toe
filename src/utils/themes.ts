// Beautiful and responsive theme configs for the gameplay board

import { ThemeColors, ThemeName } from '../types';

export const GAME_THEMES: Record<ThemeName, ThemeColors> = {
  cosmic: {
    name: 'cosmic',
    label: 'Sophisticated Dark',
    bg: 'bg-[#050505] text-slate-200 relative overflow-hidden',
    cardBg: 'bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm shadow-[0_20px_50px_rgba(0,0,0,0.7)]',
    textPrimary: 'text-white font-sans tracking-wide',
    textSecondary: 'text-indigo-400 font-mono tracking-widest text-[11px] uppercase',
    border: 'border-white/10',
    gridBg: 'bg-white/5 p-3 rounded-2xl border border-white/10 backdrop-blur-sm',
    cellBg: 'bg-white/5 border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]',
    cellHoverBg: 'hover:bg-white/10 hover:border-indigo-450 hover:scale-[1.03] hover:shadow-[0_0_15px_rgba(129,140,248,0.25)]',
    xColor: 'text-indigo-400 drop-shadow-[0_0_12px_rgba(129,140,248,0.6)] font-extrabold',
    oColor: 'text-purple-400 drop-shadow-[0_0_12px_rgba(192,132,252,0.6)] font-extrabold',
    accent: 'bg-indigo-500',
    buttonPrimary: 'bg-white text-black font-semibold uppercase tracking-[0.2em] hover:bg-indigo-400 hover:text-white transition-all duration-200 shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95',
    buttonSecondary: 'bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 active:scale-95 transition-all duration-200'
  },
  arcade: {
    name: 'arcade',
    label: 'Retro Arcade',
    bg: 'bg-slate-950 relative overflow-hidden before:absolute before:inset-0 before:bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] before:bg-[length:100%_4px,3px_100%]',
    cardBg: 'bg-slate-950/90 border-2 border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.25)]',
    textPrimary: 'text-emerald-400 font-mono tracking-wider uppercase',
    textSecondary: 'text-emerald-600/90 font-mono text-sm',
    border: 'border-emerald-500/50',
    gridBg: 'bg-black/90 p-4 rounded-lg border-2 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.1)]',
    cellBg: 'bg-black/80 border border-emerald-500/30',
    cellHoverBg: 'hover:bg-emerald-950/40 hover:border-emerald-400 hover:scale-[1.02]',
    xColor: 'text-fuchsia-500 font-bold drop-shadow-[0_0_14px_rgba(217,70,239,0.7)]',
    oColor: 'text-cyan-400 font-bold drop-shadow-[0_0_14px_rgba(34,211,238,0.7)]',
    accent: 'bg-emerald-500',
    buttonPrimary: 'bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.6)] active:scale-95 transition-all duration-200 uppercase tracking-widest text-sm rounded-none border border-emerald-400',
    buttonSecondary: 'bg-transparent border border-emerald-600 hover:border-emerald-400 hover:bg-emerald-950/20 text-emerald-400 active:scale-95 transition-all duration-200 rounded-none uppercase text-xs tracking-wider'
  },
  zen: {
    name: 'zen',
    label: 'Zen Garden',
    bg: 'bg-gradient-to-br from-[#f2efe9] to-[#dfdad0]',
    cardBg: 'bg-[#faf8f5]/95 shadow-[0_15px_35px_rgba(84,79,69,0.08),0_2px_10px_rgba(84,79,69,0.02)] border border-[#e5dfd3] rounded-3xl',
    textPrimary: 'text-[#433f38] font-sans font-medium tracking-tight',
    textSecondary: 'text-[#8c8577] font-sans text-sm',
    border: 'border-[#eae4d8]',
    gridBg: 'bg-[#efebe2] p-3 rounded-2xl border border-[#dfdad0]',
    cellBg: 'bg-[#faf8f5] shadow-[0_2px_4px_rgba(84,79,69,0.04)] rounded-xl border border-white',
    cellHoverBg: 'hover:bg-[#fbfaf8] hover:scale-[1.01]',
    xColor: 'text-slate-700 tracking-tighter drop-shadow-[0_1px_2px_rgba(0,0,0,0.15)] font-light',
    oColor: 'text-[#9b7e64] tracking-tighter drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] font-light',
    accent: 'bg-[#433f38]',
    buttonPrimary: 'bg-[#7c7261] hover:bg-[#6c6150] text-[#fbfaf8] shadow-md shadow-amber-900/5 active:scale-95 rounded-xl font-medium tracking-tight',
    buttonSecondary: 'bg-[#efebe2] hover:bg-[#e4dfd4] text-[#5c564c] active:scale-95 rounded-xl font-medium tracking-tight border border-[#dfdad0]/60'
  },
  cyberpunk: {
    name: 'cyberpunk',
    label: 'Cyberpunk 2.0',
    bg: 'bg-black bg-[radial-gradient(rgba(242,242,15,0.03)_1px,transparent_1px)] bg-[size:16px_16px]',
    cardBg: 'bg-[#0a0a0c] border-[3px] border-[#f3e600] rounded-none shadow-[4px_4px_0px_#f3e600,0_0_20px_rgba(243,230,0,0.15)] relative overflow-hidden',
    textPrimary: 'text-white font-mono uppercase font-black italic tracking-wide',
    textSecondary: 'text-[#f3e600] font-mono text-xs uppercase tracking-widest',
    border: 'border-[#222228]',
    gridBg: 'bg-[#111116] p-4 rounded-none border-2 border-[#222228]',
    cellBg: 'bg-[#08080a] border border-[#222228] shadow-[inset_0_0_10px_rgba(0,0,0,0.9)] rounded-none relative',
    cellHoverBg: 'hover:bg-[#121217] hover:border-[#f3e600] hover:scale-[1.03] hover:shadow-[0_0_10px_rgba(243,230,0,0.4)]',
    xColor: 'text-[#ff003c] font-black drop-shadow-[0_0_12px_#ff003c]',
    oColor: 'text-[#00f0ff] font-black drop-shadow-[0_0_12px_#00f0ff]',
    accent: 'bg-[#f3e600]',
    buttonPrimary: 'bg-[#f3e600] text-black font-black hover:bg-white hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[4px_4px_0px_#ff003c] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all duration-150 uppercase italic text-sm rounded-none border border-black',
    buttonSecondary: 'bg-[#111116] hover:bg-[#1a1a24] text-white active:scale-95 transition-all duration-200 border-2 border-[#222228] text-xs uppercase rounded-none'
  }
};
