import React, { useState } from 'react';
import modeColorsImg from '../src/assets/images/mode_colors_3d.png';
import modeAnimalsImg from '../src/assets/images/mode_animals_3d.png';
import modeNumbersImg from '../src/assets/images/mode_numbers_3d.png';
import mascotHappyImg from '../src/assets/images/mascot_happy_3d.png';
import celebrationClapImg from '../src/assets/images/celebration_clap_3d.png';
import trophyStarsImg from '../src/assets/images/trophy_stars_3d.png';

export const ASSETS_3D = {
  modeColors: modeColorsImg,
  modeAnimals: modeAnimalsImg,
  modeNumbers: modeNumbersImg,
  mascotHappy: mascotHappyImg,
  celebrationClap: celebrationClapImg,
  trophyStars: trophyStarsImg,
} as const;

interface Asset3DProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const Asset3D: React.FC<Asset3DProps> = ({
  src,
  alt,
  className = 'w-28 h-28',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center rounded-3xl bg-amber-100/80 text-amber-700 font-display font-bold ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-xl px-2 text-center">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-contain select-none pointer-events-none drop-shadow-[0_10px_14px_rgba(30,41,59,0.14)] ${className}`}
      draggable={false}
    />
  );
};

/* Glossy 3D Golden Star echoing the 5-star cream plaque in the reference image */
export const Star3D: React.FC<{
  filled?: boolean;
  size?: number;
  className?: string;
}> = ({ filled = true, size = 34, className = '' }) => {
  const id = React.useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`starFill-${id}`} x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#FFF078" />
          <stop offset="48%" stopColor="#FFC815" />
          <stop offset="100%" stopColor="#F58F00" />
        </linearGradient>
        <linearGradient id={`starEmpty-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E6DED2" />
          <stop offset="100%" stopColor="#D4C9BA" />
        </linearGradient>
        <filter id={`starShadow-${id}`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="2.5"
            floodColor={filled ? '#D97706' : '#948674'}
            floodOpacity={filled ? '0.42' : '0.22'}
          />
        </filter>
      </defs>
      <path
        d="M32 6.5C33.6 6.5 35.1 7.4 35.8 8.9L41.6 20.6L54.5 22.5C57.6 23 58.9 26.8 56.6 29L47.3 38.1L49.5 51C50 54.1 46.8 56.4 44 55L32 48.7L20 55C17.2 56.4 14 54.1 14.5 51L16.7 38.1L7.4 29C5.1 26.8 6.4 23 9.5 22.5L22.4 20.6L28.2 8.9C28.9 7.4 30.4 6.5 32 6.5Z"
        fill={filled ? `url(#starFill-${id})` : `url(#starEmpty-${id})`}
        filter={`url(#starShadow-${id})`}
      />
      {filled && (
        <path
          d="M31.8 11.5C30.8 11.5 29.8 12.1 29.4 13L25.5 21C25 22 24 22.7 22.9 22.9L15 24C14 24.2 13.7 25.3 14.4 26L18.4 29.9C21.5 27.6 26.8 25.8 33.4 25.5C37.8 25.3 41.8 25.8 45.2 26.8L46.4 25.6C47 25 46.7 23.9 45.8 23.8L38.3 22.7C37.2 22.5 36.2 21.8 35.7 20.8L32.8 13C32.5 12.1 32.2 11.5 31.8 11.5Z"
          fill="#FFFFFF"
          fillOpacity="0.48"
        />
      )}
    </svg>
  );
};

