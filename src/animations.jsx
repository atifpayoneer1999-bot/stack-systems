import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── SCROLL REVEAL (3D perspective + blur dissolve) ──────
export const ScrollReveal = ({ children, delay = 0, y = 60, className = '', style = {} }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    
    let ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { y, opacity: 0, scale: 0.92, rotateX: 8, filter: 'blur(6px)' },
        {
          y: 0, opacity: 1, scale: 1, rotateX: 0, filter: 'blur(0px)',
          duration: 1,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, ref);

    return () => ctx.revert(); // Proper cleanup for React 18 Strict Mode!
  }, [delay, y]);

  return <div ref={ref} style={{ opacity: 0, transformPerspective: 1200, ...style }} className={className}>{children}</div>;
};

// ─── STAGGERED CARD CASCADE (3D depth stagger) ───────────
export const StaggeredCards = ({ children, stagger = 0.14, className = '', style = {} }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    let ctx = gsap.context(() => {
      const cards = containerRef.current.children;
      gsap.fromTo(cards,
        { y: 100, opacity: 0, scale: 0.85, rotateX: 12, filter: 'blur(8px)' },
        {
          y: 0, opacity: 1, scale: 1, rotateX: 0, filter: 'blur(0px)',
          duration: 0.9,
          stagger,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [stagger, children]);

  return <div ref={containerRef} style={{ perspective: 1200, ...style }} className={className}>{children}</div>;
};

// ─── ZOOM REVEAL (scale + rotation + blur) ────────────────
export const ZoomReveal = ({ children, delay = 0, className = '', style = {} }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    
    let ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { scale: 0.75, opacity: 0, rotateY: -8, filter: 'blur(6px)' },
        {
          scale: 1, opacity: 1, rotateY: 0, filter: 'blur(0px)',
          duration: 0.9,
          delay,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return <div ref={ref} style={{ opacity: 0, transformPerspective: 1200, ...style }} className={className}>{children}</div>;
};

// ─── ALTERNATE SLIDE (dramatic slide + rotation + blur) ──
export const AlternateSlide = ({ children, index = 0, className = '', style = {} }) => {
  const ref = useRef(null);
  const fromLeft = index % 2 === 0;

  useEffect(() => {
    if (!ref.current) return;
    
    let ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { x: fromLeft ? -120 : 120, opacity: 0, rotateY: fromLeft ? -12 : 12, filter: 'blur(6px)' },
        {
          x: 0, opacity: 1, rotateY: 0, filter: 'blur(0px)',
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [fromLeft]);

  return <div ref={ref} style={{ opacity: 0, transformPerspective: 1200, ...style }} className={className}>{children}</div>;
};

// ─── STAGGERED PORTFOLIO GRID (3D flip-in) ────────────────
export const StaggeredZoomGrid = ({ children, stagger = 0.1, className = '', style = {} }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    let ctx = gsap.context(() => {
      const items = containerRef.current.children;
      gsap.fromTo(items,
        { scale: 0.7, opacity: 0, rotateX: 15, y: 60, filter: 'blur(8px)' },
        {
          scale: 1, opacity: 1, rotateX: 0, y: 0, filter: 'blur(0px)',
          duration: 0.8,
          stagger,
          ease: 'back.out(1.3)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [stagger, children]);

  return <div ref={containerRef} style={{ perspective: 1200, ...style }} className={className}>{children}</div>;
};
