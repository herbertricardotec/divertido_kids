import React, { useState } from 'react';
import Menu from './components/Menu';
import Game from './components/Game';
import Result from './components/Result';
import { GameMode, GameState } from './types';
import { GAME_CONFIG } from './constants';
import { setSoundMuted } from './services/soundEffects';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [gameMode, setGameMode] = useState<GameMode | null>(null);
  const [score, setScore] = useState(0);
  const [gameSessionId, setGameSessionId] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      setSoundMuted(next);
      return next;
    });
  };

  const handleStartGame = (mode: GameMode) => {
    setGameMode(mode);
    setScore(0);
    setGameSessionId((prev) => prev + 1);
    setGameState(GameState.PLAYING);
  };

  const handleEndGame = (finalScore: number) => {
    setScore(finalScore);
    setGameState(GameState.RESULT);
  };

  const handlePlayAgain = () => {
    setScore(0);
    setGameSessionId((prev) => prev + 1);
    setGameState(GameState.PLAYING);
  };

  const handleBackToMenu = () => {
    setGameState(GameState.MENU);
    setGameMode(null);
    setScore(0);
  };

  return (
    <div className="w-full min-h-[100dvh] font-sans">
      {gameState === GameState.MENU && (
        <Menu
          onSelectMode={handleStartGame}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      )}

      {gameState === GameState.PLAYING && gameMode && (
        <Game
          key={gameSessionId}
          mode={gameMode}
          onEndGame={handleEndGame}
          onBack={handleBackToMenu}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      )}

      {gameState === GameState.RESULT && (
        <Result
          score={score}
          totalRounds={GAME_CONFIG.ROUNDS_PER_GAME}
          onPlayAgain={handlePlayAgain}
          onHome={handleBackToMenu}
        />
      )}
    </div>
  );
};

export default App;