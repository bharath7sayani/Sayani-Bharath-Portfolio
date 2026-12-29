import React, { useEffect, useImperativeHandle, forwardRef, useRef } from 'react';

export interface ConfettiRef {
  trigger: (x?: number, y?: number) => void;
}

export const ConfettiCanvas = forwardRef<ConfettiRef>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: {
      x: number;
      y: number;
      size: number;
      color: string;
      vx: number;
      vy: number;
      rotation: number;
      rotSpeed: number;
      opacity: number;
    }[] = [];

    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const colors = ['#7C3AED', '#2563EB', '#06B6D4', '#F59E0B', '#10B981', '#EC4899'];

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles = particles.filter((p) => p.opacity > 0);

      particles.forEach((p) => {
        p.x += p.vx;
        p.vy += 0.2; // gravity
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        p.opacity -= 0.012;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      animId = requestAnimationFrame(animate);
    };

    animate();

    const triggerConfetti = (x?: number, y?: number) => {
      const originX = x ?? window.innerWidth / 2;
      const originY = y ?? window.innerHeight / 3;
      for (let i = 0; i < 75; i++) {
        particles.push({
          x: originX,
          y: originY,
          size: Math.random() * 8 + 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          vx: (Math.random() - 0.5) * 8,
          vy: Math.random() * -7 - 2,
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 12,
          opacity: 1,
        });
      }
    };

    // Store trigger on global window for easy access
    (window as unknown as { triggerConfetti: typeof triggerConfetti }).triggerConfetti = triggerConfetti;

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  useImperativeHandle(ref, () => ({
    trigger: (x?: number, y?: number) => {
      if ((window as unknown as { triggerConfetti: (x?: number, y?: number) => void }).triggerConfetti) {
        (window as unknown as { triggerConfetti: (x?: number, y?: number) => void }).triggerConfetti(x, y);
      }
    },
  }));

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[99998]" />;
});

ConfettiCanvas.displayName = 'ConfettiCanvas';
