// ─────────────────────────────────────────────────────────────────────────────
// STACK SYSTEMS — COMPONENTS
// Typewriter, AnimatedStats, Testimonials, PortfolioLightbox, ContactInfoPanel
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";

// ─── 1. TYPEWRITER HERO ──────────────────────────────────────────────────────
// Replaces the static "We Build. We Design. We Grow." headline lines in
// HeroSection with an animated cycling typewriter on the second line.
//
// HOW TO USE:
//   Add <TypewriterText /> inside HeroSection, replacing the static
//   <h1> second line. Or use the hook directly:
//
//   const typed = useTypewriter(["Web Apps", "Mobile Apps", "Digital Growth", "Creative Design"]);
//
export const useTypewriter = (words, typeSpeed = 80, deleteSpeed = 40, pauseMs = 1800) => {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pauseMs);
        } else {
          setCharIdx(c => c + 1);
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx(w => (w + 1) % words.length);
          setCharIdx(0);
        } else {
          setCharIdx(c => c - 1);
        }
      }
    }, deleting ? deleteSpeed : typeSpeed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, typeSpeed, deleteSpeed, pauseMs]);

  return display;
};

// Drop-in hero headline replacement — paste inside HeroSection <h1>
// replacing the three static lines with this component:
export const TypewriterHeadline = ({ darkMode }) => {
  const typed = useTypewriter([
    "Web Apps",
    "Mobile Apps",
    "Digital Growth",
    "Creative Design",
  ]);
  const c = darkMode;
  return (
    <h1 style={{
      fontSize: "clamp(40px, 5vw, 72px)",
      fontWeight: 900,
      fontFamily: "'Outfit', sans-serif",
      color: c ? "#D1D5DB" : "#120919",
      lineHeight: 1.05,
      letterSpacing: "-2px",
      marginBottom: 24,
    }}>
      We Build.<br />
      <span style={{
        background: "linear-gradient(135deg, #2563EB, #06B6D4)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        minHeight: "1em",
        display: "inline-block",
      }}>
        {typed}
        <span style={{
          WebkitTextFillColor: "#06B6D4",
          animation: "blink 1s step-end infinite",
        }}>|</span>
      </span>
      <br />
      We Grow.
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
    </h1>
  );
};


// ─── 2. ANIMATED STATS COUNTER ───────────────────────────────────────────────
// Counts up from 0 to the target number when scrolled into view.
// Replaces the static STATS display in both HeroSection and AboutPage.
//
// HOW TO USE: Replace any static stats block with:
//   <AnimatedStats stats={STATS} darkMode={darkMode} />
//
// STATS format:  [{ num: "150+", label: "Projects Delivered" }, ...]
// The "+" or any suffix is extracted automatically.
//
const useCountUp = (target, duration = 1800, active = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return count;
};

const StatCard = ({ num, label, darkMode }) => {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  // Parse "150+" → { value: 150, suffix: "+" }
  const match = String(num).match(/^(\d+)(.*)$/);
  const value = match ? parseInt(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const count = useCountUp(value, 1800, active);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); obs.disconnect(); } },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const c = darkMode;
  return (
    <div ref={ref}>
      <div style={{
        fontSize: 28,
        fontWeight: 900,
        fontFamily: "'Outfit', sans-serif",
        color: c ? "#D1D5DB" : "#120919",
        fontVariantNumeric: "tabular-nums",
      }}>
        {count}{suffix}
      </div>
      <div style={{
        fontSize: 12,
        color: c ? "rgba(255,255,255,0.5)" : "rgba(18,9,25,0.5)",
        letterSpacing: "0.5px",
        marginTop: 2,
      }}>
        {label}
      </div>
    </div>
  );
};

