// Main application entry housing states and event systems of the Tic Tac Toe board

import { useState, useEffect, useCallback, useRef } from 'react';
import { BoardState, Player, GameMode, AIDifficulty, GameStats, GameHistoryEntry, ThemeName } from './types';
import { calculateAIMove, checkWin } from './utils/ai';
import { GAME_THEMES } from './utils/themes';
import { audio } from './utils/audio';

// Components
import { GameBoard } from './components/GameBoard';
import { ThemeSelector } from './components/ThemeSelector';
import { StatsPanel } from './components/StatsPanel';

// Icons
import { RotateCcw, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const STORAGE_STATS_KEY = 'tictactoe_portfolio_stats_v1';
const STORAGE_HISTORY_KEY = 'tictactoe_portfolio_history_v1';
const STORAGE_THEME_KEY = 'tictactoe_portfolio_theme_v1';
const STORAGE_DIFFICULTY_KEY = 'tictactoe_portfolio_difficulty_v1';
const STORAGE_MODE_KEY = 'tictactoe_portfolio_mode_v1';

export default function App() {
  // --- Game Config States ---
  const [gameMode, setGameMode] = useState<GameMode>(() => {
    const saved = localStorage.getItem(STORAGE_MODE_KEY);
    return (saved as GameMode) || 'ai';
  });
  
  const [difficulty, setDifficulty] = useState<AIDifficulty>(() => {
    const saved = localStorage.getItem(STORAGE_DIFFICULTY_KEY);
    return (saved as AIDifficulty) || 'medium';
  });

  const [currentTheme, setCurrentTheme] = useState<ThemeName>(() => {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    return (saved as ThemeName) || 'cosmic';
  });

  const [humanPlayer, setHumanPlayer] = useState<'X' | 'O'>('X');
  const aiPlayer = humanPlayer === 'X' ? 'O' : 'X';

  // --- Board States ---
  const [board, setBoard] = useState<BoardState>(() => Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [gameActive, setGameActive] = useState<boolean>(true);
  const [winningCombo, setWinningCombo] = useState<number[]>([]);
  const [statusMessage, setStatusMessage] = useState<string>('Your turn! Select a cell to play.');

  // --- Sound & UI States ---
  const [isMuted, setIsMuted] = useState<boolean>(() => audio.getMuteStatus());
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);

  // --- Stats & History States ---
  const [stats, setStats] = useState<GameStats>(() => {
    const saved = localStorage.getItem(STORAGE_STATS_KEY);
    return saved ? JSON.parse(saved) : { xWins: 0, oWins: 0, draws: 0, totalGames: 0, streak: 0 };
  });

  const [history, setHistory] = useState<GameHistoryEntry[]>(() => {
    const saved = localStorage.getItem(STORAGE_HISTORY_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const themeObj = GAME_THEMES[currentTheme];

  // Synchronize localStorage configuration properties
  useEffect(() => {
    localStorage.setItem(STORAGE_MODE_KEY, gameMode);
  }, [gameMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_DIFFICULTY_KEY, difficulty);
  }, [difficulty]);

  useEffect(() => {
    localStorage.setItem(STORAGE_THEME_KEY, currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_STATS_KEY, JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  // Sync Audio Engine state
  const handleToggleMute = () => {
    const nextMuted = audio.toggleMute();
    setIsMuted(nextMuted);
    if (!nextMuted) {
      audio.playUISweep();
    }
  };

  // Celebrate with premium confetti
  const launchVictoryConfetti = () => {
    if (isMuted) return;
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: currentTheme === 'arcade' 
        ? ['#10b981', '#f5f5f7', '#d946ef', '#22d3ee'] 
        : currentTheme === 'zen'
        ? ['#7c7261', '#9b7e64', '#433f38', '#eae4d8']
        : currentTheme === 'cyberpunk'
        ? ['#f3e600', '#ff003c', '#00f0ff', '#ffffff']
        : ['#22d3ee', '#f43f5e', '#a855f7', '#3b82f6']
    });
  };

  // Core Game Over & History Logging Logic
  const handleGameOver = useCallback((winner: 'X' | 'O' | 'Draw', combo: number[] = []) => {
    setGameActive(false);
    if (combo.length > 0) {
      setWinningCombo(combo);
    }

    // Play sounds
    if (winner === 'Draw') {
      audio.playDraw();
      setStatusMessage("Match drawn! Well played.");
    } else {
      audio.playWin();
      setStatusMessage(`Player ${winner} has won!`);
      // Celebrate if human won
      if (gameMode === 'local' || winner === humanPlayer) {
        launchVictoryConfetti();
      }
    }

    // Update statistics
    setStats((prev) => {
      const isXWin = winner === 'X';
      const isOWin = winner === 'O';
      
      let nextStreak = prev.streak;
      if (winner === 'Draw') {
        nextStreak = 0;
      } else {
        const humanWon = (winner === humanPlayer);
        nextStreak = humanWon ? prev.streak + 1 : 0;
      }

      return {
        xWins: prev.xWins + (isXWin ? 1 : 0),
        oWins: prev.oWins + (isOWin ? 1 : 0),
        draws: prev.draws + (winner === 'Draw' ? 1 : 0),
        totalGames: prev.totalGames + 1,
        streak: nextStreak,
      };
    });

    // Record timeline entry
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setHistory((prev) => {
      const activeMoves = board.filter(cell => cell !== null).length;
      const newEntry: GameHistoryEntry = {
        id: crypto.randomUUID(),
        winner,
        board,
        timestamp,
        mode: gameMode,
        difficulty: gameMode === 'ai' ? difficulty : undefined,
        totalMoves: activeMoves + (winner !== 'Draw' ? 1 : 0),
      };
      return [newEntry, ...prev];
    });
  }, [board, difficulty, gameMode, humanPlayer, isMuted, currentTheme]);

  // Start fresh game match
  const startNewMatch = () => {
    audio.playUISweep();
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinningCombo([]);
    setGameActive(true);
    
    // Check if AI is the starting player (when human plays as O)
    const isAiFirstMove = gameMode === 'ai' && aiPlayer === 'X';
    setIsAiThinking(isAiFirstMove);

    setStatusMessage(
      gameMode === 'ai'
        ? humanPlayer === 'X'
          ? 'Your turn! Choose a cell.'
          : 'AI is thinking...'
        : 'Turn: Player X'
    );
  };

  // Handle cell click from the Board
  const makeMove = useCallback((index: number) => {
    if (board[index] !== null || !gameActive || isAiThinking) {
      return;
    }

    const valuePlaced = currentPlayer;
    const nextBoard = [...board];
    nextBoard[index] = valuePlaced;
    
    // Play sound feedback
    audio.playClick(valuePlaced === 'X');
    setBoard(nextBoard);

    // Validate if current move closes the game
    const winCheck = checkWin(nextBoard, valuePlaced);
    if (winCheck.won) {
      handleGameOver(valuePlaced, winCheck.combination);
      return;
    }

    // Validate if current move fills up the board (Draw)
    if (!nextBoard.includes(null)) {
      handleGameOver('Draw');
      return;
    }

    // Switch turns
    const nextPlayer: Player = valuePlaced === 'X' ? 'O' : 'X';
    setCurrentPlayer(nextPlayer);

    // Enter AI thinking state if applicable
    const willAiMove = gameMode === 'ai' && nextPlayer === aiPlayer;
    setIsAiThinking(willAiMove);

    setStatusMessage(
      gameMode === 'ai'
        ? willAiMove
          ? 'AI is thinking...'
          : 'Your turn! Choose a cell.'
        : `Turn: Player ${nextPlayer}`
    );
  }, [board, currentPlayer, gameActive, isAiThinking, gameMode, aiPlayer, humanPlayer, handleGameOver]);

  // Execute AI strategy when isAiThinking is true
  useEffect(() => {
    if (!isAiThinking || !gameActive || gameMode !== 'ai') {
      return;
    }

    // Decoupled AI move scheduler with custom delay
    const responseDelay = difficulty === 'easy' ? 450 : difficulty === 'medium' ? 650 : 850;

    const timer = setTimeout(() => {
      const result = calculateAIMove(board, difficulty, aiPlayer, humanPlayer);
      
      setIsAiThinking(false);

      if (result.move !== -1) {
        const nextBoard = [...board];
        nextBoard[result.move] = aiPlayer;
        
        audio.playClick(aiPlayer === 'X');
        setBoard(nextBoard);

        const winCheck = checkWin(nextBoard, aiPlayer);
        if (winCheck.won) {
          handleGameOver(aiPlayer, winCheck.combination);
          return;
        }

        if (!nextBoard.includes(null)) {
          handleGameOver('Draw');
          return;
        }

        setCurrentPlayer(humanPlayer);
        setStatusMessage('Your turn! Choose a cell.');
      }
    }, responseDelay);

    return () => {
      clearTimeout(timer);
    };
  }, [
    isAiThinking,
    gameActive,
    gameMode,
    board,
    difficulty,
    aiPlayer,
    humanPlayer,
    handleGameOver
  ]);

  // Completely wipe score values
  const handleResetEntireData = () => {
    const confirmation = window.confirm('Are you sure you want to reset all game stats and logs?');
    if (confirmation) {
      setStats({ xWins: 0, oWins: 0, draws: 0, totalGames: 0, streak: 0 });
      setHistory([]);
      startNewMatch();
    }
  };

  // Fast switch game format
  const toggleGameMode = (mode: GameMode) => {
    if (mode !== gameMode) {
      audio.playUISweep();
      setGameMode(mode);
      
      const newBoard = Array(9).fill(null);
      setBoard(newBoard);
      setCurrentPlayer('X');
      setWinningCombo([]);
      setGameActive(true);
      
      const isAiStarting = mode === 'ai' && aiPlayer === 'X';
      setIsAiThinking(isAiStarting);

      setStatusMessage(
        mode === 'ai'
          ? isAiStarting
            ? 'AI is thinking...'
            : 'Your turn! Choose a cell.'
          : 'Turn: Player X'
      );
    }
  };

  // Toggle layout side marker
  const handleSwitchSide = (side: 'X' | 'O') => {
    if (side !== humanPlayer) {
      audio.playUISweep();
      setHumanPlayer(side);
      setBoard(Array(9).fill(null));
      setCurrentPlayer('X');
      setWinningCombo([]);
      setGameActive(true);
      
      const isAiStarting = side === 'O'; // If human is O, AI plays X and goes first
      setIsAiThinking(isAiStarting);

      setStatusMessage(side === 'X' ? 'Your turn! Choose a cell.' : 'AI is thinking...');
    }
  };

  return (
    <div
      id="app-theme-background"
      className={`min-h-screen w-full flex items-center justify-center p-4 sm:p-6 transition-all duration-500 ease-out ${themeObj.bg}`}
    >
      {/* Ambient background glows for Sophisticated Dark */}
      {currentTheme === 'cosmic' && (
        <div id="ambient-glows" className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[130px]" />
          <div className="absolute top-1/4 left-1/3 w-[350px] h-[350px] bg-purple-600/5 rounded-full blur-[110px]" />
        </div>
      )}

      <div
        id="applet-card-frame"
        className={`w-full max-w-4xl rounded-2xl sm:rounded-3xl p-5 sm:p-7 transition-all duration-300 z-10 ${themeObj.cardBg}`}
      >
        {/* Sleek App Top row */}
        <div id="top-nav-row" className="flex items-center justify-between border-b border-white/10 pb-5 mb-5">
          <div className="flex flex-col">
            <h1 id="brand-title" className={`text-xl sm:text-2xl font-bold tracking-tight uppercase ${themeObj.textPrimary}`}>
              Tic Tac
            </h1>
          </div>
        </div>

        {/* Dynamic Bento Column Layout */}
        <div id="bento-panel-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDE: Active Match Arena (7 columns width) */}
          <div id="left-arena-panel" className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Elegant Game Mode Selector Controller */}
            <div id="game-mode-selector-card" className="flex flex-col gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 shadow-lg">
              <span id="label-game-mode" className="text-[10px] text-slate-400 font-bold uppercase tracking-widest font-mono">
                Select Game Mode
              </span>
              <div id="mode-tabs-container" className="grid grid-cols-2 gap-2 bg-black/30 p-1.5 rounded-xl border border-white/5">
                <button
                  id="mode-btn-ai"
                  onClick={() => toggleGameMode('ai')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer text-center select-none ${
                    gameMode === 'ai'
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  🤖 Play with AI
                </button>
                <button
                  id="mode-btn-local"
                  onClick={() => toggleGameMode('local')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer text-center select-none ${
                    gameMode === 'local'
                      ? 'bg-gradient-to-r from-purple-500 to-violet-500 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  👥 Play with Friend (2 Player)
                </button>
              </div>
            </div>

            <div id="arena-status-container" className="flex flex-col gap-4 p-5 rounded-2xl bg-black/30 border border-white/5 shadow-inner">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col gap-1 select-none">
                  <span id="label-tactical" className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold font-mono">
                    Status
                  </span>
                  {/* Status message */}
                  <span id="status-display-message" className={`text-sm font-semibold tracking-wide ${themeObj.textPrimary} flex items-center gap-2`}>
                    {isAiThinking && (
                      <span className="w-2 h-2 bg-indigo-500 rounded-full animate-ping" />
                    )}
                    {statusMessage}
                  </span>
                </div>

                {/* Markers selector (Only in AI Mode) */}
                {gameMode === 'ai' && (
                  <div id="marker-choice-container" className="flex flex-col gap-1 items-end">
                    <span id="lbl-marker-side" className="text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono">
                      Your Identity
                    </span>
                    <div id="marker-selector-bar" className="flex p-0.5 bg-black/40 rounded-lg border border-white/10">
                      <button
                        id="side-btn-x"
                        onClick={() => handleSwitchSide('X')}
                        className={`px-3 py-1 text-xs font-bold rounded-md cursor-pointer transition-colors ${
                          humanPlayer === 'X' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        X
                      </button>
                      <button
                        id="side-btn-o"
                        onClick={() => handleSwitchSide('O')}
                        className={`px-3 py-1 text-xs font-bold rounded-md cursor-pointer transition-colors ${
                          humanPlayer === 'O' ? 'bg-purple-500 text-white' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        O
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Game board matrix component */}
              <div id="game-board-arena" className="py-4 flex justify-center items-center">
                <GameBoard
                  board={board}
                  onCellClick={makeMove}
                  winningCombo={winningCombo}
                  theme={themeObj}
                  gameActive={gameActive}
                />
              </div>

              {/* Play controls row */}
              <div id="arena-controls" className="flex items-center gap-3 justify-center pt-2">
                <button
                  id="btn-restart-match"
                  onClick={startNewMatch}
                  className={`px-6 py-3 rounded-xl flex items-center gap-2 font-bold cursor-pointer text-xs uppercase tracking-wider ${themeObj.buttonPrimary}`}
                >
                  <RotateCcw className="w-4 h-4" />
                  Restart Match
                </button>
              </div>
            </div>

            {/* Clean, Non-AI-Looking Difficulty Controller */}
            {gameMode === 'ai' && (
              <div id="difficulty-setting-card" className="flex flex-col gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span id="level-label" className="text-xs uppercase tracking-wider font-semibold text-slate-300">
                    Difficulty
                  </span>
                </div>
                <div id="level-buttons-grid" className="grid grid-cols-4 gap-2">
                  {(['easy', 'medium', 'unbeatable', 'chaotic'] as AIDifficulty[]).map((level) => {
                    const isSelected = level === difficulty;
                    const capitalize = level.charAt(0).toUpperCase() + level.slice(1);

                    return (
                      <button
                        key={level}
                        id={`level-btn-${level}`}
                        onClick={() => {
                          audio.playUISweep();
                          setDifficulty(level);
                          startNewMatch();
                        }}
                        className={`py-2 px-1 rounded-xl text-xs font-medium text-center border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-500/10 border-indigo-400 text-indigo-300 font-bold'
                            : 'bg-black/20 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                        }`}
                      >
                        {capitalize === 'Unbeatable' ? 'Hard' : capitalize === 'Chaotic' ? 'Wild' : capitalize}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT SIDE: Statistics & Customizations (5 columns width) */}
          <div id="right-side-customization" className="lg:col-span-5 flex flex-col gap-6">
            {/* Visual configuration components */}
            <div id="custom-styling-card" className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <ThemeSelector currentTheme={currentTheme} onThemeChange={setCurrentTheme} />
            </div>

            {/* Local Stats registries component */}
            <StatsPanel
              stats={stats}
              history={history}
              onResetStats={handleResetEntireData}
              theme={themeObj}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