/* Glossy 3D Coral Heart echoing the floating heart bubbles in the reference image */
export const Heart3D: React.FC<{ size?: number; className?: string }> = ({
  size = 28,
  className = '',
}) => {
  const id = React.useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`heartGrad-${id}`} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FF7A73" />
          <stop offset="45%" stopColor="#F4302A" />
          <stop offset="100%" stopColor="#B91C1C" />
        </radialGradient>
        <filter id={`heartShadow-${id}`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#B91C1C" floodOpacity="0.35" />
        </filter>
      </defs>
      <path
        d="M32 55.5C30.4 55.5 28.9 54.9 27.7 53.9C15.1 43.2 7 35.4 7 24.4C7 15.6 13.8 9 22.2 9C26.9 9 30.2 11.2 32 14C33.8 11.2 37.1 9 41.8 9C50.2 9 57 15.6 57 24.4C57 35.4 48.9 43.2 36.3 53.9C35.1 54.9 33.6 55.5 32 55.5Z"
        fill={`url(#heartGrad-${id})`}
        filter={`url(#heartShadow-${id})`}
      />
      <ellipse
        cx="21"
        cy="20"
        rx="6.5"
        ry="4"
        transform="rotate(-28 21 20)"
        fill="#FFFFFF"
        fillOpacity="0.48"
      />
    </svg>
  );
};

/* Bespoke 3D Cute Glossy Color Clay Characters (with non-color shape icons for accessibility) */
export const ColorToy3D: React.FC<{ colorId: string }> = ({ colorId }) => {
  const id = React.useId();

  const palette: Record<
    string,
    { light: string; mid: string; dark: string; cheek: string; symbol: React.ReactNode }
  > = {
    red: {
      light: '#FF9E99',
      mid: '#FF3F38',
      dark: '#B91C1C',
      cheek: '#FFCBD0',
      symbol: (
        <path
          d="M60 95 C52 88 47 83 47 77 C47 73 50 70 54 70 C57 70 59 71.5 60 73.5 C61 71.5 63 70 66 70 C70 70 73 73 73 77 C73 83 68 88 60 95Z"
          fill="#FFFFFF"
          fillOpacity="0.32"
        />
      ),
    },
    blue: {
      light: '#A5E5FF',
      mid: '#1CB0F6',
      dark: '#0369A1',
      cheek: '#BAE6FD',
      symbol: (
        <path
          d="M60 69 C60 69 70 81 70 87 C70 92.5 65.5 96 60 96 C54.5 96 50 92.5 50 87 C50 81 60 69 60 69Z"
          fill="#FFFFFF"
          fillOpacity="0.34"
        />
      ),
    },
    green: {
      light: '#9BF6CB',
      mid: '#16C77E',
      dark: '#047857',
      cheek: '#D1FAE5',
      symbol: (
        <path
          d="M49 88 C50 76 60 70 71 71 C70 82 62 92 49 88Z"
          fill="#FFFFFF"
          fillOpacity="0.34"
        />
      ),
    },
    yellow: {
      light: '#FFF5A6',
      mid: '#FFD016',
      dark: '#D97706',
      cheek: '#FF9B6A',
      symbol: (
        <circle cx="60" cy="83" r="10" fill="#FFFFFF" fillOpacity="0.36" />
      ),
    },
    purple: {
      light: '#DFB8FF',
      mid: '#9B4DFF',
      dark: '#6B21A8',
      cheek: '#F3E8FF',
      symbol: (
        <polygon
          points="60,70 64,79 74,80 66,86 68,95 60,90 52,95 54,86 46,80 56,79"
          fill="#FFFFFF"
          fillOpacity="0.34"
        />
      ),
    },
    orange: {
      light: '#FFD18C',
      mid: '#FF8A1F',
      dark: '#C2410C',
      cheek: '#FFEDD5',
      symbol: (
        <polygon
          points="60,71 72,83 60,95 48,83"
          fill="#FFFFFF"
          fillOpacity="0.34"
        />
      ),
    },
  };

  const c = palette[colorId] || palette.red;

  return (
    <svg
      viewBox="0 0 120 120"
      className="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 drop-shadow-md animate-float-toy"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`blob-${id}`} cx="34%" cy="26%" r="72%">
          <stop offset="0%" stopColor={c.light} />
          <stop offset="50%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.dark} />
        </radialGradient>
      </defs>
      {/* Plump 3D glossy paint drop / sphere mascot */}
      <ellipse cx="60" cy="107" rx="30" ry="6" fill="#000000" fillOpacity="0.16" />
      <path
        d="M60 12 C76 26 102 48 102 72 C102 95 83 106 60 106 C37 106 18 95 18 72 C18 48 44 26 60 12Z"
        fill={`url(#blob-${id})`}
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="2.5"
      />
      {/* Top specular gloss */}
      <ellipse
        cx="45"
        cy="42"
        rx="13"
        ry="7"
        transform="rotate(-32 45 42)"
        fill="#FFFFFF"
        fillOpacity="0.55"
      />
      <circle cx="35" cy="54" r="3.5" fill="#FFFFFF" fillOpacity="0.5" />
      {/* Cute tactile face */}
      <circle cx="45" cy="64" r="6" fill="#231F20" />
      <circle cx="75" cy="64" r="6" fill="#231F20" />
      <circle cx="43.5" cy="62" r="2.2" fill="#FFFFFF" />
      <circle cx="73.5" cy="62" r="2.2" fill="#FFFFFF" />
      {/* Rosy cheeks */}
      <ellipse cx="36" cy="72" rx="5.5" ry="3.2" fill={c.cheek} fillOpacity="0.6" />
      <ellipse cx="84" cy="72" rx="5.5" ry="3.2" fill={c.cheek} fillOpacity="0.6" />
      {/* Joyful smile */}
      <path
        d="M50 71 Q60 80 70 71"
        fill="none"
        stroke="#231F20"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      {c.symbol}
    </svg>
  );
};

