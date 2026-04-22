// ─── DATA ─────────────────────────────────────────────────────────────────────
import imgFinEdge from './assets/portfolio/finedge_mockup_1776837169612.png';
import imgNovaBrand from './assets/portfolio/novabrand_mockup_1776837234094.png';
import imgShopFlow from './assets/portfolio/shopflow_mockup_1776837255056.png';
import imgTechPulse from './assets/portfolio/techpulse_mockup_1776837324352.png';
import imgCineVault from './assets/portfolio/cinevault_mockup_1776837661087.png';
import imgRankBoost from './assets/portfolio/rankboost_mockup_1776837683703.png';

export const SERVICES = [
  { id: "web-mobile", icon: "smartphone", label: "Web & Mobile Apps", color: "#2563EB", desc: "Cross-platform apps built with React Native, Flutter & Next.js", short: "Apps", category: "development" },
  { id: "desktop", icon: "monitor", label: "Desktop Applications", color: "#06B6D4", desc: "Powerful desktop software for Windows, macOS & Linux", short: "Desktop", category: "development" },
  { id: "websites", icon: "globe", label: "Static & Dynamic Websites", color: "#8B5CF6", desc: "High-performance websites that convert visitors into clients", short: "Websites", category: "development" },
  { id: "design", icon: "palette", label: "Graphic Designing", color: "#EC4899", desc: "Brand identity, UI/UX design & visual content creation", short: "Design", category: "creative" },
  { id: "video", icon: "video", label: "Video Editing", color: "#F59E0B", desc: "Cinematic video production, motion graphics & reels", short: "Video", category: "creative" },
  { id: "marketing", icon: "megaphone", label: "Digital Marketing", color: "#10B981", desc: "Facebook, LinkedIn, Google, Snapchat, WhatsApp & TikTok Ads", short: "Marketing", category: "growth" },
  { id: "seo", icon: "search", label: "SEO Services", color: "#EF4444", desc: "On-page, Off-page & Technical SEO to dominate search results", short: "SEO", category: "growth" },
];

export const PORTFOLIO = [
  { title: "FinEdge Banking App", cat: "Mobile", img: imgFinEdge, tag: "Fintech", color: "#2563EB", description: "A full-featured banking mobile app with biometric login, real-time transactions, and investment tracking." },
  { title: "NovaBrand Identity", cat: "Design", img: imgNovaBrand, tag: "Branding", color: "#EC4899", description: "Complete brand overhaul including logo, color system, typography, and print collateral for a luxury fashion house." },
  { title: "ShopFlow E-Commerce", cat: "Web", img: imgShopFlow, tag: "E-Commerce", color: "#8B5CF6", description: "High-converting Shopify Plus storefront with custom checkout, A/B tested landing pages, and analytics dashboard." },
  { title: "TechPulse Campaign", cat: "Marketing", img: imgTechPulse, tag: "Marketing", color: "#10B981", description: "Multi-channel ad campaign across Facebook, Google & TikTok that generated 12x ROAS in 3 months." },
  { title: "CineVault Video", cat: "Design", img: imgCineVault, tag: "Production", color: "#F59E0B", description: "Corporate brand video series with motion graphics, voiceover, and YouTube optimization strategy." },
  { title: "RankBoost SEO", cat: "Marketing", img: imgRankBoost, tag: "Growth", color: "#EF4444", description: "Complete SEO overhaul that moved a SaaS product from page 5 to top 3 for 40+ competitive keywords." },
  { title: "MediCare Portal", cat: "Web", img: imgShopFlow, tag: "Healthcare", color: "#06B6D4", description: "Patient management portal with appointment scheduling, telehealth, and EHR integration." },
  { title: "FitTrack Mobile", cat: "Mobile", img: imgFinEdge, tag: "Health", color: "#8B5CF6", description: "Fitness tracking app with workout plans, nutrition logging, progress photos, and social features." },
  { title: "CloudDesk App", cat: "Web", img: imgTechPulse, tag: "SaaS", color: "#2563EB", description: "Project management SaaS with kanban boards, time tracking, invoicing, and team collaboration tools." },
];

export const PORTFOLIO_CATS = ["All", "Web", "Mobile", "Design", "Marketing"];

export const STATS = [
  { num: "200+", label: "Projects Delivered", value: 200, suffix: "+" },
  { num: "50+", label: "Happy Clients", value: 50, suffix: "+" },
  { num: "5", label: "Years Experience", value: 5, suffix: "" },
  { num: "99%", label: "Client Satisfaction", value: 99, suffix: "%" },
];

