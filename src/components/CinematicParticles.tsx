import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CinematicParticlesProps {
  /** Density mode: 'intense' for intro (thousands of dust motes), 'ambient' for hero/sections */
  density?: 'intense' | 'ambient';
  className?: string;
  interactive?: boolean;
  includeBlueSparks?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  isBlue: boolean;
  depth: number;
}

export const CinematicParticles: React.FC<CinematicParticlesProps> = ({
  density = 'ambient',
  className = '',
  interactive = true,
  includeBlueSparks = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width || window.innerWidth);
      height = Math.max(1, rect.height || window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const isSmallScreen = width < 768;
    const targetCount =
      reducedMotion
        ? 80
        : density === 'intense'
          ? isSmallScreen
            ? 750
            : 1850
          : isSmallScreen
            ? 140
            : 340;

    const particles: Particle[] = Array.from({ length: targetCount }, (_, i) => {
      const depth = 0.25 + Math.random() * 0.95;
      const isBlue = includeBlueSparks && i % 13 === 0;
      const baseAlpha = density === 'intense' ? 0.14 + Math.random() * 0.68 : 0.12 + Math.random() * 0.52;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22 * depth,
        vy: -(0.08 + Math.random() * 0.34) * depth,
        size: (0.55 + Math.random() * 1.9) * (depth > 0.85 ? 1.25 : 0.9),
        alpha: baseAlpha,
        baseAlpha,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.025,
        isBlue,
        depth,
      };
    });

    const onMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const onMouseLeave = () => {
      mouseRef.current.active = false;
    };

    if (interactive) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      window.addEventListener('mouseleave', onMouseLeave);
    }

    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const mActive = mouseRef.current.active;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          p.phase += p.speed;
          p.x += p.vx + Math.sin(p.phase * 0.7) * 0.12 * p.depth;
          p.y += p.vy;

          if (mActive) {
            const dx = p.x - mx;
            const dy = p.y - my;
            const distSq = dx * dx + dy * dy;
            if (distSq < 15000 && distSq > 1) {
              const force = (1 - distSq / 15000) * 0.45 * p.depth;
              const invDist = 1 / Math.sqrt(distSq);
              p.x += dx * invDist * force;
              p.y += dy * invDist * force;
            }
          }

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;

          p.alpha = p.baseAlpha * (0.55 + 0.45 * Math.sin(p.phase));
        }

        const r = p.size;
        if (p.isBlue) {
          ctx.fillStyle = `rgba(76, 141, 255, ${p.alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(214, 177, 94, ${p.alpha.toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();

        // Subtle luminous halo for larger foreground motes
        if (r > 1.75 && p.alpha > 0.36) {
          ctx.fillStyle = p.isBlue
            ? `rgba(76, 141, 255, ${(p.alpha * 0.18).toFixed(3)})`
            : `rgba(242, 213, 139, ${(p.alpha * 0.18).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      if (interactive) {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseleave', onMouseLeave);
      }
    };
  }, [density, includeBlueSparks, interactive, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none block h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
};