/* Bespoke 3D Clay-Shaded Animated Animal Toy Characters (all 8 animals) */
export const AnimalToy3D: React.FC<{ animalId: string }> = ({ animalId }) => {
  const id = React.useId();

  switch (animalId) {
    case 'dog':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 animate-tilt-bob" aria-hidden="true">
          <defs>
            <radialGradient id={`dogHead-${id}`} cx="38%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFE19C" />
              <stop offset="60%" stopColor="#F5B041" />
              <stop offset="100%" stopColor="#CA7B1A" />
            </radialGradient>
            <linearGradient id={`dogEar-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D68928" />
              <stop offset="100%" stopColor="#9C5710" />
            </linearGradient>
          </defs>
          <ellipse cx="60" cy="108" rx="34" ry="6" fill="#1E293B" fillOpacity="0.12" />
          {/* Floppy 3D Ears */}
          <ellipse cx="22" cy="60" rx="14" ry="26" transform="rotate(14 22 60)" fill={`url(#dogEar-${id})`} />
          <ellipse cx="98" cy="60" rx="14" ry="26" transform="rotate(-14 98 60)" fill={`url(#dogEar-${id})`} />
          {/* Plump Head */}
          <circle cx="60" cy="62" r="38" fill={`url(#dogHead-${id})`} />
          <ellipse cx="47" cy="36" rx="15" ry="7" transform="rotate(-15 47 36)" fill="#FFFFFF" fillOpacity="0.45" />
          {/* Cream Muzzle */}
          <ellipse cx="60" cy="75" rx="22" ry="16" fill="#FFF7E4" />
          {/* Eyes */}
          <circle cx="45" cy="56" r="6.5" fill="#2A1D15" />
          <circle cx="75" cy="56" r="6.5" fill="#2A1D15" />
          <circle cx="43" cy="54" r="2.4" fill="#FFFFFF" />
          <circle cx="73" cy="54" r="2.4" fill="#FFFFFF" />
          {/* Cheeks */}
          <ellipse cx="33" cy="68" rx="6" ry="3.5" fill="#FF7D7D" fillOpacity="0.55" />
          <ellipse cx="87" cy="68" rx="6" ry="3.5" fill="#FF7D7D" fillOpacity="0.55" />
          {/* Glossy Nose & Smile */}
          <ellipse cx="60" cy="69" rx="8" ry="5.5" fill="#4A2C1D" />
          <ellipse cx="57.5" cy="67.5" rx="2.5" ry="1.3" fill="#FFFFFF" fillOpacity="0.5" />
          <path d="M51 78 Q60 85 69 78" fill="none" stroke="#4A2C1D" strokeWidth="3.5" strokeLinecap="round" />
          {/* Happy Tongue */}
          <path d="M56 81 Q60 91 64 81Z" fill="#FF6B81" />
        </svg>
      );

    case 'cat':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 animate-tilt-bob" aria-hidden="true">
          <defs>
            <radialGradient id={`catHead-${id}`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFD29D" />
              <stop offset="58%" stopColor="#FF9642" />
              <stop offset="100%" stopColor="#D96215" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="108" rx="34" ry="6" fill="#1E293B" fillOpacity="0.12" />
          {/* Pointy 3D Ears */}
          <path d="M26 56 L24 20 Q24 14 30 17 L52 34 Z" fill="#F07D24" />
          <path d="M94 56 L96 20 Q96 14 90 17 L68 34 Z" fill="#F07D24" />
          <path d="M30 48 L29 25 L45 36 Z" fill="#FFACC0" />
          <path d="M90 48 L91 25 L75 36 Z" fill="#FFACC0" />
          {/* Head */}
          <ellipse cx="60" cy="66" rx="39" ry="34" fill={`url(#catHead-${id})`} />
          {/* Forehead Stripes */}
          <path d="M52 34 Q60 44 68 34" fill="none" stroke="#C85510" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M60 32 L60 43" stroke="#C85510" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="44" cy="44" rx="12" ry="5" transform="rotate(-18 44 44)" fill="#FFFFFF" fillOpacity="0.4" />
          {/* Eyes */}
          <circle cx="44" cy="62" r="6.5" fill="#2A1D15" />
          <circle cx="76" cy="62" r="6.5" fill="#2A1D15" />
          <circle cx="42" cy="60" r="2.4" fill="#FFFFFF" />
          <circle cx="74" cy="60" r="2.4" fill="#FFFFFF" />
          {/* Whiskers */}
          <path d="M18 66 L32 68 M18 75 L32 74 M102 66 L88 68 M102 75 L88 74" stroke="#FFF7ED" strokeWidth="3.2" strokeLinecap="round" />
          {/* Nose & Cute Cat Mouth */}
          <polygon points="55,69 65,69 60,75" fill="#FF6B8B" />
          <path d="M51 78 Q55.5 83 60 77 Q64.5 83 69 78" fill="none" stroke="#5A2D12" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'mouse':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 animate-float-toy" aria-hidden="true">
          <defs>
            <radialGradient id={`mouseHead-${id}`} cx="38%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="60%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#64748B" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="108" rx="30" ry="6" fill="#1E293B" fillOpacity="0.12" />
          {/* Big Round 3D Ears */}
          <circle cx="28" cy="36" r="22" fill={`url(#mouseHead-${id})`} />
          <circle cx="92" cy="36" r="22" fill={`url(#mouseHead-${id})`} />
          <circle cx="28" cy="36" r="13" fill="#FDA4AF" />
          <circle cx="92" cy="36" r="13" fill="#FDA4AF" />
          {/* Head */}
          <ellipse cx="60" cy="69" rx="35" ry="31" fill={`url(#mouseHead-${id})`} />
          <ellipse cx="48" cy="48" rx="13" ry="6" transform="rotate(-15 48 48)" fill="#FFFFFF" fillOpacity="0.5" />
          {/* Eyes */}
          <circle cx="46" cy="64" r="6" fill="#1E293B" />
          <circle cx="74" cy="64" r="6" fill="#1E293B" />
          <circle cx="44" cy="62" r="2.2" fill="#FFFFFF" />
          <circle cx="72" cy="62" r="2.2" fill="#FFFFFF" />
          {/* Rosy Cheeks & Pink Nose */}
          <ellipse cx="36" cy="74" rx="5.5" ry="3.2" fill="#FDA4AF" fillOpacity="0.7" />
          <ellipse cx="84" cy="74" rx="5.5" ry="3.2" fill="#FDA4AF" fillOpacity="0.7" />
          <ellipse cx="60" cy="76" rx="7" ry="5" fill="#F472B6" />
          <path d="M53 84 Q60 89 67 84" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'cow':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 animate-tilt-bob" aria-hidden="true">
          <defs>
            <radialGradient id={`cowHead-${id}`} cx="38%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="72%" stopColor="#F1F5F9" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </radialGradient>
            <radialGradient id={`cowSnout-${id}`} cx="40%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#FFD1DC" />
              <stop offset="100%" stopColor="#F48FB1" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="108" rx="34" ry="6" fill="#1E293B" fillOpacity="0.12" />
          {/* Little Golden Horns */}
          <path d="M35 34 Q28 18 40 20 Q44 26 44 34Z" fill="#FBBF24" />
          <path d="M85 34 Q92 18 80 20 Q76 26 76 34Z" fill="#FBBF24" />
          {/* Ears */}
          <ellipse cx="20" cy="46" rx="13" ry="8" transform="rotate(-18 20 46)" fill="#334155" />
          <ellipse cx="100" cy="46" rx="13" ry="8" transform="rotate(18 100 46)" fill="#E2E8F0" />
          {/* Head */}
          <rect x="24" y="28" width="72" height="68" rx="32" fill={`url(#cowHead-${id})`} />
          {/* Cute Cow Spot */}
          <path d="M27 42 Q44 36 46 52 Q42 64 25 58 Z" fill="#334155" />
          <circle cx="80" cy="42" r="9" fill="#334155" />
          {/* Eyes */}
          <circle cx="45" cy="56" r="6" fill="#1E293B" />
          <circle cx="75" cy="56" r="6" fill="#1E293B" />
          <circle cx="43.5" cy="54" r="2.2" fill="#FFFFFF" />
          <circle cx="73.5" cy="54" r="2.2" fill="#FFFFFF" />
          {/* Big Plump Pink Snout */}
          <rect x="28" y="67" width="64" height="32" rx="16" fill={`url(#cowSnout-${id})`} />
          <ellipse cx="48" cy="79" rx="4.5" ry="6" fill="#9D174D" fillOpacity="0.55" />
          <ellipse cx="72" cy="79" rx="4.5" ry="6" fill="#9D174D" fillOpacity="0.55" />
          <path d="M52 89 Q60 94 68 89" fill="none" stroke="#831843" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'pig':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 animate-float-toy" aria-hidden="true">
          <defs>
            <radialGradient id={`pigHead-${id}`} cx="36%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFD6E4" />
              <stop offset="58%" stopColor="#FF96BA" />
              <stop offset="100%" stopColor="#E15A8E" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="108" rx="34" ry="6" fill="#1E293B" fillOpacity="0.12" />
          {/* Folded Cute Pig Ears */}
          <path d="M24 52 Q18 22 44 30 Z" fill="#F071A1" />
          <path d="M96 52 Q102 22 76 30 Z" fill="#F071A1" />
          {/* Round Plump Head */}
          <circle cx="60" cy="64" r="38" fill={`url(#pigHead-${id})`} />
          <ellipse cx="46" cy="40" rx="14" ry="6" transform="rotate(-18 46 40)" fill="#FFFFFF" fillOpacity="0.5" />
          {/* Eyes */}
          <circle cx="44" cy="55" r="6" fill="#2A1D15" />
          <circle cx="76" cy="55" r="6" fill="#2A1D15" />
          <circle cx="42.5" cy="53" r="2.2" fill="#FFFFFF" />
          <circle cx="74.5" cy="53" r="2.2" fill="#FFFFFF" />
          {/* Glossy 3D Snout */}
          <ellipse cx="60" cy="72" rx="18" ry="13" fill="#FF75A6" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="2" />
          <ellipse cx="53" cy="72" rx="3.5" ry="5" fill="#9D174D" />
          <ellipse cx="67" cy="72" rx="3.5" ry="5" fill="#9D174D" />
          <path d="M51 89 Q60 95 69 89" fill="none" stroke="#831843" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'frog':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 animate-float-toy" aria-hidden="true">
          <defs>
            <radialGradient id={`frogHead-${id}`} cx="36%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#9EF8B2" />
              <stop offset="56%" stopColor="#34D369" />
              <stop offset="100%" stopColor="#0F9148" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="108" rx="35" ry="6" fill="#1E293B" fillOpacity="0.12" />
          {/* Big Pop-Up Frog Eyes */}
          <circle cx="38" cy="36" r="17" fill={`url(#frogHead-${id})`} />
          <circle cx="82" cy="36" r="17" fill={`url(#frogHead-${id})`} />
          <circle cx="38" cy="36" r="11" fill="#FFFFFF" />
          <circle cx="82" cy="36" r="11" fill="#FFFFFF" />
          <circle cx="39" cy="36" r="6" fill="#1E293B" />
          <circle cx="81" cy="36" r="6" fill="#1E293B" />
          <circle cx="37" cy="33.5" r="2.2" fill="#FFFFFF" />
          <circle cx="79" cy="33.5" r="2.2" fill="#FFFFFF" />
          {/* Plump Frog Face */}
          <ellipse cx="60" cy="70" rx="42" ry="31" fill={`url(#frogHead-${id})`} />
          <ellipse cx="60" cy="83" rx="28" ry="15" fill="#DCFCE7" fillOpacity="0.65" />
          {/* Rosy Cheeks & Wide Happy Smile */}
          <ellipse cx="32" cy="72" rx="7" ry="4" fill="#FF8DA1" fillOpacity="0.65" />
          <ellipse cx="88" cy="72" rx="7" ry="4" fill="#FF8DA1" fillOpacity="0.65" />
          <path d="M39 74 Q60 90 81 74" fill="none" stroke="#064E3B" strokeWidth="4.2" strokeLinecap="round" />
        </svg>
      );

    case 'chicken':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 animate-tilt-bob" aria-hidden="true">
          <defs>
            <radialGradient id={`chickBody-${id}`} cx="36%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor="#FFF6E5" />
              <stop offset="100%" stopColor="#E5D5BE" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="108" rx="32" ry="6" fill="#1E293B" fillOpacity="0.12" />
          {/* Red 3D Comb */}
          <circle cx="48" cy="24" r="9" fill="#EF352E" />
          <circle cx="60" cy="20" r="11" fill="#FF4B43" />
          <circle cx="72" cy="25" r="8.5" fill="#DC2626" />
          {/* Plump White Body/Head */}
          <circle cx="60" cy="65" r="37" fill={`url(#chickBody-${id})`} />
          <ellipse cx="45" cy="44" rx="13" ry="6" transform="rotate(-18 45 44)" fill="#FFFFFF" />
          {/* Eyes */}
          <circle cx="45" cy="57" r="6" fill="#1E293B" />
          <circle cx="75" cy="57" r="6" fill="#1E293B" />
          <circle cx="43.5" cy="55" r="2.2" fill="#FFFFFF" />
          <circle cx="73.5" cy="55" r="2.2" fill="#FFFFFF" />
          {/* Cheeks */}
          <ellipse cx="34" cy="68" rx="6" ry="3.5" fill="#FCA5A5" fillOpacity="0.65" />
          <ellipse cx="86" cy="68" rx="6" ry="3.5" fill="#FCA5A5" fillOpacity="0.65" />
          {/* Wattle & Glossy Golden Beak */}
          <ellipse cx="60" cy="83" rx="7" ry="9" fill="#EF352E" />
          <polygon points="49,66 71,66 60,80" fill="#FFB020" stroke="#F59E0B" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'fish':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 animate-float-toy" aria-hidden="true">
          <defs>
            <radialGradient id={`fishBody-${id}`} cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="56%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#0369A1" />
            </radialGradient>
            <linearGradient id={`fishFin-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD426" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <ellipse cx="56" cy="108" rx="32" ry="5.5" fill="#1E293B" fillOpacity="0.12" />
          {/* Tail & Top Fin */}
          <path d="M84 62 L110 38 Q115 62 110 86 Z" fill={`url(#fishFin-${id})`} />
          <path d="M44 34 Q60 14 74 36 Z" fill={`url(#fishFin-${id})`} />
          {/* Plump 3D Fish Body */}
          <ellipse cx="54" cy="62" rx="38" ry="30" fill={`url(#fishBody-${id})`} />
          {/* Bright Tropical Stripe */}
          <path d="M58 33 Q66 62 58 91" fill="none" stroke="#FDE047" strokeWidth="9" strokeLinecap="round" strokeOpacity="0.9" />
          {/* Glossy Highlight */}
          <ellipse cx="42" cy="44" rx="14" ry="6" transform="rotate(-16 42 44)" fill="#FFFFFF" fillOpacity="0.5" />
          {/* Eye */}
          <circle cx="35" cy="56" r="8.5" fill="#FFFFFF" />
          <circle cx="33.5" cy="56" r="5" fill="#1E293B" />
          <circle cx="31.5" cy="54" r="2" fill="#FFFFFF" />
          {/* Smile & Bubbles */}
          <path d="M23 69 Q31 76 39 70" fill="none" stroke="#082F49" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="15" cy="42" r="4" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="20" cy="30" r="2.8" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
      );
  }
};

/* Chunky 3D Extruded Toy Number (0 to 9) with generously spaced Counting Stars underneath */
export const NumberToy3D: React.FC<{ numId: string }> = ({ numId }) => {
  const parsed = parseInt(numId, 10);
  const count = Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(9, parsed));

  const styles: Record<string, { top: string; bottom: string; edge: string; glow: string }> = {
    '0': { top: '#94A3B8', bottom: '#475569', edge: '#334155', glow: 'rgba(71,85,105,0.28)' },
    '1': { top: '#FF6B63', bottom: '#E62A24', edge: '#A61714', glow: 'rgba(239,53,46,0.28)' },
    '2': { top: '#58CCFF', bottom: '#0284C7', edge: '#075985', glow: 'rgba(14,165,233,0.28)' },
    '3': { top: '#FFD54F', bottom: '#F97316', edge: '#B44709', glow: 'rgba(249,115,22,0.28)' },
    '4': { top: '#4AE39F', bottom: '#059669', edge: '#065F46', glow: 'rgba(16,185,129,0.28)' },
    '5': { top: '#C78BFF', bottom: '#7E22CE', edge: '#581C87', glow: 'rgba(147,51,234,0.28)' },
    '6': { top: '#F472B6', bottom: '#DB2777', edge: '#9D174D', glow: 'rgba(219,39,119,0.28)' },
    '7': { top: '#2DD4BF', bottom: '#0D9488', edge: '#115E59', glow: 'rgba(13,148,136,0.28)' },
    '8': { top: '#FDBA74', bottom: '#EA580C', edge: '#9A3412', glow: 'rgba(234,88,12,0.28)' },
    '9': { top: '#818CF8', bottom: '#4F46E5', edge: '#3730A3', glow: 'rgba(79,70,229,0.28)' },
  };

  const s = styles[numId] || styles['1'];
  const topRowCount = count > 5 ? Math.ceil(count / 2) : count;
  const bottomRowCount = count > 5 ? count - topRowCount : 0;

  return (
    <div className="flex flex-col items-center justify-center select-none animate-float-toy w-full">
      <div
        className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl sm:rounded-3xl font-display font-bold text-4xl sm:text-6xl md:text-7xl text-white"
        style={{
          background: `linear-gradient(170deg, ${s.top} 0%, ${s.bottom} 100%)`,
          boxShadow: `inset 0 4px 8px rgba(255,255,255,0.52), inset 0 -4px 7px rgba(0,0,0,0.18), 0 6px 0 ${s.edge}, 0 10px 18px ${s.glow}`,
        }}
      >
        <span className="drop-shadow-[0_2px_2px_rgba(0,0,0,0.22)] leading-none">{numId}</span>
        <span
          className="pointer-events-none absolute top-1.5 left-2.5 right-2.5 h-3 sm:h-4 rounded-full"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0) 100%)',
          }}
        />
      </div>

      {/* Generously spaced counting 3D golden stars area below the number */}
      <div
        className="mt-3.5 sm:mt-5 mb-1 min-h-[44px] sm:min-h-[56px] flex flex-col items-center justify-center gap-1.5 sm:gap-2"
        aria-hidden="true"
      >
        {count === 0 ? (
          <span className="w-8 h-1.5 rounded-full bg-slate-200/90" />
        ) : (
          <>
            <div className="flex items-center justify-center gap-1.5 sm:gap-2">
              {Array.from({ length: topRowCount }).map((_, idx) => (
                <Star3D key={`top-${idx}`} filled size={22} className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              ))}
            </div>
            {bottomRowCount > 0 && (
              <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                {Array.from({ length: bottomRowCount }).map((_, idx) => (
                  <Star3D key={`bot-${idx}`} filled size={22} className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
