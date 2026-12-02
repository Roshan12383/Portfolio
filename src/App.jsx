import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';

const HORIZONTAL_BEAMS = [
  { top: '14%', width: 'w-72', duration: 9, delay: 0, reverse: false, opacity: 'via-accent/70' },
  { top: '38%', width: 'w-64', duration: 12, delay: 1.5, reverse: true, opacity: 'via-accent/55' },
  { top: '64%', width: 'w-80', duration: 11, delay: 0.8, reverse: false, opacity: 'via-accent/65' },
  { top: '86%', width: 'w-56', duration: 14, delay: 2.2, reverse: true, opacity: 'via-accent/50' },
];

const VERTICAL_BEAMS = [
  { left: '16%', duration: 13, delay: 0.5 },
  { left: '84%', duration: 15, delay: 2.5 },
];

function DynamicMeshCanvas({ isDark }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodeCount = width < 768 ? 24 : 44;
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.4 + 0.9,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e) => {
      pointerRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const dotColor = isDark ? 'rgba(52, 211, 153, 0.42)' : 'rgba(16, 185, 129, 0.38)';
      const lineBase = isDark ? [52, 211, 153] : [16, 185, 129];
      const maxDist = 135;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.16 : 0.14);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase[0]}, ${lineBase[1]}, ${lineBase[2]}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Subtle link to cursor
        const pdx = n.x - pointerRef.current.x;
        const pdy = n.y - pointerRef.current.y;
        const pDist = Math.hypot(pdx, pdy);
        if (pDist < 170) {
          const alpha = (1 - pDist / 170) * (isDark ? 0.28 : 0.22);
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointerRef.current.x, pointerRef.current.y);
          ctx.strokeStyle = `rgba(${lineBase[0]}, ${lineBase[1]}, ${lineBase[2]}, ${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [isDark]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}

export default function App() {
  const [pointer, setPointer] = useState({ x: 50, y: 20, active: false });
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const isDark = theme === 'dark';
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    root.style.backgroundColor = isDark ? '#07090E' : '#F8FAFC';
    document.body.style.backgroundColor = isDark ? '#07090E' : '#F8FAFC';
    document.body.style.color = isDark ? '#F8FAFC' : '#0F172A';

    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#07090E' : '#F8FAFC');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      setPointer({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
        active: true,
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const isDark = theme === 'dark';

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="theme-page relative min-h-screen overflow-x-clip"
        style={{
          backgroundColor: isDark ? '#07090E' : '#F8FAFC',
          color: isDark ? '#F8FAFC' : '#0F172A',
        }}
      >
        {/* Top Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent"
        />

        {/* Advanced Dynamic Background */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]" />
          <div className="absolute inset-0 bg-dot-pattern opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />

          {/* Interactive Neural Mesh Canvas */}
          <DynamicMeshCanvas isDark={isDark} />

          {/* Slowly Drifting Emerald Aurora Orbs */}
          <motion.div
            animate={{ x: [0, 36, -18, 0], y: [0, -24, 18, 0], scale: [1, 1.08, 0.96, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-40 right-[-8%] h-[480px] w-[480px] rounded-full bg-accent/12 blur-[140px]"
          />
          <motion.div
            animate={{ x: [0, -28, 22, 0], y: [0, 30, -20, 0], scale: [1, 0.95, 1.06, 1] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[42%] -left-40 h-[440px] w-[440px] rounded-full bg-emerald-500/10 blur-[150px]"
          />
          <motion.div
            animate={{ x: [0, 24, -20, 0], y: [0, -18, 24, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[-10%] right-[12%] h-[380px] w-[380px] rounded-full bg-accent/10 blur-[140px]"
          />

          {/* Animated Horizontal Green Light Beams */}
          {HORIZONTAL_BEAMS.map((beam, idx) => (
            <div
              key={`h-track-${idx}`}
              style={{ top: beam.top }}
              className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/15 to-transparent"
            >
              <motion.div
                initial={{ x: beam.reverse ? '110vw' : '-30vw' }}
                animate={{ x: beam.reverse ? '-35vw' : '110vw' }}
                transition={{
                  duration: beam.duration,
                  delay: beam.delay,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className={`h-[1.5px] ${beam.width} bg-gradient-to-r from-transparent ${beam.opacity} to-transparent shadow-[0_0_12px_rgba(52,211,153,0.45)]`}
              />
            </div>
          ))}

          {/* Animated Vertical Green Grid Tracers */}
          {VERTICAL_BEAMS.map((beam, idx) => (
            <div
              key={`v-track-${idx}`}
              style={{ left: beam.left }}
              className="absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-accent/10 to-transparent"
            >
              <motion.div
                initial={{ y: '-25vh' }}
                animate={{ y: '115vh' }}
                transition={{
                  duration: beam.duration,
                  delay: beam.delay,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="h-44 w-[1.5px] bg-gradient-to-b from-transparent via-accent/55 to-transparent shadow-[0_0_12px_rgba(52,211,153,0.4)]"
              />
            </div>
          ))}

          {/* Cursor-Reactive Spotlight */}
          {pointer.active && (
            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={{
                background: `radial-gradient(540px circle at ${pointer.x}% ${pointer.y}%, rgba(52, 211, 153, ${
                  isDark ? '0.09' : '0.12'
                }), transparent 65%)`,
              }}
            />
          )}
        </div>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        <div className="relative z-10">
          <Navbar theme={theme} onToggleTheme={toggleTheme} />

          <main id="main-content">
            <Hero />
            <About />
            <Skills />
            <Projects />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
