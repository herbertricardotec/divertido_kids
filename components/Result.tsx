import React, { useEffect } from 'react';
import { RefreshCw, Home } from 'lucide-react';
import Confetti from './Confetti';
import { Star3D } from './Visual3D';
import Trophy3D from './Trophy3D';
import { playPopSound, playVictoryFanfare } from '../services/soundEffects';
import { speakText } from '../services/geminiService';

interface ResultProps {
  score: number;
  totalRounds: number;
  onPlayAgain: () => void;
  onHome: () => void;
}

const Result: React.FC<ResultProps> = ({ score, totalRounds, onPlayAgain, onHome }) => {
  const percentage = (score / totalRounds) * 100;

  let headline = 'Bom trabalho!';
  let spokenPraise = 'Bom trabalho! Você conseguiu!';
  if (percentage === 100) {
    headline = 'Perfeito! Você brilhou!';
    spokenPraise = 'Perfeito! Você ganhou todas as estrelas!';
  } else if (percentage >= 80) {
    headline = 'Incrível!';
    spokenPraise = 'Incrível! Você foi muito bem!';
  } else if (percentage >= 50) {
    headline = 'Muito bem!';
    spokenPraise = 'Muito bem! Continue brincando!';
  }

  useEffect(() => {
    playVictoryFanfare();
    const timer = window.setTimeout(() => {
      speakText(spokenPraise);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [spokenPraise]);

  return (
    <div className="min-h-[100dvh] w-full studio-canvas safe-screen md:p-8 flex items-center justify-center relative overflow-hidden">
      <Confetti />

      <div className="clay-card animate-jelly-pop z-10 w-full max-w-xl rounded-[2rem] sm:rounded-[2.5rem] px-5 py-6 sm:px-10 sm:py-10 text-center flex flex-col items-center">
        {/* Real-time Interactive 3D Golden Trophy (transparent background) */}
        <div className="w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 -mt-2 mb-1 sm:mb-2">
          <Trophy3D score={score} totalRounds={totalRounds} className="w-full h-full" />
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-slate-800 mb-4 sm:mb-5 text-balance leading-tight">
          {headline}
        </h1>

        {/* Reference-Inspired 3D 5-Star Cream Plaque */}
        <div className="clay-plaque rounded-2xl sm:rounded-3xl px-4 py-2.5 sm:px-7 sm:py-4 flex items-center justify-center gap-1.5 sm:gap-3 mb-4 sm:mb-5">
          {Array.from({ length: totalRounds }).map((_, i) => {
            const earned = i < score;
            return (
              <div
                key={i}
                className={earned ? 'animate-star-pop' : 'opacity-80'}
                style={{ animationDelay: `${i * 95}ms` }}
              >
                <Star3D filled={earned} size={42} className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
            );
          })}
        </div>

        <p className="font-display font-semibold text-lg sm:text-2xl text-slate-600 mb-6 sm:mb-8 tabular-nums">
          Você acertou <span className="text-amber-500 font-bold">{score}</span> de{' '}
          <span className="text-slate-800 font-bold">{totalRounds}</span> estrelas!
        </p>

        {/* Thumb-zone primary 3D buttons */}
        <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 w-full justify-center">
          <button
            type="button"
            onClick={() => {
              playPopSound();
              onPlayAgain();
            }}
            className="btn-3d btn-3d-emerald min-h-[52px] flex-1 rounded-2xl px-6 py-3.5 sm:py-4 font-display font-bold text-lg sm:text-xl flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
          >
            <RefreshCw className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.6]" />
            Jogar Novamente
          </button>

          <button
            type="button"
            onClick={() => {
              playPopSound();
              onHome();
            }}
            className="btn-3d btn-3d-sky min-h-[52px] flex-1 rounded-2xl px-6 py-3.5 sm:py-4 font-display font-bold text-lg sm:text-xl flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            <Home className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.6]" />
            Escolher Jogo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Result;