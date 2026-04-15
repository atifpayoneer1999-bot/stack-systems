import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── SCROLL ANIMATE WRAPPER (slide up + fade) ────────────
export const ScrollReveal = ({ children, delay = 0, y = 60, className = '', style = {} }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current,
      { y, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 0.8,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, [delay, y]);

  return <div ref={ref} style={{ opacity: 0, ...style }} className={className}>{children}</div>;
};

// ─── STAGGERED CARD CASCADE ───────────────────────────────
export const StaggeredCards = ({ children, stagger = 0.12, className = '', style = {} }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cards = containerRef.current.children;

    gsap.fromTo(cards,
      { y: 80, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 0.7,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, [stagger, children]);

  return <div ref={containerRef} style={style} className={className}>{children}</div>;
};

// ─── ZOOM IN + FADE (Portfolio grid) ──────────────────────
export const ZoomReveal = ({ children, delay = 0, className = '', style = {} }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current,
      { scale: 0.85, opacity: 0 },
      {
        scale: 1, opacity: 1,
        duration: 0.7,
        delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, [delay]);

  return <div ref={ref} style={{ opacity: 0, ...style }} className={className}>{children}</div>;
};

// ─── ALTERNATE SLIDE (left/right) ─────────────────────────
export const AlternateSlide = ({ children, index = 0, className = '', style = {} }) => {
  const ref = useRef(null);
  const fromLeft = index % 2 === 0;

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current,
      { x: fromLeft ? -80 : 80, opacity: 0 },
      {
        x: 0, opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, [fromLeft]);

  return <div ref={ref} style={{ opacity: 0, ...style }} className={className}>{children}</div>;
};

// ─── STAGGERED PORTFOLIO GRID WITH ZOOM ───────────────────
export const StaggeredZoomGrid = ({ children, stagger = 0.1, className = '', style = {} }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const items = containerRef.current.children;

    gsap.fromTo(items,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1, opacity: 1,
        duration: 0.6,
        stagger,
        ease: 'back.out(1.2)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, [stagger, children]);

  return <div ref={containerRef} style={style} className={className}>{children}</div>;
};
