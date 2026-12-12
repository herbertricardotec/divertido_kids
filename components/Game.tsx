import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameMode, RoundData, GameItem } from '../types';
import { GAME_CONFIG, getDataForMode, POSITIVE_MESSAGES } from '../constants';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import { generateAudio, playAudio, speakText } from '../services/geminiService';
import { playPopSound, playSuccessChime, playGentleBoing } from '../services/soundEffects';
import {
  ASSETS_3D,
  Asset3D,
  Star3D,
  Heart3D,
  ColorToy3D,
  AnimalToy3D,
  NumberToy3D,
} from './Visual3D';
import Confetti from './Confetti';

interface GameProps {
  mode: GameMode;
  onEndGame: (score: number) => void;
  onBack: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

const buildInstructionText = (mode: GameMode, target: GameItem): string => {
  switch (mode) {
    case GameMode.COLORS:
      return `Clique na cor ${target.label}`;
    case GameMode.ANIMALS:
      return `Clique n${target.article} ${target.label}`;
    case GameMode.NUMBERS:
      return `Clique no ${target.label}`;
  }
};

const Game: React.FC<GameProps> = ({ mode, onEndGame, onBack, isMuted, onToggleMute }) => {
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [roundData, setRoundData] = useState<RoundData | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [feedbackType, setFeedbackType] = useState<'success' | 'error'>('success');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [instructionAudio, setInstructionAudio] = useState<AudioBuffer | null>(null);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const prevTargetIdRef = useRef<string | null>(null);
  const nextRoundTimeoutRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  const data = getDataForMode(mode);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (nextRoundTimeoutRef.current) {
        window.clearTimeout(nextRoundTimeoutRef.current);
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const generateRound = useCallback((): RoundData => {
    const candidates =
      data.length > 1 && prevTargetIdRef.current
        ? data.filter((item) => item.id !== prevTargetIdRef.current)
        : data;
    const target = candidates[Math.floor(Math.random() * candidates.length)];
    prevTargetIdRef.current = target.id;

    const otherItems = data.filter((item) => item.id !== target.id);
    const maxForMode = mode === GameMode.NUMBERS ? 4 : GAME_CONFIG.MAX_OPTIONS;
    const maxAllowed = Math.min(maxForMode, data.length);
    const minAllowed = Math.min(GAME_CONFIG.MIN_OPTIONS, maxAllowed);
    const numOptions =
      Math.floor(Math.random() * (maxAllowed - minAllowed + 1)) + minAllowed;

    const shuffledOthers = [...otherItems].sort(() => 0.5 - Math.random());
    const distractors = shuffledOthers.slice(0, numOptions - 1);
    const options = [target, ...distractors].sort(() => 0.5 - Math.random());

    return { target, options };
  }, [data, mode]);

  useEffect(() => {
    let cancelled = false;
    const newRound = generateRound();

    setRoundData(newRound);
    setFeedback(null);
    setShowConfetti(false);
    setFeedbackMessage(null);
    setShakingId(null);
    setInstructionAudio(null);
    setIsProcessing(false);

    const instructionText = buildInstructionText(mode, newRound.target);

    const prefetchAndSpeak = async () => {
      setIsAudioLoading(true);
      const buffer = await generateAudio(instructionText);
      if (cancelled || !mountedRef.current) return;

      setInstructionAudio(buffer);
      setIsAudioLoading(false);

      if (!isMuted) {
        setIsSpeaking(true);
        if (buffer) {
          await playAudio(buffer);
        } else {
          await speakText(instructionText);
        }
        if (!cancelled && mountedRef.current) {
          setIsSpeaking(false);
        }
      }
    };

    prefetchAndSpeak();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRound, generateRound, mode]);

  const handleSpeakInstruction = async () => {
    if (isProcessing || !roundData) return;
    playPopSound();

    const instructionText = buildInstructionText(mode, roundData.target);
    setIsProcessing(true);
    setIsSpeaking(true);

    try {
      if (instructionAudio) {
        await playAudio(instructionAudio);
      } else {
        await speakText(instructionText);
      }
    } finally {
      if (mountedRef.current) {
        setIsSpeaking(false);
        setIsProcessing(false);
      }
    }
  };

  const handleOptionClick = async (item: GameItem) => {
    if (feedback === 'correct' || !roundData || isProcessing) return;

    setIsProcessing(true);

    if (item.id === roundData.target.id) {
      const nextScore = score + 1;
      setFeedback('correct');
      setScore(nextScore);
      setShowConfetti(true);
      setFeedbackType('success');
      playSuccessChime();

      const randomMsg = POSITIVE_MESSAGES[Math.floor(Math.random() * POSITIVE_MESSAGES.length)];
      setFeedbackMessage(randomMsg);

      await speakText(randomMsg);

      if (!mountedRef.current) return;

      nextRoundTimeoutRef.current = window.setTimeout(() => {
        if (!mountedRef.current) return;
        if (currentRound < GAME_CONFIG.ROUNDS_PER_GAME - 1) {
          setCurrentRound((prev) => prev + 1);
        } else {
          onEndGame(nextScore);
        }
      }, 650);
    } else {
      setShakingId(item.id);
      setFeedbackType('error');
      playGentleBoing();

      const wrongText =
        mode === GameMode.COLORS
          ? `Essa é a cor ${item.label}`
          : `Esse é ${item.article} ${item.label}`;
      setFeedbackMessage(`Ops! ${wrongText}`);

      await speakText(`Ops! ${wrongText}`);

      if (!mountedRef.current) return;
      setShakingId(null);
      setFeedbackMessage(null);
      setIsProcessing(false);
    }
  };

  if (!roundData) {
    return (
      <div className="min-h-[100dvh] studio-canvas flex items-center justify-center font-display text-2xl font-bold text-slate-600">
        Preparando brincadeira...
      </div>
    );
  }

  const isFourOptions = roundData.options.length === 4;
  const gridLayoutClass = isFourOptions
    ? 'grid-cols-2 grid-rows-2 max-w-2xl'
    : 'grid-cols-2 grid-rows-3 md:grid-cols-3 md:grid-rows-2 max-w-4xl';

  const promptPrefix =
    mode === GameMode.COLORS
      ? 'Toque na cor'
      : mode === GameMode.ANIMALS
        ? `Toque n${roundData.target.article}`
        : 'Toque no';

  return (
    <div className="h-[100dvh] w-full studio-canvas safe-screen md:px-8 md:py-6 flex flex-col relative overflow-hidden">
      {showConfetti && <Confetti />}

      {/* Compact Mobile-Safe Top HUD (zero horizontal overflow on 360px phones) */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-5 z-20 shrink-0">
        <button
          type="button"
          onClick={() => {
            playPopSound();
            onBack();
          }}
          disabled={isProcessing && feedback === 'correct'}
          aria-label="Voltar ao menu"
          className="btn-3d btn-3d-coral min-h-[44px] min-w-[44px] rounded-2xl px-3 sm:px-5 py-2.5 flex items-center justify-center gap-2 font-display font-bold text-base sm:text-lg cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-300 shrink-0"
        >
          <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.8]" />
          <span className="hidden sm:inline whitespace-nowrap">Voltar</span>
        </button>

        {/* Reference-Inspired 3D Cream 5-Star Plaque */}
        <div className="flex flex-col items-center min-w-0">
          <div
            className="clay-plaque rounded-2xl px-2.5 py-1.5 sm:px-5 sm:py-2.5 flex items-center gap-1 sm:gap-2"
            aria-label={`Estrelas ganhas: ${score} de ${GAME_CONFIG.ROUNDS_PER_GAME}`}
          >
            {Array.from({ length: GAME_CONFIG.ROUNDS_PER_GAME }).map((_, idx) => {
              const earned = idx < score;
              return (
                <div
                  key={idx}
                  className={earned ? 'animate-star-pop' : 'opacity-90'}
                >
                  <Star3D
                    filled={earned}
                    size={28}
                    className="w-5 h-5 sm:w-7 sm:h-7"
                  />
                </div>
              );
            })}
          </div>
          <span className="text-[11px] sm:text-sm font-bold text-slate-500 mt-1 tabular-nums leading-none">
            Rodada {currentRound + 1} de {GAME_CONFIG.ROUNDS_PER_GAME}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              onToggleMute();
              if (isMuted) playPopSound();
            }}
            aria-label={isMuted ? 'Ativar som' : 'Silenciar som'}
            className="btn-3d btn-3d-cream min-h-[44px] min-w-[44px] rounded-2xl p-2.5 flex items-center justify-center text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
            ) : (
              <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-sky-500" />
            )}
          </button>

          {/* Floating glossy counter bubble shown on sm+ where width allows */}
          <div className="hidden sm:flex btn-3d btn-3d-amber rounded-2xl px-4 py-2.5 items-center gap-1.5 pointer-events-none">
            <Heart3D size={22} />
            <span className="font-display font-bold text-xl md:text-2xl leading-none tabular-nums">
              {score}
            </span>
          </div>
        </div>
      </header>

      {/* Reference-Inspired 3D Cream Speech-Bubble Instruction Prompt */}
      <div className="w-full max-w-3xl mx-auto flex justify-center mb-3.5 sm:mb-6 z-20 shrink-0">
        <button
          type="button"
          onClick={handleSpeakInstruction}
          disabled={isProcessing}
          aria-label="Ouvir instrução novamente"
          className="group clay-speech-bubble w-full sm:w-auto rounded-[1.5rem] sm:rounded-[2rem] px-3.5 py-2.5 sm:px-7 sm:py-4 flex items-center justify-center gap-3 sm:gap-5 cursor-pointer transition-transform duration-150 hover:-translate-y-1 active:translate-y-1 disabled:opacity-80 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
        >
          <span className="btn-3d btn-3d-sky w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0">
            {isSpeaking ? (
              <span className="flex items-end gap-1 h-5 sm:h-6" aria-hidden="true">
                <span className="w-1.5 h-3 bg-white rounded-full animate-sound-bar" />
                <span
                  className="w-1.5 h-5 sm:h-6 bg-white rounded-full animate-sound-bar"
                  style={{ animationDelay: '0.15s' }}
                />
                <span
                  className="w-1.5 h-4 bg-white rounded-full animate-sound-bar"
                  style={{ animationDelay: '0.3s' }}
                />
              </span>
            ) : (
              <Volume2
                className={`w-5 h-5 sm:w-7 sm:h-7 text-white ${isAudioLoading ? 'opacity-60' : ''}`}
              />
            )}
          </span>

          <h2 className="font-display font-bold text-xl sm:text-3xl md:text-4xl text-slate-800 text-left leading-tight">
            {promptPrefix}{' '}
            <span
              className="underline decoration-4 underline-offset-4"
              style={{
                color: roundData.target.accentHex || '#0284C7',
                textDecorationColor: `${roundData.target.accentHex || '#0284C7'}55`,
              }}
            >
              {roundData.target.label}
            </span>
            !
          </h2>

          <Heart3D size={28} className="hidden sm:block group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Feedback Floating 3D Celebration / Gentle Encouragement Card */}
      {feedbackMessage && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none px-4">
          <div className="clay-card animate-jelly-pop rounded-[2rem] sm:rounded-[2.5rem] px-6 py-5 sm:px-12 sm:py-8 flex flex-col items-center gap-2.5 sm:gap-3 max-w-xs sm:max-w-md w-full text-center">
            {feedbackType === 'success' ? (
              <Asset3D
                src={ASSETS_3D.celebrationClap}
                alt="Mãos 3D batendo palmas com estrelas"
                className="w-24 h-24 sm:w-36 sm:h-36"
                fallbackLabel="Parabéns!"
              />
            ) : (
              <Asset3D
                src={ASSETS_3D.mascotHappy}
                alt="Mascote amigável incentivando"
                className="w-20 h-20 sm:w-28 sm:h-28"
                fallbackLabel="Tente de novo!"
              />
            )}

            <h3
              className={`font-display font-bold text-2xl sm:text-4xl md:text-5xl leading-tight ${
                feedbackType === 'success' ? 'text-emerald-600' : 'text-amber-600'
              }`}
            >
              {feedbackMessage}
            </h3>

            {feedbackType === 'success' && (
              <div className="flex items-center gap-1.5 mt-0.5">
                <Star3D filled size={26} />
                <Star3D filled size={32} />
                <Star3D filled size={26} />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Flex-filling 3D Interactive Toy Grid: zero scroll on mobile, generous targets */}
      <main className="flex-1 min-h-0 flex items-center justify-center z-10 pb-2 sm:pb-4">
        <div
          className={`grid ${gridLayoutClass} gap-3 sm:gap-6 md:gap-7 w-full h-full max-h-[540px] sm:max-h-[560px]`}
        >
          {roundData.options.map((item) => {
            const isTarget = item.id === roundData.target.id;
            const isCorrectPick = feedback === 'correct' && isTarget;
            const isDimmed = feedback === 'correct' && !isTarget;
            const isShaking = shakingId === item.id;

            const baseTileClass =
              mode === GameMode.COLORS
                ? `tile-3d-color ${item.tileClass || 'tile-3d-red'} text-white`
                : 'clay-card-interactive text-slate-800';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOptionClick(item)}
                disabled={isProcessing}
                aria-label={item.label}
                className={`
                  relative rounded-[1.5rem] sm:rounded-[2rem] p-3 sm:p-5 md:p-6
                  w-full h-full min-h-[104px]
                  flex flex-col items-center justify-center ${mode === GameMode.NUMBERS ? 'gap-2 sm:gap-3' : 'gap-1 sm:gap-2'} cursor-pointer
                  focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400
                  ${baseTileClass}
                  ${isShaking ? 'animate-shake-gentle ring-4 ring-amber-400' : ''}
                  ${isCorrectPick ? 'scale-[1.03] sm:scale-105 ring-4 sm:ring-8 ring-emerald-400 z-30' : ''}
                  ${isDimmed ? 'opacity-35 scale-95' : ''}
                  ${isProcessing && !isCorrectPick ? 'cursor-default' : ''}
                `}
              >
                {mode === GameMode.COLORS && (
                  <span
                    className="pointer-events-none absolute top-2 left-4 right-4 h-3.5 sm:h-5 rounded-full"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 100%)',
                    }}
                  />
                )}

                {mode === GameMode.COLORS && <ColorToy3D colorId={item.id} />}
                {mode === GameMode.ANIMALS && <AnimalToy3D animalId={item.id} />}
                {mode === GameMode.NUMBERS && <NumberToy3D numId={item.id} />}

                <span
                  className={`font-display font-bold text-base sm:text-xl md:text-2xl tracking-wide leading-none ${
                    mode === GameMode.COLORS
                      ? 'text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.25)]'
                      : 'text-slate-700'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Game;