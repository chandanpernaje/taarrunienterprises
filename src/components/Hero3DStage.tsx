import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export interface HeroThemeConfig {
  id: string;
  title: string;
  accentHex: string;
  accentHoverHex: string;
  caretHex: string;
  tintSoft: string;
  glowPrimary: string;
  glowSecondary: string;
  ringHex: string;
  badgeLabel: string;
  badgeSub: string;
  particleColors: readonly [string, string, string];
}

interface Hero3DStageProps {
  activeIdx: number;
  theme: HeroThemeConfig;
  pointerOffset: { x: number; y: number };
}

interface GrowthStageSpec {
  step: string;
  label: string;
  caption: string;
}

const GROWTH_STAGES: readonly GrowthStageSpec[] = [
  { step: '01', label: 'Seed', caption: 'Starting stage · Strong foundation' },
  { step: '02', label: 'Sprout', caption: 'First roots & digital presence' },
  { step: '03', label: 'Tiny Plant', caption: 'Early traction & visibility' },
  { step: '04', label: 'Healthy Plant', caption: 'Expanding marketing & IT reach' },
  { step: '05', label: 'Mature Tree', caption: 'Enterprise level & lasting scale' },
];

const STAGE_DURATION_MS = 2400;

const MOTES = [
  { cx: 56, cy: 122, r: 2.2, delay: 0 },
  { cx: 164, cy: 112, r: 2.5, delay: 0.9 },
  { cx: 82, cy: 74, r: 1.9, delay: 1.6 },
  { cx: 148, cy: 66, r: 2.1, delay: 2.2 },
  { cx: 112, cy: 42, r: 2.3, delay: 0.5 },
] as const;

/**
 * Multi-layer 3D hexagonal glass chamber framing an organic 5-stage seed-to-tree
 * growth animation across separated Z-depth planes, keeping Taarruni's exact
 * light corporate palette.
 */
