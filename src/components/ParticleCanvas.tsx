import { useEffect, useRef } from 'react';

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  colorIdx: number;
}

interface ParticleCanvasProps {
  palette?: readonly [string, string, string];
}

const DEFAULT_PALETTE: readonly [string, string, string] = [
  'rgba(46,111,86,0.28)',
  'rgba(200,75,59,0.22)',
  'rgba(31,36,33,0.16)',
];

/**
 * Subtle light-mode particle constellation background inspired by taarruni.com's particles.js hero.
 */
export default function ParticleCanvas({ palette = DEFAULT_PALETTE }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paletteRef = useRef<readonly [string, string, string]>(palette);

  useEffect(() => {
    paletteRef.current = palette;
  }, [palette]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    let nodes: ParticleNode[] = [];

    const setupSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 20 : width < 1024 ? 34 : 48;
      nodes = Array.from({ length: targetCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        radius: 1.8 + Math.random() * 2,
        colorIdx: i % 3,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const activePalette = paletteRef.current;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        if (!prefersReduced) {
          if (pointer.active) {
            const dx = node.x - pointer.x;
            const dy = node.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 0 && distSq < 14000) {
              const force = (14000 - distSq) / 14000;
              const dist = Math.sqrt(distSq);
              node.x += (dx / dist) * force * 2;
              node.y += (dy / dist) * force * 2;
            }
          }

          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
          node.x = Math.max(0, Math.min(width, node.x));
          node.y = Math.max(0, Math.min(height, node.y));
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = activePalette[node.colorIdx];
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(31, 36, 33, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    setupSize();
    drawFrame();

    const parent = canvas.parentElement;
    parent?.addEventListener('pointermove', handlePointerMove, { passive: true });
    parent?.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', setupSize);

    return () => {
      window.cancelAnimationFrame(rafId);
      parent?.removeEventListener('pointermove', handlePointerMove);
      parent?.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', setupSize);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    // Redraw static reduced-motion snapshot when palette changes
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      ctx.arc(((i * 97) % 100) * (width / 100), ((i * 53) % 100) * (height / 100), 2.4, 0, Math.PI * 2);
      ctx.fillStyle = palette[i % 3];
      ctx.fill();
    }
  }, [palette]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0 opacity-80"
    />
  );
}
