'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { useTheme } from '../theme/ThemeContext';

export default function MotionScienceBackground() {
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollY } = useScroll();
  const { theme } = useTheme();

  // Mouse motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 25 });

  const yLayer1 = useTransform(scrollY, [0, 1500], [0, -180]);
  const yLayer2 = useTransform(scrollY, [0, 1500], [0, -320]);

  const mouseTilt1X = useTransform(springX, [-600, 600], [-30, 30]);
  const mouseTilt1Y = useTransform(springY, [-600, 600], [-30, 30]);
  const mouseTilt2X = useTransform(springX, [-600, 600], [40, -40]);
  const mouseTilt2Y = useTransform(springY, [-600, 600], [40, -40]);

  // Interactive Particle Mesh (Adapts to Dark / Light Mode)
  useEffect(() => {
    setMounted(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const mousePos = { x: -1000, y: -1000 };
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Particle nodes configuration
    const isDark = theme === 'dark' || document.documentElement.classList.contains('dark');
    const particleCount = Math.min(Math.floor(window.innerWidth / 28), 40);

    const pColor1 = isDark ? 'rgba(52, 211, 153, 0.65)' : 'rgba(5, 150, 105, 0.45)';
    const pColor2 = isDark ? 'rgba(45, 212, 191, 0.65)' : 'rgba(13, 148, 136, 0.45)';
    const lineColor = isDark ? 'rgba(52, 211, 153, 0.25)' : 'rgba(16, 185, 129, 0.2)';
    const mouseLineColor = isDark ? 'rgba(52, 211, 153, 0.5)' : 'rgba(5, 150, 105, 0.4)';

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1.2,
      color: Math.random() > 0.5 ? pColor1 : pColor2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        // Connect with cursor
        const mdx = p.x - mousePos.x;
        const mdy = p.y - mousePos.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mousePos.x, mousePos.y);
          ctx.strokeStyle = mouseLineColor;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mouseX, mouseY, theme]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none -z-50 overflow-hidden select-none">
      {/* Dynamic Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Ambient Gradient Auroras */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        style={{ x: mouseTilt1X, y: mouseTilt1Y }}
        className="absolute -top-24 -left-20 w-[550px] h-[550px] rounded-full bg-gradient-to-br from-emerald-400/25 dark:from-emerald-500/20 via-teal-300/20 dark:via-teal-400/15 to-transparent blur-3xl"
      />

      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          x: [0, -50, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{ x: mouseTilt2X, y: mouseTilt2Y }}
        className="absolute top-1/3 -right-24 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-teal-400/25 dark:from-teal-500/20 via-cyan-300/20 dark:via-cyan-400/15 to-emerald-300/15 blur-3xl"
      />

      {/* Floating Science Geometry (High Contrast SVG) */}
      <motion.div style={{ y: yLayer1, x: mouseTilt1X }} className="absolute inset-0">
        {/* Benzene Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          className="absolute top-36 left-[8%] w-24 h-24 text-emerald-700/40 dark:text-emerald-400/35"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current stroke-2">
            <polygon points="50 5, 90 27.5, 90 72.5, 50 95, 10 72.5, 10 27.5" />
            <circle cx="50" cy="50" r="28" strokeDasharray="5 5" />
          </svg>
        </motion.div>

        {/* Water Molecule H2O */}
        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [-6, 6, -6] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[52%] left-[5%] text-teal-800/40 dark:text-teal-400/40"
        >
          <svg width="100" height="70" viewBox="0 0 100 70" className="fill-none stroke-current stroke-2">
            <circle cx="50" cy="25" r="16" className="fill-emerald-200/40 dark:fill-emerald-800/40" />
            <circle cx="22" cy="55" r="10" className="fill-teal-100/50 dark:fill-teal-900/50" />
            <circle cx="78" cy="55" r="10" className="fill-teal-100/50 dark:fill-teal-900/50" />
            <line x1="39" y1="36" x2="28" y2="47" />
            <line x1="61" y1="36" x2="72" y2="47" />
          </svg>
        </motion.div>

        {/* Atom Orbitals */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
          className="absolute top-44 right-[10%] w-32 h-32 text-emerald-800/35 dark:text-emerald-400/35"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current stroke-[1.5]">
            <ellipse cx="50" cy="50" rx="46" ry="17" transform="rotate(35 50 50)" />
            <ellipse cx="50" cy="50" rx="46" ry="17" transform="rotate(-35 50 50)" />
            <circle cx="50" cy="50" r="7" className="fill-emerald-600/60 dark:fill-emerald-400/70" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Floating Science Glyphs (High Contrast) */}
      <motion.div style={{ y: yLayer2, x: mouseTilt2X }} className="absolute inset-0 font-mono font-bold text-xs">
        <motion.span
          animate={{ y: [-12, 12, -12] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[28%] right-[20%] text-emerald-800 dark:text-emerald-300 tracking-wider bg-emerald-50/80 dark:bg-emerald-950/80 px-2.5 py-1 rounded-md border border-emerald-300/60 dark:border-emerald-700/60 shadow-xs"
        >
          pH = −log[H⁺]
        </motion.span>

        <motion.span
          animate={{ y: [12, -12, 12] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-[65%] left-[16%] text-teal-800 dark:text-teal-300 tracking-wider bg-teal-50/80 dark:bg-teal-950/80 px-2.5 py-1 rounded-md border border-teal-300/60 dark:border-teal-700/60 shadow-xs"
        >
          [H⁺][OH⁻] = 10⁻¹⁴
        </motion.span>

        <motion.span
          animate={{ y: [-15, 15, -15] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-[80%] right-[8%] text-emerald-800 dark:text-emerald-300 tracking-wider bg-emerald-50/80 dark:bg-emerald-950/80 px-2.5 py-1 rounded-md border border-emerald-300/60 dark:border-emerald-700/60 shadow-xs"
        >
          Vₐ · Mₐ = V_b · M_b
        </motion.span>
      </motion.div>
    </div>
  );
}