export const TEAM = [
  { name: "Ahmad Raza", role: "CEO & Lead Developer", initials: "AR", color: "#2563EB", socials: { linkedin: "#", twitter: "#", github: "#" } },
  { name: "Sara Khan", role: "Creative Director", initials: "SK", color: "#EC4899", socials: { linkedin: "#", dribbble: "#", behance: "#" } },
  { name: "Usman Ali", role: "Marketing Head", initials: "UA", color: "#10B981", socials: { linkedin: "#", twitter: "#" } },
  { name: "Fatima Malik", role: "UI/UX Designer", initials: "FM", color: "#8B5CF6", socials: { linkedin: "#", dribbble: "#", figma: "#" } },
  { name: "Bilal Ahmed", role: "Full-Stack Developer", initials: "BA", color: "#06B6D4", socials: { linkedin: "#", github: "#" } },
  { name: "Ayesha Tariq", role: "Video & Motion", initials: "AT", color: "#F59E0B", socials: { linkedin: "#", youtube: "#" } },
];

export const TESTIMONIALS = [
  { name: "Sarah Mitchell", role: "CEO, TechVenture", quote: "Stack Systems completely transformed our digital presence. Their team delivered a stunning mobile app that our users absolutely love. The attention to detail was remarkable.", rating: 5, color: "#2563EB" },
  { name: "James Rodriguez", role: "Founder, ShopFlow", quote: "Working with Stack Systems was an incredible experience. They took our vague idea and turned it into a beautiful, high-converting e-commerce platform in just 6 weeks.", rating: 5, color: "#8B5CF6" },
  { name: "Amina Khalid", role: "Marketing Director, NovaCorp", quote: "Their digital marketing campaigns consistently deliver results. We saw a 320% increase in organic traffic and our cost-per-lead dropped by 60%.", rating: 5, color: "#10B981" },
  { name: "David Chen", role: "CTO, CloudDesk", quote: "The development quality is top-notch. Stack Systems built our entire SaaS platform with clean architecture, comprehensive tests, and delivered ahead of schedule.", rating: 5, color: "#06B6D4" },
  { name: "Hira Naseem", role: "Owner, PureGlow Beauty", quote: "From logo design to social media content — Stack Systems handled everything. Our brand identity went from amateur to premium overnight. Highly recommend!", rating: 5, color: "#EC4899" },
];

export const WHY_CHOOSE_US = [
  { icon: "zap", title: "Lightning Fast Delivery", desc: "We ship MVPs in weeks, not months. Agile sprints keep momentum high.", color: "#F59E0B" },
  { icon: "award", title: "Award-Winning Quality", desc: "Every pixel is hand-crafted. We don't cut corners on design or code.", color: "#8B5CF6" },
  { icon: "trending_up", title: "Growth-Driven Strategy", desc: "We don't just build — we engineer solutions optimized for measurable growth.", color: "#10B981" },
  { icon: "users", title: "Dedicated Team", desc: "A committed team assigned to your project from day one to launch and beyond.", color: "#2563EB" },
];

export const PROCESS_STEPS = [
  { icon: "search", title: "Discovery", desc: "Deep-dive into your goals, audience, and competitors to define the roadmap.", color: "#2563EB" },
  { icon: "palette", title: "Design", desc: "Wireframes, prototypes, and pixel-perfect UI/UX crafted with your brand in mind.", color: "#EC4899" },
  { icon: "code", title: "Develop", desc: "Clean, scalable code built with modern frameworks and rigorous QA testing.", color: "#06B6D4" },
  { icon: "send", title: "Deliver", desc: "Launch, monitor, and iterate. We stay with you post-launch for ongoing support.", color: "#10B981" },
];

export const TECH_STACK = [
  { name: "React", color: "#61DAFB" },
  { name: "Next.js", color: "#fff" },
  { name: "Flutter", color: "#02569B" },
  { name: "Node.js", color: "#339933" },
  { name: "Figma", color: "#F24E1E" },
  { name: "Adobe CC", color: "#FF0000" },
  { name: "Shopify", color: "#96BF48" },
  { name: "WordPress", color: "#21759B" },
  { name: "Firebase", color: "#FFCA28" },
  { name: "AWS", color: "#FF9900" },
  { name: "SEMrush", color: "#FF642D" },
  { name: "Google Ads", color: "#4285F4" },
];

export const CLIENT_LOGOS = [
  "TechVenture", "NovaCorp", "ShopFlow", "CloudDesk", "PureGlow",
  "MediCare", "FitTrack", "EduPrime", "GreenLeaf", "UrbanBites",
];