export default function Hero3DStage({
  activeIdx,
  theme,
  pointerOffset,
}: Hero3DStageProps) {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [stageIdx, setStageIdx] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setPrefersReduced(mq.matches);
      if (mq.matches) {
        setStageIdx(4);
      }
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % GROWTH_STAGES.length);
    }, STAGE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const currentStage = GROWTH_STAGES[stageIdx];
  const isPointerActive = pointerOffset.x !== 0 || pointerOffset.y !== 0;
  const tiltX = prefersReduced ? 0 : -pointerOffset.y * 10;
  const tiltY = prefersReduced ? 0 : pointerOffset.x * 13;

  // Stage progression flags (cumulative for continuous organic growth)
  const hasSeed = stageIdx >= 0;
  const isSprouting = stageIdx >= 1;
  const isTinyPlant = stageIdx >= 2;
  const isHealthyPlant = stageIdx >= 3;
  const isMatureTree = stageIdx >= 4;

  const stemStrokeWidth = isMatureTree ? 11 : isHealthyPlant ? 5.8 : isTinyPlant ? 3.8 : 2.6;
  const stemStrokeColor = isMatureTree ? '#5B493A' : isHealthyPlant ? '#3A6B4C' : '#4E9A68';

  return (
    <div
      className="relative w-full h-[340px] sm:h-[375px] lg:h-[430px] flex flex-col items-center justify-center select-none"
      style={{ perspective: '1150px' }}
    >
      {/* Ambient 3D Stage Aura Matching Active Corporate Palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] rounded-full blur-3xl opacity-65 transition-colors duration-700"
          style={{ backgroundColor: theme.glowPrimary }}
        />
      </div>

      {/* 3D Interactive & Gentle Idle-Sway Scene Root */}
      <motion.div
        animate={
          prefersReduced
            ? { rotateX: 0, rotateY: 0 }
            : isPointerActive
              ? { rotateX: tiltX, rotateY: tiltY }
              : { rotateX: [2.5, -2.5, 2.5], rotateY: [-6.5, 6.5, -6.5] }
        }
        transition={
          isPointerActive || prefersReduced
            ? { type: 'spring', stiffness: 120, damping: 18, mass: 0.6 }
            : {
                rotateX: { duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
                rotateY: { duration: 9.5, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        className="relative w-[295px] h-[295px] sm:w-[338px] sm:h-[338px] lg:w-[376px] lg:h-[376px] flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Outer Tilted 3D Orbital Ring */}
        <div
          aria-hidden="true"
          className="absolute inset-1 rounded-full transition-colors duration-700 pointer-events-none"
          style={{
            border: `1.5px solid ${theme.ringHex}`,
            transform: 'rotateX(72deg) rotateY(-16deg) translateZ(-26px)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="hero-3d-orbit-cw absolute inset-0 rounded-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span
              className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full shadow-sm transition-colors duration-700"
              style={{ backgroundColor: theme.accentHex }}
            />
          </div>
        </div>

        {/* Crossed Dashed 3D Orbital Ring */}
        <div
          aria-hidden="true"
          className="absolute inset-7 rounded-full transition-colors duration-700 pointer-events-none"
          style={{
            border: `1.5px dashed ${theme.ringHex}`,
            transform: 'rotateX(-58deg) rotateY(22deg) translateZ(-4px)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="hero-3d-orbit-ccw absolute inset-0 rounded-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span
              className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full transition-colors duration-700"
              style={{ backgroundColor: theme.caretHex }}
            />
          </div>
        </div>

        {/* Extruded 3D Hexagonal Glass Chamber */}
        <div
          className="relative w-[244px] h-[266px] sm:w-[272px] sm:h-[296px] flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Z = -24px: Back Hex Plate with Matching Horizon Sky & Botanical Hills */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 284"
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ transform: 'translateZ(-24px)' }}
          >
            <defs>
              <linearGradient id={`hex-sky-${activeIdx}`} x1="0" y1="0" x2="0.8" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.96)" />
                <stop offset="55%" stopColor={theme.tintSoft} />
                <stop offset="100%" stopColor="rgba(255,255,255,0.88)" />
              </linearGradient>
              <radialGradient id={`hex-sun-${activeIdx}`} cx="50%" cy="32%" r="48%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                <stop offset="50%" stopColor={theme.glowPrimary} />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </radialGradient>
              <clipPath id={`hex-clip-${activeIdx}`}>
                <polygon points="130,10 240,73 240,211 130,274 20,211 20,73" />
              </clipPath>
            </defs>

            {/* Back glass surface */}
            <polygon
              points="130,10 240,73 240,211 130,274 20,211 20,73"
              fill={`url(#hex-sky-${activeIdx})`}
              stroke={theme.ringHex}
              strokeWidth="1.25"
              strokeOpacity="0.6"
              strokeLinejoin="round"
            />

            {/* Matching soft landscape horizon & radiant sun halo inside hexagon */}
            <g clipPath={`url(#hex-clip-${activeIdx})`}>
              <circle cx="130" cy="96" r="88" fill={`url(#hex-sun-${activeIdx})`} />
              {/* Distant organic terrain ridge */}
              <path
                d="M16 206 Q75 182 132 195 T244 190 L244 278 L16 278 Z"
                fill={theme.accentHex}
                fillOpacity="0.09"
              />
              {/* Foreground soft hill contour */}
              <path
                d="M16 222 Q90 202 155 216 T244 212 L244 278 L16 278 Z"
                fill={theme.accentHex}
                fillOpacity="0.14"
              />
              {/* Subtle radial perspective guides */}
              <circle
                cx="130"
                cy="142"
                r="76"
                fill="none"
                stroke={theme.ringHex}
                strokeOpacity="0.22"
                strokeDasharray="3 5"
              />
            </g>
          </svg>

          {/* Z = 0px: Mid Structural Hex Frame */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 284"
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ transform: 'translateZ(0px)' }}
          >
            <polygon
              points="130,15 236,76 236,208 130,269 24,208 24,76"
              fill="none"
              stroke={theme.ringHex}
              strokeOpacity="0.4"
              strokeWidth="1"
              strokeDasharray="4 4"
              strokeLinejoin="round"
            />
          </svg>

          {/* Z = +26px: Front Crisp Glass Rim */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 284"
            className="absolute inset-0 w-full h-full drop-shadow-sm pointer-events-none"
            style={{ transform: 'translateZ(26px)' }}
          >
            <polygon
              points="130,6 244,71 244,213 130,278 16,213 16,71"
              fill="rgba(255,255,255,0.06)"
              stroke={theme.ringHex}
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            {/* Top specular rim bevel */}
            <polyline
              points="20,73 130,10 240,73"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Multi-Depth 3D Seed-to-Tree Botanical Stage */}
          <div
            className="relative z-10 w-[200px] sm:w-[218px] flex flex-col items-center justify-center pt-1"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              className="relative w-full h-[162px] sm:h-[180px]"
              style={{ transformStyle: 'preserve-3d' }}
              role="img"
              aria-label={`Business growth stage ${currentStage.step}: ${currentStage.label} — ${currentStage.caption}`}
            >
              {/* LAYER A (Z = +10px): 3D Soil Pedestal, Roots & Floating Growth Motes */}
              <svg
                viewBox="0 0 220 190"
                className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
                style={{ transform: 'translateZ(10px)' }}
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="soil-3d-top" cx="45%" cy="35%" r="60%">
                    <stop offset="0%" stopColor="#9A8268" stopOpacity="0.52" />
                    <stop offset="65%" stopColor="#6D5A46" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#4A3C2E" stopOpacity="0.25" />
                  </radialGradient>
                </defs>
                {/* Floating light pollen motes */}
                {!prefersReduced &&
                  MOTES.map((mote, i) => (
                    <motion.circle
                      key={i}
                      cx={mote.cx}
                      cy={mote.cy}
                      r={mote.r}
                      fill={i % 2 === 0 ? theme.accentHex : '#E07C6C'}
                      animate={{
                        y: [-4, -18, -4],
                        opacity: [0.18, 0.58, 0.18],
                        scale: [0.85, 1.15, 0.85],
                      }}
                      transition={{
                        duration: 3.8 + i * 0.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: mote.delay,
                      }}
                    />
                  ))}

                {/* 3D Volumetric Soil Disc Pedestal */}
                <ellipse
                  cx="110"
                  cy="163"
                  rx="64"
                  ry="12"
                  fill={theme.accentHex}
                  fillOpacity="0.1"
                />
                <ellipse
                  cx="110"
                  cy="159"
                  rx="50"
                  ry="9.5"
                  fill="url(#soil-3d-top)"
                  stroke="#6E5D4B"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
                <path
                  d="M64 157 Q110 148 156 157"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />

                {/* Underground Root Network */}
                <motion.path
                  d="M110 157 Q106 167 93 172 M110 157 Q115 168 127 172 M110 158 Q109 169 107 175"
                  fill="none"
                  stroke="#7B6753"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  initial={false}
                  animate={{
                    pathLength: isSprouting ? 1 : 0,
                    opacity: isSprouting ? 0.65 : 0,
                  }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                />
              </svg>

              {/* LAYER B (Z = +20px): Deep Rear Canopy Spheres & Back Branches */}
              <svg
                viewBox="0 0 220 190"
                className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
                style={{ transform: 'translateZ(20px)' }}
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="canopy-deep-3d" cx="36%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#3D8A6B" />
                    <stop offset="65%" stopColor="#235A44" />
                    <stop offset="100%" stopColor="#163F2F" />
                  </radialGradient>
                </defs>
                <motion.g
                  initial={false}
                  animate={{
                    scale: isMatureTree ? 1 : 0.15,
                    opacity: isMatureTree ? 1 : 0,
                  }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: '110px 72px' }}
                >
                  <circle cx="72" cy="76" r="24" fill="url(#canopy-deep-3d)" />
                  <circle cx="148" cy="74" r="24" fill="url(#canopy-deep-3d)" />
                  <circle cx="110" cy="40" r="26" fill="url(#canopy-deep-3d)" />
                </motion.g>
              </svg>

              {/* LAYER C (Z = +32px): 3D Seed, Trunk, Branches & Mid Foliage */}
              <svg
                viewBox="0 0 220 190"
                className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
                style={{ transform: 'translateZ(32px)' }}
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="seed-3d" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#E6C999" />
                    <stop offset="55%" stopColor="#9E7B4E" />
                    <stop offset="100%" stopColor="#5E4629" />
                  </radialGradient>
                  <linearGradient id="trunk-3d" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7C644E" />
                    <stop offset="50%" stopColor="#5B493A" />
                    <stop offset="100%" stopColor="#3F3126" />
                  </linearGradient>
                  <radialGradient id="canopy-mid-3d" cx="34%" cy="28%" r="72%">
                    <stop offset="0%" stopColor="#72C49A" />
                    <stop offset="60%" stopColor="#378163" />
                    <stop offset="100%" stopColor="#225842" />
                  </radialGradient>
                  <radialGradient id="canopy-front-3d-c" cx="32%" cy="26%" r="72%">
                    <stop offset="0%" stopColor="#9EE0BE" />
                    <stop offset="55%" stopColor="#4DA07B" />
                    <stop offset="100%" stopColor="#2E6F56" />
                  </radialGradient>
                </defs>
                {/* Stage 1-2: Gleaming 3D Seed */}
                <motion.g
                  initial={false}
                  animate={{
                    scale: !hasSeed ? 0 : isHealthyPlant ? 0.35 : 1,
                    opacity: isHealthyPlant ? 0 : 1,
                    y: isSprouting ? 1 : 0,
                  }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  style={{ transformOrigin: '110px 154px' }}
                >
                  <ellipse
                    cx="110"
                    cy="154"
                    rx="9.5"
                    ry="6.5"
                    fill="url(#seed-3d)"
                    stroke="#5E4629"
                    strokeWidth="1.1"
                  />
                  <path
                    d="M104 152 Q110 149 116 152"
                    fill="none"
                    stroke="#FFF4DF"
                    strokeOpacity="0.7"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                </motion.g>

                {/* Main 3D Growing Stem -> Trunk */}
                <motion.path
                  d="M110 156 C109 134, 113 114, 110 88 C108 72, 110 60, 110 50"
                  fill="none"
                  stroke={isMatureTree ? 'url(#trunk-3d)' : stemStrokeColor}
                  strokeLinecap="round"
                  initial={false}
                  animate={{
                    pathLength: isMatureTree
                      ? 1
                      : isHealthyPlant
                        ? 0.84
                        : isTinyPlant
                          ? 0.48
                          : isSprouting
                            ? 0.22
                            : 0,
                    strokeWidth: stemStrokeWidth,
                    opacity: isSprouting ? 1 : 0,
                  }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Sunlit Left Highlight Edge on Mature Trunk */}
                <motion.path
                  d="M107.5 154 C106.5 134, 110 114, 107.5 88"
                  fill="none"
                  stroke="#9C826B"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ opacity: isMatureTree ? 0.75 : 0 }}
                  transition={{ duration: 0.5 }}
                />

                {/* Stage 2: Tiny Sprout Tip */}
                <motion.g
                  initial={false}
                  animate={{
                    scale: isSprouting && !isHealthyPlant ? 1 : 0,
                    opacity: isSprouting && !isHealthyPlant ? 1 : 0,
                  }}
                  transition={{ duration: 0.5 }}
                  style={{ transformOrigin: '110px 136px' }}
                >
                  <path
                    d="M110 136 C106 126, 97 123, 93 128 C98 134, 105 137, 110 136 Z"
                    fill="url(#canopy-mid-3d)"
                  />
                </motion.g>

                {/* Stage 3: Tiny Green Plant Leaves */}
                <motion.g
                  initial={false}
                  animate={{
                    scale: isTinyPlant && !isMatureTree ? 1 : isMatureTree ? 0.5 : 0,
                    opacity: isTinyPlant && !isMatureTree ? 1 : 0,
                  }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: '110px 115px' }}
                >
                  <path
                    d="M110 116 C95 105, 81 107, 77 117 C86 124, 100 122, 110 116 Z"
                    fill="url(#canopy-mid-3d)"
                  />
                  <path
                    d="M110 113 C125 102, 139 104, 143 114 C134 121, 120 119, 110 113 Z"
                    fill="url(#canopy-front-3d-c)"
                  />
                  <path
                    d="M108 115 Q94 112 83 116 M112 112 Q126 109 137 113"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.4"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                  />
                </motion.g>

                {/* Stage 4: Bigger Healthy Plant Branches & Leaves */}
                <motion.g
                  initial={false}
                  animate={{
                    scale: isHealthyPlant ? 1 : 0,
                    opacity: isHealthyPlant ? 1 : 0,
                  }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: '110px 104px' }}
                >
                  <path
                    d="M110 105 Q92 94 79 84 M110 98 Q128 87 141 78"
                    fill="none"
                    stroke={isMatureTree ? '#5B493A' : '#3A6B4C'}
                    strokeWidth={isMatureTree ? 4.5 : 2.8}
                    strokeLinecap="round"
                  />
                  <motion.g
                    animate={{ opacity: isMatureTree ? 0.2 : 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <path
                      d="M80 84 C65 76, 55 83, 57 92 C67 96, 76 92, 80 84 Z"
                      fill="url(#canopy-mid-3d)"
                    />
                    <path
                      d="M140 78 C155 70, 165 77, 163 86 C153 90, 144 86, 140 78 Z"
                      fill="url(#canopy-front-3d-c)"
                    />
                    <path
                      d="M110 82 C95 67, 97 50, 110 44 C123 50, 125 67, 110 82 Z"
                      fill="url(#canopy-mid-3d)"
                    />
                  </motion.g>
                </motion.g>

                {/* Stage 5: Mature Tree Limbs & Root Flare */}
                <motion.g
                  initial={false}
                  animate={{
                    scale: isMatureTree ? 1 : 0.2,
                    opacity: isMatureTree ? 1 : 0,
                  }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: '110px 76px' }}
                >
                  <path
                    d="M110 86 Q95 72 86 60 M110 82 Q126 68 136 58"
                    fill="none"
                    stroke="#5B493A"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M101 158 Q110 151 119 158"
                    fill="none"
                    stroke="#5B493A"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <circle cx="88" cy="64" r="24" fill="url(#canopy-mid-3d)" />
                  <circle cx="132" cy="62" r="24" fill="url(#canopy-mid-3d)" />
                  <circle cx="110" cy="48" r="28" fill="url(#canopy-mid-3d)" />
                </motion.g>
              </svg>

              {/* LAYER D (Z = +46px): Sunlit Foreground Canopy Spheres & Coral Blossoms */}
              <svg
                viewBox="0 0 220 190"
                className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
                style={{ transform: 'translateZ(46px)' }}
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="canopy-front-3d" cx="32%" cy="26%" r="72%">
                    <stop offset="0%" stopColor="#9EE0BE" />
                    <stop offset="55%" stopColor="#4DA07B" />
                    <stop offset="100%" stopColor="#2E6F56" />
                  </radialGradient>
                </defs>
                <motion.g
                  initial={false}
                  animate={{
                    scale: isMatureTree ? 1 : 0.15,
                    opacity: isMatureTree ? 1 : 0,
                    y: !prefersReduced && isMatureTree ? [0, -2.5, 0] : 0,
                  }}
                  transition={{
                    scale: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
                    opacity: { duration: 0.7 },
                    y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  style={{ transformOrigin: '110px 66px' }}
                >
                  <circle cx="100" cy="66" r="22" fill="url(#canopy-front-3d)" />
                  <circle cx="124" cy="69" r="19" fill="url(#canopy-front-3d)" />
                  <circle cx="112" cy="52" r="20" fill="url(#canopy-front-3d)" fillOpacity="0.94" />
                  {/* Subtle coral blossom accents */}
                  <circle cx="94" cy="57" r="2.8" fill="#C84B3B" fillOpacity="0.88" />
                  <circle cx="132" cy="68" r="2.5" fill="#C84B3B" fillOpacity="0.88" />
                  <circle cx="115" cy="39" r="2.3" fill="#E37C6D" fillOpacity="0.92" />
                </motion.g>
              </svg>
            </div>

            {/* Z = +58px: Floating Stage Capsule inside Shell */}
            <div
              className="mt-1 text-center px-3"
              style={{ transform: 'translateZ(58px)' }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.step}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.28 }}
                  className="inline-flex flex-col items-center rounded-xl bg-white/85 backdrop-blur-sm border border-[#1F2421]/10 px-3.5 py-1.5 shadow-2xs"
                >
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: theme.accentHex }}
                  >
                    Stage {currentStage.step} · {currentStage.label}
                  </span>
                  <span className="text-[11px] font-medium text-[#4A504D] mt-0.5 whitespace-nowrap">
                    {currentStage.caption}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Z = +66px: Floating Specialty Context Pill — Top Left */}
        <div
          className="hidden sm:block absolute top-3 left-0 sm:-left-2"
          style={{ transform: 'translateZ(66px)', transformStyle: 'preserve-3d' }}
        >
          <div className="hero-3d-float-a">
            <AnimatePresence mode="wait">
              <motion.div
                key={`badge-${theme.id}`}
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl bg-white/95 backdrop-blur-md border px-3.5 py-2.5 shadow-sm max-w-[195px]"
                style={{ borderColor: theme.ringHex }}
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: theme.accentHex }}
                  />
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: theme.accentHex }}
                  >
                    0{activeIdx + 1} · {theme.title}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-[#1F2421] leading-snug">
                  {theme.badgeSub}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Interactive 5-Stage Progress Selector */}
      <div className="mt-2 flex flex-col items-center gap-2">
        <div className="flex items-center gap-1.5" role="group" aria-label="Business growth stages">
          {GROWTH_STAGES.map((stage, idx) => {
            const isCurrent = idx === stageIdx;
            const isPast = idx < stageIdx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setStageIdx(idx)}
                aria-label={`Stage ${stage.step}: ${stage.label}`}
                title={`${stage.step}. ${stage.label}`}
                className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  width: isCurrent ? '28px' : '8px',
                  backgroundColor: isCurrent
                    ? theme.accentHex
                    : isPast
                      ? theme.ringHex
                      : 'rgba(31, 36, 33, 0.16)',
                }}
              />
            );
          })}
        </div>
        <p className="text-[11px] font-medium text-[#5A605D] text-center">
          We help businesses grow from the starting stage to enterprise level.
        </p>
      </div>
    </div>
  );
}
