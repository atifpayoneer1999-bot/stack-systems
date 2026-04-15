import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from './Icon';
import { GlassCard, RippleButton, Section, SectionTag, SectionTitle } from './components';
import { ScrollReveal, StaggeredCards, AlternateSlide } from './animations';
import { SERVICE_PAGES } from './servicePageData';
import { SERVICES } from './data';

/* ══════════════════════════════════════════════════════════
   HERO BACKGROUNDS — unique animated bg per service
   ══════════════════════════════════════════════════════════ */

// 1. DEVELOPMENT — falling code rain
const CodeRainBg = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = canvas.width = canvas.parentElement.offsetWidth;
    let h = canvas.height = canvas.parentElement.offsetHeight;
    const cols = Math.floor(w / 18);
    const drops = Array(cols).fill(1);
    const chars = 'const function return import export async await => {} () [] <> React Next.js Flutter Node.js API REST GraphQL'.split('');
    let raf;
    const draw = () => {
      ctx.fillStyle = 'rgba(10, 15, 44, 0.08)';
      ctx.fillRect(0, 0, w, h);
      ctx.font = '13px monospace';
      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const brightness = Math.random() * 0.5 + 0.1;
        ctx.fillStyle = `rgba(37, 99, 235, ${brightness})`;
        ctx.fillText(char, i * 18, drops[i] * 18);
        if (drops[i] * 18 > h && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    const resize = () => { w = canvas.width = canvas.parentElement.offsetWidth; h = canvas.height = canvas.parentElement.offsetHeight; };
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, opacity: 0.6, pointerEvents: 'none' }} />;
};