export const COMPANY_TIMELINE = [
  { year: "2019", title: "Founded", desc: "Stack Systems launched with a 3-person team in Islamabad, focused on web development." },
  { year: "2020", title: "First 20 Clients", desc: "Expanded into mobile app development and graphic design. Delivered 30+ projects." },
  { year: "2021", title: "Digital Marketing Wing", desc: "Added full-service digital marketing — Facebook Ads, Google Ads, and SEO." },
  { year: "2022", title: "50+ Clients Milestone", desc: "Grew the team to 10+ members. Launched video editing and motion graphics services." },
  { year: "2023", title: "International Expansion", desc: "Started serving clients in the US, UK, and UAE. 150+ projects delivered." },
  { year: "2024", title: "Premium Agency Status", desc: "Recognized as one of Pakistan's top digital agencies. 200+ projects and growing." },
];

export const SERVICE_DETAIL = {
  "web-mobile": {
    title: "Web & Mobile App Development",
    tagline: "Scalable apps for the modern world",
    icon: "smartphone",
    color: "#2563EB",
    desc: "We craft high-performance web and mobile applications using React Native, Flutter, Next.js, and Node.js. From MVP to enterprise-scale, we ship products that users love.",
    features: ["React Native & Flutter", "Next.js & React", "Node.js & Express", "REST & GraphQL APIs", "App Store Publishing", "CI/CD & DevOps"],
    process: ["Discovery & Planning", "UI/UX Wireframing", "Agile Development", "QA & Testing", "Deployment", "Ongoing Support"],
  },
  "desktop": {
    title: "Desktop Applications",
    tagline: "Powerful software for every platform",
    icon: "monitor",
    color: "#06B6D4",
    desc: "We build robust desktop applications using Electron, .NET, and native technologies for Windows, macOS, and Linux.",
    features: ["Electron.js Apps", "Windows (.NET/WPF)", "macOS Native", "Cross-platform Support", "Offline Capability", "Auto-update Systems"],
    process: ["Requirements Analysis", "Architecture Design", "Core Development", "Performance Tuning", "Security Hardening", "Release & Updates"],
  },
  "websites": {
    title: "Static & Dynamic Websites",
    tagline: "Websites that convert & perform",
    icon: "globe",
    color: "#8B5CF6",
    desc: "From blazing-fast static sites to complex dynamic portals, we build websites that rank on Google and convert visitors.",
    features: ["Next.js / Astro Static", "WordPress & CMS", "Custom Portals", "Landing Pages", "E-Commerce (Shopify)", "Performance Optimization"],
    process: ["Goals & Sitemap", "Design Mockups", "Development", "Content Integration", "SEO Setup", "Launch & Monitoring"],
  },
  "design": {
    title: "Graphic Designing",
    tagline: "Visual stories that resonate",
    icon: "palette",
    color: "#EC4899",
    desc: "We create compelling brand identities, marketing materials, and UI/UX designs that make your brand unforgettable.",
    features: ["Logo & Brand Identity", "UI/UX Design", "Social Media Graphics", "Print Design", "Packaging Design", "Motion Graphics"],
    process: ["Brand Discovery", "Mood Board & Concepts", "Design Iterations", "Client Revisions", "Final Asset Delivery", "Brand Guidelines"],
  },
  "video": {
    title: "Video Editing",
    tagline: "Cinematic content that captivates",
    icon: "video",
    color: "#F59E0B",
    desc: "Professional video editing, color grading, motion graphics, and short-form content for all platforms.",
    features: ["Corporate Videos", "Social Media Reels", "Motion Graphics", "Color Grading", "Voiceover & Sound", "YouTube Optimization"],
    process: ["Brief & Storyboard", "Raw Footage Review", "Editing & Sync", "Color & Sound", "Motion Graphics", "Final Export"],
  },
  "marketing": {
    title: "Digital Marketing",
    tagline: "Ads that convert, growth that lasts",
    icon: "megaphone",
    color: "#10B981",
    desc: "Full-funnel digital marketing across all major platforms. Data-driven campaigns that maximize ROAS.",
    features: ["Facebook & Instagram Ads", "Google Ads (PPC)", "LinkedIn Campaigns", "TikTok Ads", "WhatsApp Marketing", "Analytics & Reporting"],
    process: ["Audience Research", "Campaign Strategy", "Creative Production", "Campaign Launch", "A/B Testing", "Optimization & Scale"],
  },
  "seo": {
    title: "SEO Services",
    tagline: "Rank higher, grow faster",
    icon: "search",
    color: "#EF4444",
    desc: "Comprehensive SEO solutions covering On-page, Off-page, and Technical SEO to dominate search engines.",
    features: ["Technical SEO Audit", "On-page Optimization", "Link Building", "Content Strategy", "Local SEO", "Monthly Reporting"],
    process: ["SEO Audit", "Keyword Research", "On-page Fixes", "Content Creation", "Link Outreach", "Rank Monitoring"],
  },
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const TYPEWRITER_WORDS = ["Web Apps", "Mobile Apps", "Digital Growth", "Creative Design"];
