import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── SVG LOGO DRAW + SPLIT LOADER ────────────────────────
const Loader = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('draw'); // draw -> fill -> split

  useEffect(() => {
    // Progress bar fills over ~2s
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 1.2;
      });
    }, 24);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      // After progress is done, start fill and then split
      setTimeout(() => setPhase('fill'), 200);
      setTimeout(() => setPhase('split'), 800);
      setTimeout(onDone, 1500);
    }
  }, [progress, onDone]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 100000,
          display: 'flex', flexDirection: 'column',
          pointerEvents: phase === 'split' ? 'none' : 'all',
        }}>
          {/* Top half */}
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: phase === 'split' ? '-100%' : 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            style={{
              flex: 1,
              background: '#0A0F2C',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Grid pattern */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'linear-gradient(rgba(37,99,235,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,0.08) 1px,transparent 1px)',
              backgroundSize: '60px 60px',
            }} />

            {/* Animated rings */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 180, height: 180, borderRadius: '50%', border: '1px solid rgba(37,99,235,0.3)', animation: 'ping 2s ease-out infinite', zIndex: 0 }} />
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 240, height: 240, borderRadius: '50%', border: '1px solid rgba(6,182,212,0.2)', animation: 'ping 2s ease-out infinite 0.5s', zIndex: 0 }} />

            {/* SVG Logo that draws itself */}
            <div style={{ position: 'relative', zIndex: 1, paddingBottom: 20, textAlign: 'center' }}>
              <svg viewBox="0 0 300 60" width="280" height="55" style={{ overflow: 'visible' }}>
                {/* "Stack Systems" text drawn with stroke animation */}
                <text
                  x="150" y="45"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 42,
                    fontWeight: 900,
                    letterSpacing: '-1px',
                    stroke: 'url(#logoGrad)',
                    strokeWidth: phase === 'fill' || phase === 'split' ? 0 : 1.5,
                    fill: 'url(#logoGrad)',
                    fillOpacity: phase === 'fill' || phase === 'split' ? 1 : 0,
                    strokeDasharray: 1000,
                    strokeDashoffset: phase === 'draw' ? 0 : 0,
                    animation: 'drawPath 1.8s ease forwards',
                    transition: 'fill-opacity 0.6s ease, stroke-width 0.3s ease',
                  }}
                >
                  Stack Systems
                </text>
                <defs>
                  <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
              </svg>
              <div style={{
                color: 'rgba(255,255,255,0.5)', fontSize: 12,
                letterSpacing: '4px', textTransform: 'uppercase', marginTop: 6,
                opacity: progress > 30 ? 1 : 0,
                transition: 'opacity 0.6s ease',
              }}>
                We Build. We Design. We Grow.
              </div>
            </div>
          </motion.div>

          {/* Bottom half */}
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: phase === 'split' ? '100%' : 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            style={{
              flex: 1,
              background: '#0A0F2C',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'linear-gradient(rgba(37,99,235,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,0.08) 1px,transparent 1px)',
              backgroundSize: '60px 60px',
            }} />

            {/* Progress bar */}
            <div style={{ width: 240, position: 'relative', zIndex: 1, paddingTop: 28 }}>
              <div style={{ height: 2, background: 'rgba(255,255,255,0.1)', borderRadius: 4 }}>
                <div style={{
                  height: '100%',
                  background: 'linear-gradient(90deg,#2563EB,#06B6D4)',
                  borderRadius: 4,
                  width: `${Math.min(progress, 100)}%`,
                  transition: 'width 0.05s linear',
                  boxShadow: '0 0 12px rgba(37,99,235,0.6)',
                }} />
              </div>
              <div style={{
                textAlign: 'center', color: 'rgba(255,255,255,0.4)',
                fontSize: 11, marginTop: 12, letterSpacing: 2,
                fontFamily: 'monospace',
              }}>
                {Math.min(Math.floor(progress), 100)}%
              </div>
            </div>
          </motion.div>

          <style>{`
            @keyframes ping {
              0% { transform: translate(-50%,-50%) scale(1); opacity: 0.6; }
              100% { transform: translate(-50%,-50%) scale(2); opacity: 0; }
            }
            @keyframes drawPath {
              0% { stroke-dashoffset: 1000; }
              100% { stroke-dashoffset: 0; }
            }
          `}</style>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