export const AnimatedStats = ({ stats, darkMode, layout = "row" }) => (
  <div style={{
    display: "flex",
    gap: layout === "grid" ? 0 : 32,
    flexWrap: "wrap",
    ...(layout === "grid" ? {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 20,
    } : {}),
  }}>
    {stats.map(s =>
      layout === "grid" ? (
        <div key={s.num} style={{
          background: darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.85)",
          border: `1px solid ${darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
          borderRadius: 16,
          padding: 20,
          textAlign: "center",
          backdropFilter: "blur(20px)",
        }}>
          <StatCard num={s.num} label={s.label} darkMode={darkMode} />
        </div>
      ) : (
        <StatCard key={s.num} num={s.num} label={s.label} darkMode={darkMode} />
      )
    )}
  </div>
);


// ─── 3. TESTIMONIALS SECTION ─────────────────────────────────────────────────
// Full horizontal-scroll carousel with star ratings, client name, company,
// quote. Auto-advances every 4s. Insert in HomePage between Portfolio and CTA.
//
// HOW TO USE:
//   <TestimonialsSection darkMode={darkMode} />
//
const TESTIMONIALS = [
  {
    name: "James Whitfield",
    company: "FinEdge Technologies",
    role: "CTO",
    initials: "JW",
    color: "#2563EB",
    stars: 5,
    quote: "Stack Systems built our entire banking dashboard from scratch. The quality of code, design attention to detail, and speed of delivery exceeded every expectation. Our app now handles 50K+ daily users without a hiccup.",
  },
  {
    name: "Aisha Patel",
    company: "NovaBrand Studio",
    role: "Creative Director",
    initials: "AP",
    color: "#EC4899",
    stars: 5,
    quote: "Their design team gave our brand a complete identity overhaul in just 3 weeks. The brand guidelines they delivered are used across 6 countries now. Truly world-class creative work.",
  },
  {
    name: "Marcus Chen",
    company: "ShopFlow Commerce",
    role: "Founder & CEO",
    initials: "MC",
    color: "#8B5CF6",
    stars: 5,
    quote: "We went from zero to 200% more organic traffic in 5 months with their SEO strategy. The team is transparent, data-driven, and genuinely invested in your growth. Stack Systems feels like an extension of our own team.",
  },
  {
    name: "Sofia Martinez",
    company: "TechPulse Media",
    role: "Head of Marketing",
    initials: "SM",
    color: "#10B981",
    stars: 5,
    quote: "Our Facebook and TikTok ROAS went from 1.8x to 4.3x within 6 weeks of handing over our ad accounts. Their creative team produces stunning video ads and the targeting strategy is razor-sharp.",
  },
  {
    name: "David Okafor",
    company: "CineVault Productions",
    role: "Director",
    initials: "DO",
    color: "#F59E0B",
    stars: 5,
    quote: "The video editing team transformed our raw footage into cinematic masterpieces. Every reel they produce for us gets 3–5x more engagement than anything we made in-house. Fast turnaround, premium results.",
  },
];

export const TestimonialsSection = ({ darkMode }) => {
  const [active, setActive] = useState(0);
  const [animDir, setAnimDir] = useState(1);
  const c = darkMode;

  const goTo = (idx) => {
    setAnimDir(idx > active ? 1 : -1);
    setActive(idx);
  };

  useEffect(() => {
    const id = setInterval(() => {
      setAnimDir(1);
      setActive(a => (a + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const t = TESTIMONIALS[active];

  return (
    <section style={{
      padding: "100px 40px",
      background: c ? "#1A0C27" : "#EEF2FF",
      overflow: "hidden",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 24, marginBottom: 64 }}>
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: c ? "rgba(37,99,235,0.12)" : "rgba(37,99,235,0.08)",
              border: `1px solid ${c ? "rgba(37,99,235,0.25)" : "rgba(37,99,235,0.15)"}`,
              borderRadius: 100, padding: "5px 14px", marginBottom: 20,
            }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#2563EB" }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "#2563EB" }}>
                Client Testimonials
              </span>
            </div>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900,
              fontFamily: "'Outfit', sans-serif",
              color: c ? "#D1D5DB" : "#120919",
              letterSpacing: "-1.5px", lineHeight: 1.1, marginBottom: 0,
            }}>
              What Our Clients{" "}
              <span style={{ background: "linear-gradient(135deg,#2563EB,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Say About Us
              </span>
            </h2>
          </div>
          {/* Dot nav */}
          <div style={{ display: "flex", gap: 8, alignItems: "center", paddingTop: 4 }}>
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => goTo(i)} style={{
                width: active === i ? 28 : 8,
                height: 8,
                borderRadius: 4,
                border: "none",
                cursor: "pointer",
                background: active === i ? "#2563EB" : c ? "rgba(255,255,255,0.15)" : "rgba(18,9,25,0.15)",
                transition: "all 0.35s ease",
                padding: 0,
              }} />
            ))}
          </div>
        </div>

        {/* Main card */}
        <div key={active} style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 40,
          animation: "testimonialIn 0.45s ease forwards",
        }}>
          {/* Quote card */}
          <div style={{
            background: c ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.9)",
            backdropFilter: "blur(20px)",
            border: `1px solid ${c ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
            borderRadius: 20,
            padding: "40px 36px",
            gridColumn: "span 2",
            position: "relative",
          }}>
            {/* Big quote mark */}
            <div style={{
              position: "absolute", top: 24, right: 32,
              fontSize: 120, fontFamily: "Georgia, serif",
              color: c ? "rgba(37,99,235,0.08)" : "rgba(37,99,235,0.06)",
              lineHeight: 1, userSelect: "none", fontWeight: 900,
            }}>"</div>
            {/* Stars */}
            <div style={{ display: "flex", gap: 4, marginBottom: 24 }}>
              {Array.from({ length: t.stars }).map((_, i) => (
                <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#F59E0B">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
            {/* Quote */}
            <p style={{
              fontSize: "clamp(15px, 2vw, 19px)",
              color: c ? "rgba(255,255,255,0.85)" : "rgba(18,9,25,0.85)",
              lineHeight: 1.8,
              fontStyle: "italic",
              marginBottom: 32,
              maxWidth: 800,
              position: "relative", zIndex: 1,
            }}>
              "{t.quote}"
            </p>
            {/* Author */}
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{
                width: 52, height: 52, borderRadius: "50%",
                background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 800, color: "#D1D5DB",
                fontFamily: "'Outfit', sans-serif", flexShrink: 0,
              }}>
                {t.initials}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: c ? "#D1D5DB" : "#120919" }}>{t.name}</div>
                <div style={{ fontSize: 12, color: t.color, fontWeight: 600 }}>{t.role} — {t.company}</div>
              </div>
              {/* Nav arrows */}
              <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                <button onClick={() => goTo((active - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} style={{
                  width: 40, height: 40, borderRadius: "50%", border: `1px solid ${c ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"}`,
                  background: "transparent", cursor: "pointer",
                  color: c ? "rgba(255,255,255,0.6)" : "rgba(18,9,25,0.6)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#2563EB"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "#2563EB"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = c ? "rgba(255,255,255,0.6)" : "rgba(18,9,25,0.6)"; e.currentTarget.style.borderColor = c ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"; }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
                </button>
                <button onClick={() => goTo((active + 1) % TESTIMONIALS.length)} style={{
                  width: 40, height: 40, borderRadius: "50%", border: `1px solid ${c ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"}`,
                  background: "transparent", cursor: "pointer",
                  color: c ? "rgba(255,255,255,0.6)" : "rgba(18,9,25,0.6)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#2563EB"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "#2563EB"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = c ? "rgba(255,255,255,0.6)" : "rgba(18,9,25,0.6)"; e.currentTarget.style.borderColor = c ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"; }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail strip */}
        <div style={{ display: "flex", gap: 12, marginTop: 20, overflowX: "auto", paddingBottom: 4 }}>
          {TESTIMONIALS.map((tm, i) => (
            <button key={i} onClick={() => goTo(i)} style={{
              flexShrink: 0,
              display: "flex", alignItems: "center", gap: 10,
              padding: "10px 16px",
              borderRadius: 12,
              border: `1px solid ${active === i ? "#2563EB" : c ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
              background: active === i
                ? c ? "rgba(37,99,235,0.15)" : "rgba(37,99,235,0.08)"
                : c ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.7)",
              cursor: "pointer",
              transition: "all 0.25s",
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                background: `linear-gradient(135deg, ${tm.color}, ${tm.color}88)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 800, color: "#D1D5DB", flexShrink: 0,
              }}>
                {tm.initials}
              </div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: c ? "#D1D5DB" : "#120919", whiteSpace: "nowrap" }}>{tm.name}</div>
                <div style={{ fontSize: 10, color: c ? "rgba(255,255,255,0.4)" : "rgba(18,9,25,0.4)", whiteSpace: "nowrap" }}>{tm.company}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
      <style>{`@keyframes testimonialIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </section>
  );
};


// ─── 4. PORTFOLIO LIGHTBOX ────────────────────────────────────────────────────
// Full-screen modal that opens when a portfolio card is clicked.
// Shows project title, category, description, emoji, and a "Live Preview" CTA.
//
// HOW TO USE:
//   1. Add state to PortfolioSection:   const [lightbox, setLightbox] = useState(null);
//   2. Add <PortfolioLightbox item={lightbox} onClose={() => setLightbox(null)} darkMode={darkMode} />
//   3. On each GlassCard: onClick={() => setLightbox(p)}
//
export const PortfolioLightbox = ({ item, onClose, darkMode }) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  if (!item) return null;
  const c = darkMode;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 99995,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(12px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24,
        animation: "lbFadeIn 0.25s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: "100%", maxWidth: 580,
          background: c ? "#0D1433" : "#fff",
          borderRadius: 24,
          border: `1px solid ${c ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
          overflow: "hidden",
          animation: "lbSlideUp 0.3s ease",
          boxShadow: "0 40px 80px rgba(0,0,0,0.5)",
        }}
      >
        {/* Hero banner */}
        <div style={{
          height: 220,
          background: `linear-gradient(135deg, ${item.color}33, ${item.color}66)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 96,
          position: "relative",
        }}>
          {item.img}
          {/* Close */}
          <button onClick={onClose} style={{
            position: "absolute", top: 16, right: 16,
            width: 36, height: 36, borderRadius: "50%",
            background: "rgba(0,0,0,0.3)", border: "none", cursor: "pointer",
            color: "#D1D5DB", display: "flex", alignItems: "center", justifyContent: "center",
            backdropFilter: "blur(8px)",
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          {/* Category tag */}
          <div style={{
            position: "absolute", bottom: 16, left: 20,
            background: item.color, borderRadius: 100,
            padding: "4px 14px",
          }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#D1D5DB", letterSpacing: "0.5px" }}>{item.tag}</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "28px 32px 32px" }}>
          <div style={{ fontSize: 12, color: item.color, fontWeight: 700, letterSpacing: "0.5px", marginBottom: 8 }}>{item.cat}</div>
          <h3 style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 900,
            fontSize: 26, letterSpacing: "-0.5px",
            color: c ? "#D1D5DB" : "#120919", marginBottom: 16,
          }}>
            {item.title}
          </h3>
          <p style={{
            fontSize: 15, lineHeight: 1.8,
            color: c ? "rgba(255,255,255,0.6)" : "rgba(18,9,25,0.6)",
            marginBottom: 28,
          }}>
            {item.description || "A cutting-edge project delivered by Stack Systems — combining design excellence, technical precision, and measurable results for our client."}
          </p>

          {/* Stats row */}
          <div style={{
            display: "flex", gap: 0,
            borderRadius: 12, overflow: "hidden",
            border: `1px solid ${c ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
            marginBottom: 24,
          }}>
            {[
              { label: "Timeline", value: "4 weeks" },
              { label: "Platform", value: "Web + Mobile" },
              { label: "Result", value: "+180% ROI" },
            ].map((stat, i) => (
              <div key={i} style={{
                flex: 1, padding: "14px 16px", textAlign: "center",
                borderRight: i < 2 ? `1px solid ${c ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}` : "none",
                background: c ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
              }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: c ? "#D1D5DB" : "#120919" }}>{stat.value}</div>
                <div style={{ fontSize: 11, color: c ? "rgba(255,255,255,0.4)" : "rgba(18,9,25,0.4)", marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{
              flex: 1, padding: "13px",
              background: `linear-gradient(135deg, ${item.color}, ${item.color}cc)`,
              border: "none", cursor: "pointer", borderRadius: 10,
              color: "#D1D5DB", fontWeight: 700, fontSize: 14,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}>
              View Live Project
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </button>
            <button onClick={onClose} style={{
              padding: "13px 20px",
              background: "transparent",
              border: `1px solid ${c ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"}`,
              cursor: "pointer", borderRadius: 10,
              color: c ? "rgba(255,255,255,0.6)" : "rgba(18,9,25,0.6)",
              fontWeight: 600, fontSize: 14, fontFamily: "inherit",
            }}>
              Close
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes lbFadeIn{from{opacity:0}to{opacity:1}}@keyframes lbSlideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
};


// ─── 5. MAP EMBED + CONTACT INFO PANEL ───────────────────────────────────────
// Adds the right side of the contact page: office address, WhatsApp CTA,
// and an embedded Google Map. Paste inside ContactPage replacing the static
// contact info <div>.
//
// HOW TO USE: Replace the left info column in ContactPage with:
//   <ContactInfoPanel darkMode={darkMode} setPage={setPage} />
//
export const ContactInfoPanel = ({ darkMode }) => {
  const c = darkMode;
  return (
    <div>
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        background: c ? "rgba(37,99,235,0.12)" : "rgba(37,99,235,0.08)",
        border: `1px solid ${c ? "rgba(37,99,235,0.25)" : "rgba(37,99,235,0.15)"}`,
        borderRadius: 100, padding: "5px 14px", marginBottom: 20,
      }}>
        <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#2563EB" }} />
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "#2563EB" }}>Contact Us</span>
      </div>

      <h2 style={{
        fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900,
        fontFamily: "'Outfit', sans-serif",
        color: c ? "#D1D5DB" : "#120919",
        letterSpacing: "-1.5px", lineHeight: 1.1, marginBottom: 16,
      }}>
        Let's Build Something<br />
        <span style={{ background: "linear-gradient(135deg,#2563EB,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Extraordinary
        </span>
      </h2>

      <p style={{ color: c ? "rgba(255,255,255,0.55)" : "rgba(18,9,25,0.55)", fontSize: 16, lineHeight: 1.9, marginBottom: 36 }}>
        Have a project in mind? We'd love to hear about it. Drop us a message and we'll get back to you within 24 hours.
      </p>

      {/* Contact items */}
      {[
        { icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22,6 12,13 2,6", label: "hello@stacksystems.pk", sub: "Email us anytime", color: "#2563EB" },
        { icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.64 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z", label: "+92 309 7690424", sub: "Mon–Fri, 9am–6pm PKT", color: "#10B981" },
        { icon: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 10m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0", label: "Islamabad, Pakistan", sub: "Remote-first team", color: "#EC4899" },
      ].map((ct, i) => (
        <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 20 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12, flexShrink: 0,
            background: `${ct.color}15`,
            border: `1px solid ${ct.color}30`,
            display: "flex", alignItems: "center", justifyContent: "center", color: ct.color,
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d={ct.icon} />
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: c ? "#D1D5DB" : "#120919" }}>{ct.label}</div>
            <div style={{ fontSize: 12, color: c ? "rgba(255,255,255,0.45)" : "rgba(18,9,25,0.45)", marginTop: 2 }}>{ct.sub}</div>
          </div>
        </div>
      ))}

      {/* WhatsApp CTA button */}
      <a
        href="https://wa.me/923000000000"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          background: "#25D366",
          padding: "13px 24px", borderRadius: 12,
          color: "#D1D5DB", fontWeight: 700, fontSize: 14,
          textDecoration: "none",
          boxShadow: "0 8px 24px rgba(37,211,102,0.3)",
          marginTop: 8, marginBottom: 32,
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(37,211,102,0.4)"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(37,211,102,0.3)"; }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Chat on WhatsApp
      </a>

      {/* Google Map embed */}
      <div style={{
        borderRadius: 16, overflow: "hidden",
        border: `1px solid ${c ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
        height: 220,
        position: "relative",
      }}>
        <iframe
          title="Stack Systems Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106456.84795148485!2d72.97623444530453!3d33.61640627049038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07891722f%3A0x6789ef6bc1303e74!2sIslamabad%2C%20Islamabad%20Capital%20Territory%2C%20Pakistan!5e0!3m2!1sen!2s!4v1712845600000!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0, filter: c ? "invert(90%) hue-rotate(180deg) brightness(0.85) contrast(0.9)" : "none" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};
