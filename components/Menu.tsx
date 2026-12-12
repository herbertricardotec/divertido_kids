import React from 'react';
import { GameMode } from '../types';
import { Volume2, VolumeX, Play } from 'lucide-react';
import { ASSETS_3D, Asset3D, Heart3D, Star3D } from './Visual3D';
import { playPopSound } from '../services/soundEffects';

interface MenuProps {
  onSelectMode: (mode: GameMode) => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

interface ModeCardConfig {
  mode: GameMode;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  buttonClass: string;
  buttonLabel: string;
}

const MODE_CARDS: ModeCardConfig[] = [
  {
    mode: GameMode.COLORS,
    title: 'Cores',
    subtitle: 'Descubra cores vibrantes',
    image: ASSETS_3D.modeColors,
    imageAlt: 'Paleta de tintas 3D colorida com pincel',
    buttonClass: 'btn-3d-coral',
    buttonLabel: 'Jogar Cores',
  },
  {
    mode: GameMode.ANIMALS,
    title: 'Animais',
    subtitle: 'Encontre os bichinhos',
    image: ASSETS_3D.modeAnimals,
    imageAlt: 'Cachorrinho e gatinho 3D sorrindo',
    buttonClass: 'btn-3d-sky',
    buttonLabel: 'Jogar Animais',
  },
  {
    mode: GameMode.NUMBERS,
    title: 'Números',
    subtitle: 'Conte estrelas de 1 a 5',
    image: ASSETS_3D.modeNumbers,
    imageAlt: 'Números 3D coloridos 1, 2 e 3 com estrela dourada',
    buttonClass: 'btn-3d-amber',
    buttonLabel: 'Jogar Números',
  },
];

const Menu: React.FC<MenuProps> = ({ onSelectMode, isMuted, onToggleMute }) => {
  const handlePickMode = (mode: GameMode) => {
    playPopSound();
    onSelectMode(mode);
  };

  const handleMuteClick = () => {
    onToggleMute();
    if (isMuted) {
      playPopSound();
    }
  };

  return (
    <div className="min-h-[100dvh] w-full studio-canvas safe-screen md:px-10 md:py-8 flex flex-col justify-between overflow-x-hidden">
      {/* Compact mobile top bar (<= 56px) */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between gap-3">
        <div className="clay-plaque rounded-2xl px-3 py-1.5 sm:px-4 sm:py-2 flex items-center gap-1 sm:gap-1.5">
          <Star3D filled size={20} className="w-4 h-4 sm:w-6 sm:h-6" />
          <Star3D filled size={20} className="w-4 h-4 sm:w-6 sm:h-6" />
          <Star3D filled size={20} className="w-4 h-4 sm:w-6 sm:h-6" />
          <span className="font-display font-bold text-slate-700 text-sm sm:text-base md:text-lg ml-1 whitespace-nowrap">
            3 a 5 anos
          </span>
        </div>

        <button
          type="button"
          onClick={handleMuteClick}
          aria-label={isMuted ? 'Ativar som' : 'Silenciar som'}
          className="btn-3d btn-3d-cream min-h-[44px] min-w-[44px] rounded-2xl px-3 sm:px-4 py-2 flex items-center justify-center gap-2 font-display font-semibold text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-5 h-5 text-red-500 shrink-0" />
              <span className="hidden sm:inline text-sm md:text-base whitespace-nowrap">Som desligado</span>
            </>
          ) : (
            <>
              <Volume2 className="w-5 h-5 text-sky-500 shrink-0" />
              <span className="hidden sm:inline text-sm md:text-base whitespace-nowrap">Som ligado</span>
            </>
          )}
        </button>
      </header>

      {/* Main focal area: fits cleanly in 1 mobile screen without scrolling */}
      <main className="w-full max-w-5xl mx-auto flex-1 flex flex-col items-center justify-center py-3 sm:py-6 md:py-8">
        {/* Compact Horizontal Hero on Mobile, Expanded on Desktop */}
        <div className="flex flex-row items-center justify-center gap-3.5 sm:gap-6 md:gap-8 mb-5 sm:mb-9 md:mb-12 w-full max-w-2xl">
          <div className="relative animate-float-gentle shrink-0">
            <Asset3D
              src={ASSETS_3D.mascotHappy}
              alt="Mascote sorridente 3D com coração vermelho"
              className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40"
              fallbackLabel="Divertido Kids"
            />
          </div>

          <div className="flex flex-col items-start text-left min-w-0">
            <div className="clay-speech-bubble rounded-2xl sm:rounded-3xl px-3 py-1.5 sm:px-5 sm:py-2.5 mb-2 sm:mb-3 inline-flex items-center gap-1.5 sm:gap-2.5">
              <Heart3D size={18} className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="font-display font-semibold text-slate-700 text-xs sm:text-base md:text-lg whitespace-nowrap">
                Vamos brincar e aprender!
              </span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-6xl md:text-7xl tracking-tight text-slate-800 leading-none">
              Divertido{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-red-400 to-red-600 drop-shadow-[0_3px_0_rgba(185,28,28,0.16)]">
                Kids
              </span>
            </h1>
          </div>
        </div>

        {/* Mobile: Ergonomic horizontal thumb-friendly 3D cards (all 3 above the fold) | Desktop: 3-column showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5 md:gap-8 w-full">
          {MODE_CARDS.map((card) => (
            <button
              key={card.mode}
              type="button"
              onClick={() => handlePickMode(card.mode)}
              className="group clay-card-interactive rounded-[1.75rem] md:rounded-[2.25rem] p-3.5 sm:p-5 md:p-7 flex flex-row md:flex-col items-center text-left md:text-center gap-3.5 sm:gap-5 md:gap-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
            >
              <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-44 md:h-44 flex items-center justify-center shrink-0 md:mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-2">
                <Asset3D
                  src={card.image}
                  alt={card.imageAlt}
                  className="w-full h-full animate-float-toy"
                  fallbackLabel={card.title}
                />
              </div>

              <div className="flex-1 min-w-0 md:w-full">
                <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-slate-800 leading-tight mb-0.5 md:mb-1">
                  {card.title}
                </h2>
                <p className="text-slate-500 font-semibold text-sm sm:text-base md:mb-6 truncate md:whitespace-normal">
                  {card.subtitle}
                </p>
              </div>

              {/* Mobile: compact 48x48+ glossy 3D play trigger | Desktop: full-width CTA */}
              <span
                className={`btn-3d ${card.buttonClass} shrink-0 min-h-[48px] min-w-[48px] md:w-full rounded-2xl p-3 sm:px-5 sm:py-3.5 font-display font-bold text-base sm:text-lg md:text-xl flex items-center justify-center gap-2 whitespace-nowrap`}
              >
                <Play className="w-5 h-5 fill-current shrink-0" />
                <span className="hidden sm:inline">{card.buttonLabel}</span>
              </span>
            </button>
          ))}
        </div>
      </main>

      <footer className="w-full max-w-5xl mx-auto text-center pt-2">
        <p className="text-xs sm:text-sm font-semibold text-slate-500">
          Toque em um cartão para começar com narração de voz
        </p>
      </footer>
    </div>
  );
};

export default Menu;