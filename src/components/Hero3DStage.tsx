import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Globe2, Layers, Sparkles } from 'lucide-react';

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
  metricValue: string;
  metricLabel: string;
  particleColors: readonly [string, string, string];
}

interface Hero3DStageProps {
  activeIdx: number;
  theme: HeroThemeConfig;
  pointerOffset: { x: number; y: number };
}

const PILLAR_ICONS = [Sparkles, Layers, Globe2] as const;

const CUBE_FACES = [
  { key: 'front', transform: 'translateZ(56px)' },
  { key: 'back', transform: 'rotateY(180deg) translateZ(56px)' },
  { key: 'right', transform: 'rotateY(90deg) translateZ(56px)' },
  { key: 'left', transform: 'rotateY(-90deg) translateZ(56px)' },
  { key: 'top', transform: 'rotateX(90deg) translateZ(56px)' },
  { key: 'bottom', transform: 'rotateX(-90deg) translateZ(56px)' },
] as const;

/**
 * Interactive CSS 3D architectural prism, tilted orbital rings, and depth-layered
 * capability badges that react to pointer movement and the active hero specialty.
 */
export default function Hero3DStage({
  activeIdx,
  theme,
  pointerOffset,
}: Hero3DStageProps) {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const ActiveIcon = PILLAR_ICONS[activeIdx % PILLAR_ICONS.length];
  const tiltX = prefersReduced ? 0 : -pointerOffset.y * 10;
  const tiltY = prefersReduced ? 0 : pointerOffset.x * 12;

  return (
    <div
      className="relative w-full h-[270px] sm:h-[310px] lg:h-[380px] flex items-center justify-center select-none"
      style={{ perspective: '1100px' }}
      aria-hidden="true"
    >
      {/* 3D Interactive Scene Root */}
      <motion.div
        animate={{ rotateX: tiltX, rotateY: tiltY }}
        transition={{ type: 'spring', stiffness: 120, damping: 18, mass: 0.6 }}
        className="relative w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] lg:w-[360px] lg:h-[360px] flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Outer Tilted 3D Orbital Ring */}
        <div
          className="absolute inset-4 rounded-full transition-colors duration-700"
          style={{
            border: `1.5px solid ${theme.ringHex}`,
            transform: 'rotateX(70deg) rotateY(-18deg) translateZ(-12px)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="hero-3d-orbit-cw absolute inset-0 rounded-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span
              className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full shadow-sm transition-colors duration-700"
              style={{ backgroundColor: theme.accentHex }}
            />
          </div>
        </div>

        {/* Crossed Dashed 3D Orbital Ring */}
        <div
          className="absolute inset-10 rounded-full transition-colors duration-700"
          style={{
            border: `1.5px dashed ${theme.ringHex}`,
            transform: 'rotateX(-56deg) rotateY(24deg) translateZ(8px)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="hero-3d-orbit-ccw absolute inset-0 rounded-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span
              className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full transition-colors duration-700"
              style={{ backgroundColor: theme.caretHex }}
            />
          </div>
        </div>

        {/* Soft 3D Glow Halo Behind Prism */}
        <div
          className="absolute w-44 h-44 rounded-full blur-2xl transition-colors duration-700 pointer-events-none"
          style={{
            backgroundColor: theme.glowPrimary,
            transform: 'translateZ(-40px)',
          }}
        />

        {/* Rotating 6-Faced 3D Glass Prism */}
        <motion.div
          animate={
            prefersReduced
              ? { rotateX: -18, rotateY: 28 + activeIdx * 90 }
              : {
                  rotateX: [-18, -12, -22, -18],
                  rotateY: [28 + activeIdx * 90, 68 + activeIdx * 90, 28 + activeIdx * 90],
                }
          }
          transition={{
            rotateX: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            rotateY: prefersReduced
              ? { duration: 0.6 }
              : { duration: 10, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative w-[112px] h-[112px]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {CUBE_FACES.map((face) => (
            <div
              key={face.key}
              className="absolute inset-0 rounded-2xl flex items-center justify-center backdrop-blur-md transition-colors duration-700"
              style={{
                transform: face.transform,
                background: `linear-gradient(135deg, rgba(255,255,255,0.82) 0%, ${theme.tintSoft} 100%)`,
                border: `1.5px solid ${theme.ringHex}`,
                boxShadow: `0 12px 30px -12px ${theme.glowPrimary}`,
              }}
            >
              <div className="flex flex-col items-center gap-1">
                <ActiveIcon
                  className="w-6 h-6 transition-colors duration-500"
                  style={{ color: theme.accentHex }}
                />
                <span
                  className="font-mono text-[10px] font-bold tracking-widest transition-colors duration-500"
                  style={{ color: theme.accentHex }}
                >
                  0{activeIdx + 1}
                </span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Foreground Depth Floating Card — Top Left (Z = +64px) */}
        <div
          className="absolute top-2 left-0 sm:top-4 sm:-left-2"
          style={{ transform: 'translateZ(64px)', transformStyle: 'preserve-3d' }}
        >
          <div className="hero-3d-float-a">
            <AnimatePresence mode="wait">
              <motion.div
                key={`badge-${theme.id}`}
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl bg-white/92 backdrop-blur-md border px-4 py-3 shadow-md max-w-[205px]"
                style={{ borderColor: theme.ringHex }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: theme.accentHex }}
                  />
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: theme.accentHex }}
                  >
                    0{activeIdx + 1} · Specialty
                  </span>
                </div>
                <p className="font-display text-sm font-semibold text-[#1F2421] leading-tight">
                  {theme.badgeLabel}
                </p>
                <p className="text-[11px] text-[#5A605D] mt-0.5">{theme.badgeSub}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Foreground Depth Floating Metric — Bottom Right (Z = +76px) */}
        <div
          className="absolute bottom-2 right-0 sm:bottom-5 sm:-right-2"
          style={{ transform: 'translateZ(76px)', transformStyle: 'preserve-3d' }}
        >
          <div className="hero-3d-float-b">
            <AnimatePresence mode="wait">
              <motion.div
                key={`metric-${theme.id}`}
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="rounded-2xl bg-white/95 backdrop-blur-md border px-4 py-3 shadow-md flex items-center gap-3"
                style={{ borderColor: theme.ringHex }}
              >
                <span
                  className="font-display text-2xl font-bold tabular-nums leading-none"
                  style={{ color: theme.accentHex }}
                >
                  {theme.metricValue}
                </span>
                <span className="text-[11px] font-medium text-[#5A605D] leading-tight max-w-[96px]">
                  {theme.metricLabel}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mid-Depth Pill — Bottom Left (Z = +36px) */}
        <div
          className="hidden sm:flex items-center gap-2 rounded-full bg-white/88 backdrop-blur-sm border border-[#1F2421]/10 px-3.5 py-1.5 shadow-xs absolute bottom-8 left-2"
          style={{ transform: 'translateZ(36px)' }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: theme.caretHex }}
          />
          <span className="text-[11px] font-medium text-[#1F2421]">
            TDS · Since 2005
          </span>
        </div>
      </motion.div>
    </div>
  );
}
