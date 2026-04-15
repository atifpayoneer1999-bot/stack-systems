import { useState, useEffect, useRef, useCallback } from 'react';
import { useInView } from 'framer-motion';

// ─── CUSTOM CURSOR ────────────────────────────────────────
export const CustomCursor = () => {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const hovering = useRef(false);
  const raf = useRef(null);

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window;
    if (isTouchDevice) return;

    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      const el = document.elementFromPoint(e.clientX, e.clientY);
      hovering.current = el && (
        el.tagName === 'BUTTON' || el.tagName === 'A' ||
        el.closest('button') || el.closest('a') || el.closest('[data-hover]')
      );
    };
    window.addEventListener('mousemove', move);

    const animate = () => {
      dotPos.current.x += (pos.current.x - dotPos.current.x) * 0.12;
      dotPos.current.y += (pos.current.y - dotPos.current.y) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.current.x - 5}px, ${pos.current.y - 5}px) scale(${hovering.current ? 2.5 : 1})`;
        cursorRef.current.style.opacity = hovering.current ? '0.6' : '1';
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x - 20}px, ${dotPos.current.y - 20}px) scale(${hovering.current ? 1.5 : 1})`;
      }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} style={{ position: 'fixed', width: 10, height: 10, borderRadius: '50%', background: '#06B6D4', zIndex: 99999, pointerEvents: 'none', transition: 'transform 0.1s ease, opacity 0.2s', top: 0, left: 0, mixBlendMode: 'screen' }} />
      <div ref={dotRef} style={{ position: 'fixed', width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(6,182,212,0.5)', zIndex: 99998, pointerEvents: 'none', transition: 'transform 0.15s ease', top: 0, left: 0 }} />
    </>
  );
};

// ─── GLASS CARD WITH 3D TILT ──────────────────────────────
export const GlassCard = ({ children, darkMode, style = {}, onClick, hover = true, className = '' }) => {
  const [hov, setHov] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!hover || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    cardRef.current.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  }, [hover]);

  const handleMouseLeave = useCallback(() => {
    setHov(false);
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
    }
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-hover={hover ? '' : undefined}
      className={`tilt-card ${className}`}
      style={{
        background: darkMode
          ? (hov ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.04)')
          : (hov ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.85)'),
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode
          ? (hov ? 'rgba(37,99,235,0.3)' : 'rgba(255,255,255,0.08)')
          : (hov ? 'rgba(37,99,235,0.3)' : 'rgba(0,0,0,0.06)')}`,
        borderRadius: 16,
        transition: 'all 0.3s ease, transform 0.15s ease',
        boxShadow: hov
          ? (darkMode ? '0 20px 60px rgba(0,0,0,0.4)' : '0 20px 60px rgba(37,99,235,0.12)')
          : 'none',
        cursor: onClick ? 'pointer' : 'default',
        willChange: 'transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ─── BUTTON WITH RIPPLE ───────────────────────────────────
export const RippleButton = ({ children, onClick, style = {}, className = '', ...props }) => {
  const btnRef = useRef(null);

  const handleClick = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    const circle = document.createElement('span');
    const diameter = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - diameter / 2}px`;
    circle.style.top = `${e.clientY - rect.top - diameter / 2}px`;
    circle.className = 'ripple-circle';
    btnRef.current.appendChild(circle);
    setTimeout(() => circle.remove(), 600);

    // Scale effect
    btnRef.current.style.transform = 'scale(0.95)';
    setTimeout(() => { btnRef.current.style.transform = 'scale(1)'; }, 150);

    onClick?.(e);
  };

  return (
    <button
      ref={btnRef}
      onClick={handleClick}
      className={`btn-ripple ${className}`}
      data-hover
      style={{ transition: 'transform 0.15s ease', ...style }}
      {...props}
    >
      {children}
    </button>
  );
};

// ─── SECTION WRAPPERS ─────────────────────────────────────
export const Section = ({ children, darkMode, style = {}, id }) => (
  <section id={id} style={{ padding: '100px 40px', background: darkMode ? '#0A0F2C' : '#F8FAFF', ...style }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>{children}</div>
  </section>
);

export const SectionTag = ({ label, darkMode }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: darkMode ? 'rgba(37,99,235,0.12)' : 'rgba(37,99,235,0.08)', border: `1px solid ${darkMode ? 'rgba(37,99,235,0.25)' : 'rgba(37,99,235,0.15)'}`, borderRadius: 100, padding: '5px 14px', marginBottom: 20 }}>
    <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#2563EB' }} />
    <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#2563EB' }}>{label}</span>
  </div>
);

export const SectionTitle = ({ children, darkMode }) => (
  <h2 style={{ fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 900, fontFamily: "'Syne', sans-serif", color: darkMode ? '#fff' : '#0A0F2C', letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: 20 }}>
    {children}
  </h2>
);

// ─── STATS COUNTER ────────────────────────────────────────
export const CountUpNumber = ({ end, suffix = '', darkMode, label, large = false }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end]);

  return (
    <div ref={ref}>
      <div className="counter-value" style={{
        fontSize: large ? 48 : 28,
        fontWeight: 900,
        fontFamily: "'Syne', sans-serif",
        ...(large
          ? { background: 'linear-gradient(135deg,#2563EB,#06B6D4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
          : { color: darkMode ? '#fff' : '#0A0F2C' }
        ),
      }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize: large ? 14 : 12, color: darkMode ? 'rgba(255,255,255,0.5)' : 'rgba(10,15,44,0.5)', letterSpacing: '0.5px', marginTop: large ? 4 : 0 }}>{label}</div>
    </div>
  );
};

// ─── TYPEWRITER ───────────────────────────────────────────
export const Typewriter = ({ words, speed = 100, deleteSpeed = 60, pauseTime = 2000 }) => {
  const [text, setText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIdx];
    let timeout;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIdx((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        setText(prev =>
          isDeleting
            ? currentWord.substring(0, prev.length - 1)
            : currentWord.substring(0, prev.length + 1)
        );
      }, isDeleting ? deleteSpeed : speed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIdx, words, speed, deleteSpeed, pauseTime]);

  return (
    <span>
      {text}
      <span style={{ borderRight: '2px solid #06B6D4', marginLeft: 2, animation: 'blink 0.8s infinite' }}>&nbsp;</span>
    </span>
  );
};