// 2. DESIGN — animated morphing blobs
const MorphBlobsBg = () => (
  <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
    {[
      { color: '#EC4899', size: 350, top: '10%', left: '60%', delay: 0 },
      { color: '#8B5CF6', size: 280, top: '50%', left: '20%', delay: 2 },
      { color: '#2563EB', size: 220, top: '30%', left: '75%', delay: 4 },
      { color: '#06B6D4', size: 180, top: '70%', left: '50%', delay: 1 },
    ].map((blob, i) => (
      <motion.div key={i}
        animate={{
          borderRadius: ['30% 70% 70% 30% / 30% 30% 70% 70%', '50% 50% 30% 70% / 60% 40% 60% 40%', '70% 30% 50% 50% / 40% 60% 40% 60%', '30% 70% 70% 30% / 30% 30% 70% 70%'],
          x: [0, 30, -20, 0],
          y: [0, -20, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, delay: blob.delay, ease: 'easeInOut' }}
        style={{ position: 'absolute', width: blob.size, height: blob.size, top: blob.top, left: blob.left, background: `radial-gradient(circle, ${blob.color}20 0%, transparent 70%)`, filter: 'blur(40px)' }}
      />
    ))}
  </div>
);

// 3. VIDEO — film grain + cinematic overlay
const FilmGrainBg = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 200; canvas.height = 200;
    let raf;
    const draw = () => {
      const imageData = ctx.createImageData(200, 200);
      for (let i = 0; i < imageData.data.length; i += 4) {
        const v = Math.random() * 40;
        imageData.data[i] = v; imageData.data[i + 1] = v; imageData.data[i + 2] = v;
        imageData.data[i + 3] = 30;
      }
      ctx.putImageData(imageData, 0, 0);
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.5, imageRendering: 'pixelated' }} />
      {/* Cinematic letterbox bars */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 40, background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 40, background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)' }} />
      {/* Color grade overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(139,92,246,0.06))' }} />
    </div>
  );
};

// 4. MARKETING — orbiting platform icons
const OrbitingIconsBg = () => {
  const platforms = useMemo(() => [
    { name: 'FB', color: '#1877F2', orbit: 140, speed: 20, start: 0 },
    { name: 'IG', color: '#E4405F', orbit: 140, speed: 20, start: 51 },
    { name: 'LI', color: '#0A66C2', orbit: 140, speed: 20, start: 103 },
    { name: 'G', color: '#4285F4', orbit: 200, speed: 30, start: 30 },
    { name: 'TT', color: '#EE1D52', orbit: 200, speed: 30, start: 102 },
    { name: 'SC', color: '#FFFC00', orbit: 200, speed: 30, start: 174 },
    { name: 'WA', color: '#25D366', orbit: 200, speed: 30, start: 246 },
  ], []);

  return (
    <div style={{ position: 'absolute', right: '8%', top: '50%', transform: 'translateY(-50%)', width: 420, height: 420, pointerEvents: 'none' }}>
      {/* Center icon */}
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, #10B981, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(16,185,129,0.3)' }}
      >
        <Icon name="trending_up" size={28} style={{ color: '#fff' }} />
      </motion.div>
      {/* Orbit rings */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 280, height: 280, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.06)' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 400, height: 400, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.04)' }} />
      {/* Orbiting dots */}
      {platforms.map((p, i) => (
        <motion.div key={i}
          animate={{ rotate: 360 }}
          transition={{ duration: p.speed, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', top: '50%', left: '50%', width: p.orbit * 2, height: p.orbit * 2, marginLeft: -p.orbit, marginTop: -p.orbit, transform: `rotate(${p.start}deg)` }}
        >
          <div style={{ position: 'absolute', top: 0, left: '50%', transform: `translateX(-50%) rotate(-${p.start}deg)`, width: 36, height: 36, borderRadius: '50%', background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 900, color: '#fff', boxShadow: `0 0 16px ${p.color}50` }}>
            {p.name}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// 5. SEO — search rankings climbing up
const RankingsBg = () => {
  const results = useMemo(() => [
    { rank: 1, width: '92%', moving: true },
    { rank: 2, width: '80%', moving: false },
    { rank: 3, width: '72%', moving: false },
    { rank: 4, width: '65%', moving: false },
    { rank: 5, width: '58%', moving: false },
  ], []);

  return (
    <div style={{ position: 'absolute', right: '6%', top: '50%', transform: 'translateY(-50%)', width: 320, pointerEvents: 'none', opacity: 0.5 }}>
      {results.map((r, i) => (
        <motion.div key={i}
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 + i * 0.2, duration: 0.8 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: i === 0 ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, color: i === 0 ? '#EF4444' : 'rgba(255,255,255,0.3)', border: i === 0 ? '1px solid rgba(239,68,68,0.3)' : '1px solid rgba(255,255,255,0.06)' }}>
              {r.rank}
            </div>
            <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.04)', borderRadius: 4, overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: r.width }}
                transition={{ delay: 0.8 + i * 0.2, duration: 1, ease: 'easeOut' }}
                style={{ height: '100%', background: i === 0 ? 'linear-gradient(90deg, #EF4444, #F59E0B)' : `rgba(255,255,255,${0.15 - i * 0.025})`, borderRadius: 4 }}
              />
            </div>
            {i === 0 && (
              <motion.div
                animate={{ y: [-2, 2, -2] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{ color: '#10B981', fontSize: 12, fontWeight: 800 }}
              >▲</motion.div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const HERO_BACKGROUNDS = {
  development: CodeRainBg,
  design: MorphBlobsBg,
  video: FilmGrainBg,
  marketing: OrbitingIconsBg,
  seo: RankingsBg,
};

/* ══════════════════════════════════════════════════════════
   ANIMATED PROCESS STEPPER
   ══════════════════════════════════════════════════════════ */
const ProcessStepper = ({ steps, color, darkMode }) => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setActiveStep(p => (p + 1) % steps.length), 3000);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div>
      {/* Step indicators — horizontal flow */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 48, overflowX: 'auto', padding: '0 16px' }}>
        {steps.map((step, i) => (
          <div key={step.step} style={{ display: 'flex', alignItems: 'center' }}>
            <motion.div
              onClick={() => setActiveStep(i)}
              animate={{ scale: activeStep === i ? 1.1 : 1 }}
              style={{
                width: 72, height: 72, borderRadius: '50%', cursor: 'pointer',
                background: activeStep === i ? `linear-gradient(135deg, ${color}, ${color}bb)` : darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
                border: `2px solid ${activeStep === i ? color : darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 4,
                color: activeStep === i ? '#fff' : darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(10,15,44,0.4)',
                transition: 'all 0.4s ease', flexShrink: 0,
              }}
            >
              <Icon name={step.icon} size={22} />
            </motion.div>
            {i < steps.length - 1 && (
              <div style={{ width: 60, height: 2, background: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)', position: 'relative', flexShrink: 0 }}>
                <motion.div
                  animate={{ width: activeStep > i ? '100%' : '0%' }}
                  transition={{ duration: 0.5 }}
                  style={{ height: '100%', background: color, borderRadius: 2 }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Active step detail */}
      <AnimatePresence mode="wait">
        <motion.div key={activeStep} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
          style={{ textAlign: 'center', maxWidth: 500, margin: '0 auto' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 8 }}>Step {activeStep + 1}</div>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, color: darkMode ? '#fff' : '#0A0F2C', marginBottom: 12 }}>{steps[activeStep].step}</h3>
          <p style={{ fontSize: 15, color: darkMode ? 'rgba(255,255,255,0.6)' : 'rgba(10,15,44,0.6)', lineHeight: 1.7 }}>{steps[activeStep].desc}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   PRICING CARDS
   ══════════════════════════════════════════════════════════ */
const PricingCards = ({ pricing, darkMode, setPage }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, alignItems: 'stretch' }} className="stats-grid">
    {pricing.map((plan, i) => (
      <ScrollReveal key={plan.tier} delay={i * 0.12}>
        <div style={{
          position: 'relative', height: '100%',
          background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(20px)',
          border: `${plan.popular ? '2' : '1'}px solid ${plan.popular ? plan.color : darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
          borderRadius: 20, padding: 32, display: 'flex', flexDirection: 'column',
          transform: plan.popular ? 'scale(1.05)' : 'none',
          boxShadow: plan.popular ? `0 20px 60px ${plan.color}20` : 'none',
          zIndex: plan.popular ? 2 : 1,
        }}>
          {plan.popular && (
            <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: `linear-gradient(135deg, ${plan.color}, ${plan.color}cc)`, padding: '4px 20px', borderRadius: 100, fontSize: 11, fontWeight: 700, color: '#fff', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Most Popular
            </div>
          )}
          <div style={{ fontSize: 13, fontWeight: 700, color: plan.color, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 8 }}>{plan.tier}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
            <span style={{ fontSize: 42, fontWeight: 900, fontFamily: "'Syne', sans-serif", color: darkMode ? '#fff' : '#0A0F2C' }}>{plan.price}</span>
          </div>
          <div style={{ fontSize: 13, color: darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(10,15,44,0.4)', marginBottom: 28 }}>{plan.period}</div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
            {plan.features.map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: `${plan.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name="check" size={11} style={{ color: plan.color }} />
                </div>
                <span style={{ fontSize: 14, color: darkMode ? 'rgba(255,255,255,0.7)' : 'rgba(10,15,44,0.7)' }}>{f}</span>
              </div>
            ))}
          </div>
          <RippleButton onClick={() => setPage('contact')} style={{
            background: plan.popular ? `linear-gradient(135deg, ${plan.color}, ${plan.color}cc)` : 'transparent',
            border: plan.popular ? 'none' : `1px solid ${plan.color}50`,
            padding: '14px', borderRadius: 12, color: plan.popular ? '#fff' : plan.color,
            fontWeight: 700, fontSize: 15, width: '100%',
            boxShadow: plan.popular ? `0 8px 24px ${plan.color}30` : 'none',
          }}>
            Get Started
          </RippleButton>
        </div>
      </ScrollReveal>
    ))}
  </div>
);

/* ══════════════════════════════════════════════════════════
   FAQ ACCORDION
   ══════════════════════════════════════════════════════════ */
const FAQAccordion = ({ faqs, color, darkMode }) => {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 800 }}>
      {faqs.map((faq, i) => (
        <GlassCard key={i} darkMode={darkMode} hover={false} onClick={() => setOpenIdx(openIdx === i ? null : i)}
          style={{ padding: 0, cursor: 'pointer', overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <span style={{ fontWeight: 700, fontSize: 15, color: darkMode ? '#fff' : '#0A0F2C', flex: 1 }}>{faq.q}</span>
            <motion.div animate={{ rotate: openIdx === i ? 180 : 0 }} transition={{ duration: 0.3 }} style={{ color, flexShrink: 0 }}>
              <Icon name="chevron_down" size={18} />
            </motion.div>
          </div>
          <AnimatePresence>
            {openIdx === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }} style={{ overflow: 'hidden' }}>
                <div style={{ padding: '0 24px 20px', fontSize: 14, color: darkMode ? 'rgba(255,255,255,0.6)' : 'rgba(10,15,44,0.6)', lineHeight: 1.8, borderTop: `1px solid ${darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`, paddingTop: 16 }}>
                  {faq.a}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>
      ))}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   BEFORE / AFTER COMPARISON SLIDER (Video page)
   ══════════════════════════════════════════════════════════ */
const BeforeAfterSlider = ({ items, darkMode }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(2, Math.min(98, (x / rect.width) * 100));
    setSliderPos(pct);
  };

  const onMouseDown = () => { isDragging.current = true; };
  const onMouseUp = () => { isDragging.current = false; };
  const onMouseMove = (e) => { if (isDragging.current) handleMove(e.clientX); };
  const onTouchMove = (e) => { handleMove(e.touches[0].clientX); };

  useEffect(() => {
    window.addEventListener('mouseup', onMouseUp);
    return () => window.removeEventListener('mouseup', onMouseUp);
  }, []);

  const item = items[activeIdx];
  const c = darkMode;

  return (
    <div>
      {/* Tab buttons */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 32, justifyContent: 'center' }}>
        {items.map((it, i) => (
          <button key={it.label} onClick={() => { setActiveIdx(i); setSliderPos(50); }}
            style={{
              padding: '10px 24px', borderRadius: 100, fontWeight: 700, fontSize: 14, cursor: 'pointer', border: 'none',
              background: activeIdx === i ? 'linear-gradient(135deg, #F59E0B, #EC4899)' : c ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
              color: activeIdx === i ? '#fff' : c ? 'rgba(255,255,255,0.6)' : 'rgba(10,15,44,0.6)',
              transition: 'all 0.3s', fontFamily: 'inherit',
            }}>{it.label}</button>
        ))}
      </div>

      {/* Comparison slider */}
      <div
        ref={containerRef}
        onMouseMove={onMouseMove}
        onTouchMove={onTouchMove}
        style={{
          position: 'relative', maxWidth: 800, margin: '0 auto', borderRadius: 20, overflow: 'hidden',
          height: 380, userSelect: 'none',
          border: `1px solid ${c ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
          boxShadow: c ? '0 20px 60px rgba(0,0,0,0.5)' : '0 20px 60px rgba(0,0,0,0.1)',
        }}
      >
        {/* AFTER (full width underneath) */}
        <div style={{ position: 'absolute', inset: 0, background: item.after.gradient }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '3px', color: 'rgba(255,255,255,0.9)', textTransform: 'uppercase' }}>{item.after.text}</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 100, padding: '0 40px' }}>
              {item.after.bars.map((h, i) => (
                <motion.div key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: 'easeOut' }}
                  style={{ width: 32, background: 'rgba(255,255,255,0.3)', borderRadius: 6 }}
                />
              ))}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>AFTER</div>
          </div>
        </div>

        {/* BEFORE (clipped by slider position) */}
        <div style={{ position: 'absolute', inset: 0, background: item.before.gradient, clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '3px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>{item.before.text}</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 100, padding: '0 40px' }}>
              {item.before.bars.map((h, i) => (
                <div key={i} style={{ width: 32, height: `${h}%`, background: 'rgba(255,255,255,0.15)', borderRadius: 6 }} />
              ))}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>BEFORE</div>
          </div>
        </div>

        {/* Slider handle */}
        <div
          onMouseDown={onMouseDown}
          onTouchStart={() => { isDragging.current = true; }}
          style={{
            position: 'absolute', top: 0, bottom: 0, left: `${sliderPos}%`, transform: 'translateX(-50%)',
            width: 4, background: '#fff', cursor: 'ew-resize', zIndex: 10,
            boxShadow: '0 0 20px rgba(0,0,0,0.4)',
          }}
        >
          {/* Handle grip */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
            width: 44, height: 44, borderRadius: '50%', background: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)', cursor: 'ew-resize',
          }}>
            <div style={{ display: 'flex', gap: 4 }}>
              <div style={{ width: 2, height: 16, background: '#333', borderRadius: 2 }} />
              <div style={{ width: 2, height: 16, background: '#333', borderRadius: 2 }} />
            </div>
          </div>
        </div>

        {/* Labels */}
        <div style={{ position: 'absolute', top: 16, left: 20, fontSize: 11, fontWeight: 700, letterSpacing: '2px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', zIndex: 5 }}>Before</div>
        <div style={{ position: 'absolute', top: 16, right: 20, fontSize: 11, fontWeight: 700, letterSpacing: '2px', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', zIndex: 5 }}>After</div>
      </div>

      <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: c ? 'rgba(255,255,255,0.4)' : 'rgba(10,15,44,0.4)', fontStyle: 'italic' }}>
        ← Drag the slider to compare →
      </p>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   PORTFOLIO SHOWCASE (Design page)
   ══════════════════════════════════════════════════════════ */
const PortfolioShowcase = ({ items, darkMode }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(items.map(i => i.category))];
  const filtered = filter === 'All' ? items : items.filter(i => i.category === filter);

  const c = darkMode;
  return (
    <div>
      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 40, flexWrap: 'wrap' }}>
        {categories.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)}
            style={{
              padding: '8px 20px', borderRadius: 100, fontWeight: 600, fontSize: 13, cursor: 'pointer', border: 'none',
              background: filter === cat ? 'linear-gradient(135deg, #EC4899, #8B5CF6)' : c ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
              color: filter === cat ? '#fff' : c ? 'rgba(255,255,255,0.6)' : 'rgba(10,15,44,0.6)',
              transition: 'all 0.3s', fontFamily: 'inherit',
            }}>{cat}</button>
        ))}
      </div>

      {/* Portfolio grid */}
      <AnimatePresence mode="wait">
        <motion.div key={filter} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
          {filtered.map((item, i) => (
            <GlassCard key={item.title} darkMode={c} style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{
                height: 200, background: `linear-gradient(135deg, ${item.color}25, ${item.color}50)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, position: 'relative',
              }}>
                {item.emoji}
                <div style={{ position: 'absolute', top: 14, right: 14, background: item.color, borderRadius: 100, padding: '4px 14px' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', letterSpacing: '0.5px' }}>{item.category}</span>
                </div>
              </div>
              <div style={{ padding: 24 }}>
                <h3 style={{ fontWeight: 800, fontSize: 17, fontFamily: "'Syne', sans-serif", color: c ? '#fff' : '#0A0F2C', marginBottom: 8, letterSpacing: '-0.5px' }}>{item.title}</h3>
                <p style={{ fontSize: 13, color: c ? 'rgba(255,255,255,0.5)' : 'rgba(10,15,44,0.55)', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            </GlassCard>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   SEO PILLARS (only for SEO page)
   ══════════════════════════════════════════════════════════ */
const SEOPillars = ({ pillars, darkMode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="stats-grid">
    {pillars.map((pillar, i) => (
      <AlternateSlide key={pillar.name} index={i}>
        <GlassCard darkMode={darkMode} hover={false} style={{ padding: 28, height: '100%' }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: `${pillar.color}18`, border: `1px solid ${pillar.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, color: pillar.color }}>
            <Icon name={pillar.icon} size={24} />
          </div>
          <h3 style={{ fontWeight: 800, fontSize: 18, fontFamily: "'Syne', sans-serif", color: darkMode ? '#fff' : '#0A0F2C', marginBottom: 10 }}>{pillar.name}</h3>
          <p style={{ fontSize: 13, color: darkMode ? 'rgba(255,255,255,0.5)' : 'rgba(10,15,44,0.5)', lineHeight: 1.7, marginBottom: 20 }}>{pillar.desc}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {pillar.items.map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon name="check" size={12} style={{ color: pillar.color }} />
                <span style={{ fontSize: 13, color: darkMode ? 'rgba(255,255,255,0.65)' : 'rgba(10,15,44,0.65)' }}>{item}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </AlternateSlide>
    ))}
  </div>
);

/* ══════════════════════════════════════════════════════════
   MAIN SERVICE PAGE COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function ServicePage({ serviceKey, darkMode, setPage }) {
  const data = SERVICE_PAGES[serviceKey];
  if (!data) return null;

  const HeroBg = HERO_BACKGROUNDS[serviceKey];
  const c = darkMode;
  const relatedData = data.relatedServices?.map(id => {
    const match = SERVICES.find(s => s.id === id) || SERVICES.find(s => s.id.includes(id));
    if (match) return match;
    // Check service pages data
    const sp = SERVICE_PAGES[id];
    if (sp) return { id: sp.id, icon: sp.icon, label: sp.title, color: sp.color, desc: sp.description?.substring(0, 80) + '...' };
    return null;
  }).filter(Boolean);

  return (
    <div style={{ paddingTop: 80 }}>
      {/* ═══ HERO ═══ */}
      <section style={{ padding: '80px 40px 80px', background: c ? '#070B1F' : '#EEF2FF', position: 'relative', overflow: 'hidden', minHeight: 460 }}>
        {HeroBg && <HeroBg />}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${c ? 'rgba(37,99,235,0.03)' : 'rgba(37,99,235,0.02)'} 1px,transparent 1px),linear-gradient(90deg,${c ? 'rgba(37,99,235,0.03)' : 'rgba(37,99,235,0.02)'} 1px,transparent 1px)`, backgroundSize: '60px 60px', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <motion.button initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} onClick={() => setPage('services')} data-hover
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: c ? 'rgba(255,255,255,0.55)' : 'rgba(10,15,44,0.55)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, marginBottom: 32, fontFamily: 'inherit' }}>
            <Icon name="arrow_left" size={16} /> All Services
          </motion.button>
          <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}
            style={{ width: 64, height: 64, borderRadius: 18, background: `${data.color}18`, border: `1px solid ${data.color}35`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: data.color, marginBottom: 24 }}>
            <Icon name={data.icon} size={30} />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ fontSize: 'clamp(36px,5vw,68px)', fontWeight: 900, fontFamily: "'Syne', sans-serif", color: c ? '#fff' : '#0A0F2C', letterSpacing: '-2px', lineHeight: 1.05, marginBottom: 16, whiteSpace: 'pre-line', maxWidth: 600 }}>
            {data.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            style={{ fontSize: 17, color: data.color, fontWeight: 600, marginBottom: 24 }}>{data.tagline}</motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            style={{ fontSize: 16, color: c ? 'rgba(255,255,255,0.6)' : 'rgba(10,15,44,0.6)', maxWidth: 560, lineHeight: 1.8, marginBottom: 32 }}>{data.description}</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, type: 'spring' }}>
            <RippleButton onClick={() => setPage('contact')} style={{
              background: `linear-gradient(135deg, ${data.color}, ${data.color}cc)`, border: 'none',
              padding: '14px 28px', borderRadius: 10, color: '#fff', fontWeight: 700, fontSize: 15,
              display: 'flex', alignItems: 'center', gap: 8, boxShadow: `0 8px 32px ${data.color}40`,
            }}>
              Start a Project <Icon name="arrow_right" size={18} />
            </RippleButton>
          </motion.div>
        </div>
      </section>

      {/* ═══ SUB-SERVICES ═══ */}
      <Section darkMode={c}>
        <ScrollReveal><SectionTag label={`${data.title} Services`} darkMode={c} /></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <SectionTitle darkMode={c}>
            What We{' '}
            <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Offer</span>
          </SectionTitle>
        </ScrollReveal>
        <StaggeredCards stagger={0.1} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20, marginTop: 40 }}>
          {data.subServices.map(sub => (
            <GlassCard key={sub.title} darkMode={c} style={{ padding: 28 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: `${sub.color}18`, border: `1px solid ${sub.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, color: sub.color }}>
                <Icon name={sub.icon} size={22} />
              </div>
              <h3 style={{ fontWeight: 800, fontSize: 16, fontFamily: "'Syne', sans-serif", color: c ? '#fff' : '#0A0F2C', marginBottom: 8 }}>{sub.title}</h3>
              <p style={{ fontSize: 13, color: c ? 'rgba(255,255,255,0.5)' : 'rgba(10,15,44,0.55)', lineHeight: 1.7 }}>{sub.desc}</p>
            </GlassCard>
          ))}
        </StaggeredCards>
      </Section>

      {/* ═══ PORTFOLIO SHOWCASE (Design page only) ═══ */}
      {data.portfolio && (
        <Section darkMode={c} style={{ background: c ? '#070B1F' : '#EEF2FF' }}>
          <ScrollReveal><SectionTag label="Portfolio" darkMode={c} /></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SectionTitle darkMode={c}>
              Our Design{' '}
              <span style={{ background: 'linear-gradient(135deg,#EC4899,#8B5CF6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Showcase</span>
            </SectionTitle>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p style={{ color: c ? 'rgba(255,255,255,0.55)' : 'rgba(10,15,44,0.55)', fontSize: 16, maxWidth: 480, marginBottom: 40, lineHeight: 1.8 }}>
              A curated selection of our finest design work across branding, UI, and motion.
            </p>
          </ScrollReveal>
          <PortfolioShowcase items={data.portfolio} darkMode={c} />
        </Section>
      )}

      {/* ═══ BEFORE/AFTER SLIDER (Video page only) ═══ */}
      {data.beforeAfter && (
        <Section darkMode={c} style={{ background: c ? '#070B1F' : '#EEF2FF' }}>
          <ScrollReveal><SectionTag label="Before & After" darkMode={c} /></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SectionTitle darkMode={c}>
              See the{' '}
              <span style={{ background: 'linear-gradient(135deg,#F59E0B,#EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Transformation</span>
            </SectionTitle>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p style={{ color: c ? 'rgba(255,255,255,0.55)' : 'rgba(10,15,44,0.55)', fontSize: 16, maxWidth: 480, marginBottom: 40, lineHeight: 1.8 }}>
              Drag the slider to compare raw footage with our professional editing.
            </p>
          </ScrollReveal>
          <BeforeAfterSlider items={data.beforeAfter} darkMode={c} />
        </Section>
      )}

      {/* ═══ SEO PILLARS (only for SEO page) ═══ */}
      {data.pillars && (
        <Section darkMode={c} style={{ background: c ? '#070B1F' : '#EEF2FF' }}>
          <ScrollReveal><SectionTag label="Three Pillars" darkMode={c} /></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SectionTitle darkMode={c}>
              The Foundation of{' '}
              <span style={{ background: 'linear-gradient(135deg,#EF4444,#F59E0B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SEO Success</span>
            </SectionTitle>
          </ScrollReveal>
          <div style={{ marginTop: 40 }}>
            <SEOPillars pillars={data.pillars} darkMode={c} />
          </div>
        </Section>
      )}

      {/* ═══ ANIMATED PROCESS ═══ */}
      <Section darkMode={c} style={{ background: data.pillars ? undefined : (c ? '#070B1F' : '#EEF2FF') }}>
        <ScrollReveal><SectionTag label="Our Process" darkMode={c} /></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <SectionTitle darkMode={c}>
            How We{' '}
            <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Deliver</span>
          </SectionTitle>
        </ScrollReveal>
        <div style={{ marginTop: 48 }}>
          <ProcessStepper steps={data.process} color={data.color} darkMode={c} />
        </div>
      </Section>

      {/* ═══ TECH STACK / TOOLS ═══ */}
      <Section darkMode={c}>
        <ScrollReveal><SectionTag label="Tools & Tech" darkMode={c} /></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <SectionTitle darkMode={c}>
            Tools We{' '}
            <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Master</span>
          </SectionTitle>
        </ScrollReveal>
        <StaggeredCards stagger={0.06} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 40 }}>
          {data.techStack.map(tech => (
            <GlassCard key={tech.name} darkMode={c} style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: tech.color, boxShadow: `0 0 12px ${tech.color}60` }} />
              <span style={{ fontWeight: 600, fontSize: 14, color: c ? '#fff' : '#0A0F2C' }}>{tech.name}</span>
            </GlassCard>
          ))}
        </StaggeredCards>
      </Section>

      {/* ═══ WHY US ═══ */}
      <Section darkMode={c} style={{ background: c ? '#070B1F' : '#EEF2FF' }}>
        <ScrollReveal><SectionTag label="Why Stack Systems" darkMode={c} /></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <SectionTitle darkMode={c}>
            Why Choose Us for{' '}
            <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{data.title}</span>
          </SectionTitle>
        </ScrollReveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20, marginTop: 40 }}>
          {data.whyUs.map((item, i) => (
            <AlternateSlide key={item.title} index={i}>
              <GlassCard darkMode={c} style={{ padding: 28 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: `${data.color}15`, border: `1px solid ${data.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, color: data.color }}>
                  <Icon name={item.icon} size={22} />
                </div>
                <h4 style={{ fontWeight: 800, fontSize: 15, fontFamily: "'Syne', sans-serif", color: c ? '#fff' : '#0A0F2C', marginBottom: 8 }}>{item.title}</h4>
                <p style={{ fontSize: 13, color: c ? 'rgba(255,255,255,0.5)' : 'rgba(10,15,44,0.5)', lineHeight: 1.7 }}>{item.desc}</p>
              </GlassCard>
            </AlternateSlide>
          ))}
        </div>
      </Section>

      {/* ═══ PRICING ═══ */}
      <Section darkMode={c}>
        <ScrollReveal><SectionTag label="Pricing" darkMode={c} /></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <SectionTitle darkMode={c}>
            Transparent{' '}
            <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Pricing</span>
          </SectionTitle>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p style={{ color: c ? 'rgba(255,255,255,0.55)' : 'rgba(10,15,44,0.55)', fontSize: 16, maxWidth: 480, marginBottom: 48, lineHeight: 1.8 }}>
            Choose the plan that fits your needs. Custom quotes available for unique projects.
          </p>
        </ScrollReveal>
        <PricingCards pricing={data.pricing} darkMode={c} setPage={setPage} />
      </Section>

      {/* ═══ FAQ ═══ */}
      <Section darkMode={c} style={{ background: c ? '#070B1F' : '#EEF2FF' }}>
        <ScrollReveal><SectionTag label="FAQ" darkMode={c} /></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <SectionTitle darkMode={c}>
            Frequently Asked{' '}
            <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Questions</span>
          </SectionTitle>
        </ScrollReveal>
        <div style={{ marginTop: 40 }}>
          <FAQAccordion faqs={data.faqs} color={data.color} darkMode={c} />
        </div>
      </Section>

      {/* ═══ RELATED SERVICES ═══ */}
      {relatedData && relatedData.length > 0 && (
        <Section darkMode={c}>
          <ScrollReveal><SectionTag label="Related Services" darkMode={c} /></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SectionTitle darkMode={c}>You Might Also{' '}
              <span style={{ background: 'linear-gradient(135deg,#2563EB,#06B6D4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Need</span>
            </SectionTitle>
          </ScrollReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20, marginTop: 40 }}>
            {relatedData.map(s => (
              <GlassCard key={s.id} darkMode={c} onClick={() => setPage(`service-${s.id}`)} style={{ padding: 28 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: `${s.color}18`, border: `1px solid ${s.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, color: s.color }}>
                  <Icon name={s.icon} size={22} />
                </div>
                <h3 style={{ fontWeight: 800, fontSize: 16, fontFamily: "'Syne', sans-serif", color: c ? '#fff' : '#0A0F2C', marginBottom: 8 }}>{s.label}</h3>
                <p style={{ fontSize: 13, color: c ? 'rgba(255,255,255,0.5)' : 'rgba(10,15,44,0.55)', lineHeight: 1.7, marginBottom: 16 }}>{s.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: s.color, fontWeight: 600, fontSize: 13 }}>
                  Explore <Icon name="arrow_right" size={14} />
                </div>
              </GlassCard>
            ))}
          </div>
        </Section>
      )}

      {/* ═══ CTA — START A PROJECT ═══ */}
      <section style={{ padding: '80px 40px', background: `linear-gradient(135deg, ${data.color}, ${data.color}cc)`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 900, fontFamily: "'Syne', sans-serif", color: '#fff', letterSpacing: '-1.5px', marginBottom: 16 }}>
              Ready to Start Your {data.title} Project?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginBottom: 32, lineHeight: 1.7 }}>
              Get a free consultation and custom quote. Let's discuss your goals and build something amazing together.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <RippleButton onClick={() => setPage('contact')} style={{ background: '#fff', border: 'none', padding: '16px 32px', borderRadius: 12, color: data.color, fontWeight: 800, fontSize: 15, boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
                Get a Free Quote
              </RippleButton>
              <RippleButton style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', padding: '16px 32px', borderRadius: 12, color: '#fff', fontWeight: 700, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon name="phone" size={16} /> Chat on WhatsApp
              </RippleButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
