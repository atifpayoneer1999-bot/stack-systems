import { useState, useEffect, useRef, useCallback } from "react";
import {
  TypewriterHeadline,
  AnimatedStats,
  TestimonialsSection,
  PortfolioLightbox,
  ContactInfoPanel,
} from "./missing-pieces";

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 20, className = "" }) => {
  const icons = {
    code: <><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></>,
    monitor: <><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></>,
    globe: <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
    palette: <><circle cx="13.5" cy="6.5" r=".5" /><circle cx="17.5" cy="10.5" r=".5" /><circle cx="8.5" cy="7.5" r=".5" /><circle cx="6.5" cy="12.5" r=".5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" /></>,
    video: <><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" /></>,
    megaphone: <><path d="M3 11l18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></>,
    search: <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
    arrow_right: <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>,
    arrow_left: <><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></>,
    menu: <><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>,
    x: <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>,
    sun: <><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></>,
    moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />,
    check: <polyline points="20 6 9 17 4 12" />,
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
    mail: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.64 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
    map_pin: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
    external_link: <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
    zap: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></>,
    trending_up: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></>,
    smartphone: <><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></>,
    layers: <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>,
    send: <><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></>,
    briefcase: <><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>,
    award: <><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" /></>,
    target: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>,
    clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
    chevron_down: <polyline points="6 9 12 15 18 9" />,
    sparkles: <><path d="M12 3L13.5 8.5L19 10L13.5 11.5L12 17L10.5 11.5L5 10L10.5 8.5L12 3Z" /><path d="M5 3L5.75 5.25L8 6L5.75 6.75L5 9L4.25 6.75L2 6L4.25 5.25L5 3Z" /><path d="M19 13L19.5 14.5L21 15L19.5 15.5L19 17L18.5 15.5L17 15L18.5 14.5L19 13Z" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {icons[name]}
    </svg>
  );
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const SERVICES = [
  { id: "web-mobile", icon: "smartphone", label: "Web & Mobile Apps", color: "#2563EB", desc: "Cross-platform apps built with React Native, Flutter & Next.js", short: "Apps" },
  { id: "desktop", icon: "monitor", label: "Desktop Applications", color: "#06B6D4", desc: "Powerful desktop software for Windows, macOS & Linux", short: "Desktop" },
  { id: "websites", icon: "globe", label: "Static & Dynamic Websites", color: "#8B5CF6", desc: "High-performance websites that convert visitors into clients", short: "Websites" },
  { id: "design", icon: "palette", label: "Graphic Designing", color: "#EC4899", desc: "Brand identity, UI/UX design & visual content creation", short: "Design" },
  { id: "video", icon: "video", label: "Video Editing", color: "#F59E0B", desc: "Cinematic video production, motion graphics & reels", short: "Video" },
  { id: "marketing", icon: "megaphone", label: "Digital Marketing", color: "#10B981", desc: "Facebook, LinkedIn, Google, Snapchat, WhatsApp & TikTok Ads", short: "Marketing" },
  { id: "seo", icon: "search", label: "SEO Services", color: "#EF4444", desc: "On-page, Off-page & Technical SEO to dominate search results", short: "SEO" },
];

const PORTFOLIO = [
  { title: "FinEdge Banking App", cat: "Web & Mobile Apps", img: "💳", tag: "Fintech", color: "#2563EB" },
  { title: "NovaBrand Identity", cat: "Graphic Designing", img: "🎨", tag: "Branding", color: "#EC4899" },
  { title: "ShopFlow E-Commerce", cat: "Dynamic Websites", img: "🛍️", tag: "E-Commerce", color: "#8B5CF6" },
  { title: "TechPulse Campaign", cat: "Digital Marketing", img: "📊", tag: "Marketing", color: "#10B981" },
  { title: "CineVault Video", cat: "Video Editing", img: "🎬", tag: "Production", color: "#F59E0B" },
  { title: "RankBoost SEO", cat: "SEO Services", img: "🚀", tag: "Growth", color: "#EF4444" },
];

const STATS = [
  { num: "150+", label: "Projects Delivered" },
  { num: "80+", label: "Happy Clients" },
  { num: "5+", label: "Years Experience" },
  { num: "15+", label: "Team Members" },
];

const TEAM = [
  { name: "Ahmad Raza", role: "CEO & Lead Developer", initials: "AR", color: "#2563EB" },
  { name: "Sara Khan", role: "Creative Director", initials: "SK", color: "#EC4899" },
  { name: "Usman Ali", role: "Marketing Head", initials: "UA", color: "#10B981" },
  { name: "Fatima Malik", role: "UI/UX Designer", initials: "FM", color: "#8B5CF6" },
];

const SERVICE_KEY_MAP = {"web-mobile":"development","desktop":"development","websites":"development","design":"design","video":"video","marketing":"marketing","seo":"seo"};

// ─── SERVICE PAGE DATA ────────────────────────────────────────────────────────
const SERVICE_PAGES = {
  development: {
    id:"development", title:"Development", headline:"We Build Powerful\nDigital Products", tagline:"Web · Mobile · Desktop — engineered for scale", color:"#2563EB", icon:"code",
    description:"From responsive web applications to native mobile apps and desktop software, we engineer robust digital products that perform flawlessly at scale.",
    subServices:[
      {title:"Web Applications",icon:"globe",desc:"React, Next.js & Node.js SPAs, dashboards, and portals",color:"#2563EB"},
      {title:"Mobile Applications",icon:"smartphone",desc:"React Native & Flutter cross-platform apps for iOS & Android",color:"#8B5CF6"},
      {title:"Desktop Applications",icon:"monitor",desc:"Electron & .NET apps for Windows, macOS & Linux",color:"#06B6D4"},
      {title:"Static Websites",icon:"layers",desc:"Blazing-fast Jamstack sites with Next.js, Astro & Hugo",color:"#10B981"},
      {title:"Dynamic Websites",icon:"zap",desc:"WordPress, Shopify & custom CMS-driven websites",color:"#F59E0B"},
    ],
    techStack:[{name:"React",color:"#61DAFB"},{name:"Next.js",color:"#ffffff"},{name:"Flutter",color:"#02569B"},{name:"Node.js",color:"#339933"},{name:"Python",color:"#3776AB"},{name:"Laravel",color:"#FF2D20"},{name:"TypeScript",color:"#3178C6"},{name:"Docker",color:"#2496ED"},{name:"AWS",color:"#FF9900"},{name:"Firebase",color:"#FFCA28"}],
    process:[{step:"Wireframe",icon:"layers",desc:"Map user flows, create wireframes and information architecture"},{step:"Design",icon:"palette",desc:"Craft pixel-perfect UI/UX in Figma with your brand system"},{step:"Code",icon:"code",desc:"Agile sprints with clean, tested, production-ready code"},{step:"Test",icon:"check",desc:"Comprehensive QA — unit tests, integration, and UAT"},{step:"Launch",icon:"send",desc:"Deploy to production with CI/CD, monitoring & support"}],
    whyUs:[{title:"Full-Stack Expertise",desc:"Frontend, backend, mobile, DevOps — we cover the entire stack.",icon:"layers"},{title:"Agile Delivery",desc:"Bi-weekly sprints, daily standups, and transparent progress tracking.",icon:"zap"},{title:"Scalable Architecture",desc:"Microservices, serverless, and cloud-native patterns built to grow.",icon:"trending_up"},{title:"Post-Launch Support",desc:"6 months of free maintenance, bug fixes, and feature updates.",icon:"target"}],
    pricing:[{tier:"Basic",price:"$1,500",period:"Starting from",features:["Single-page website","Responsive design","Contact form","3 revision rounds","1 month support"],color:"#06B6D4",popular:false},{tier:"Standard",price:"$5,000",period:"Starting from",features:["Multi-page web app","CMS integration","API development","User authentication","3 months support","SEO setup"],color:"#2563EB",popular:true},{tier:"Premium",price:"$15,000",period:"Starting from",features:["Enterprise application","Mobile + Web","Custom backend","Third-party integrations","6 months support","DevOps & CI/CD","Dedicated team"],color:"#8B5CF6",popular:false}],
    faqs:[{q:"What technologies do you use?",a:"We primarily use React, Next.js, and Node.js for web applications. For mobile, we use React Native and Flutter."},{q:"How long does a typical project take?",a:"A basic website takes 2-4 weeks. A standard web app takes 6-12 weeks. Enterprise applications can take 3-6 months."},{q:"Do you provide source code ownership?",a:"Absolutely. You own 100% of the source code, design files, and all intellectual property."},{q:"What about maintenance after launch?",a:"All plans include post-launch support. We also offer ongoing maintenance retainers."}],
    relatedServices:["design","seo"],
  },
  design: {
    id:"design", title:"Graphic Designing", headline:"Visual Stories\nThat Resonate", tagline:"Brands · UI/UX · Print · Motion — crafted with precision", color:"#EC4899", icon:"palette",
    description:"We create compelling visual identities that capture attention, communicate value, and make your brand unforgettable across every touchpoint.",
    subServices:[
      {title:"Brand Identity",icon:"award",desc:"Logo design, color systems, typography & brand guidelines",color:"#EC4899"},
      {title:"Logo Design",icon:"target",desc:"Unique, memorable logos that represent your brand essence",color:"#8B5CF6"},
      {title:"Social Media Kits",icon:"megaphone",desc:"Templates, covers, stories & post designs for all platforms",color:"#2563EB"},
      {title:"UI/UX Design",icon:"smartphone",desc:"User-centered interfaces for web and mobile applications",color:"#06B6D4"},
      {title:"Print Design",icon:"briefcase",desc:"Business cards, brochures, packaging & marketing collateral",color:"#F59E0B"},
    ],
    portfolio:[
      {title:"NovaBrand Identity",category:"Branding",emoji:"🎨",color:"#EC4899",desc:"Complete brand identity system including logo, color palette, and brand guidelines."},
      {title:"Zenith Logo Suite",category:"Logo Design",emoji:"✨",color:"#8B5CF6",desc:"Minimalist logo design with multiple variations for digital and print."},
      {title:"Pulse Social Kit",category:"Social Media",emoji:"📱",color:"#2563EB",desc:"30+ Instagram, Facebook, and LinkedIn post templates."},
      {title:"FinEdge Dashboard",category:"UI Design",emoji:"💻",color:"#06B6D4",desc:"Clean, data-rich dashboard interface design for a fintech platform."},
      {title:"EcoBloom Packaging",category:"Packaging",emoji:"📦",color:"#10B981",desc:"Sustainable product packaging design for an organic skincare brand."},
      {title:"Apex Motion Reel",category:"Motion Graphics",emoji:"🎬",color:"#F59E0B",desc:"Animated logo reveal and brand intro sequence."},
    ],
    techStack:[{name:"Figma",color:"#F24E1E"},{name:"Illustrator",color:"#FF9A00"},{name:"Photoshop",color:"#31A8FF"},{name:"After Effects",color:"#9999FF"},{name:"InDesign",color:"#FF3366"},{name:"Canva Pro",color:"#00C4CC"}],
    process:[{step:"Discovery",icon:"search",desc:"Understand your brand, audience, competitors & goals"},{step:"Mood Board",icon:"palette",desc:"Visual direction — colors, styles, references & inspiration"},{step:"Concepts",icon:"sparkles",desc:"3 unique design concepts presented for your review"},{step:"Refine",icon:"target",desc:"Iterate based on feedback until perfect"},{step:"Deliver",icon:"check",desc:"Final files in all formats + brand guidelines document"}],
    whyUs:[{title:"Creative Vision",desc:"Award-winning designers who push creative boundaries.",icon:"sparkles"},{title:"Brand Strategy",desc:"Design backed by research, strategy, and market understanding.",icon:"target"},{title:"Unlimited Revisions",desc:"We iterate until you are 100% satisfied with the result.",icon:"trending_up"},{title:"Complete Packages",desc:"From logo to full brand kit — everything your brand needs.",icon:"briefcase"}],
    pricing:[{tier:"Basic",price:"$500",period:"Starting from",features:["Logo design (3 concepts)","2 revision rounds","Business card design","Source files","Social media avatar"],color:"#EC4899",popular:false},{tier:"Standard",price:"$2,000",period:"Starting from",features:["Full brand identity","Logo + variations","Color & typography system","Social media kit","Brand guidelines PDF","Stationery design"],color:"#8B5CF6",popular:true},{tier:"Premium",price:"$5,000",period:"Starting from",features:["Complete brand package","UI/UX design","Motion graphics intro","Print collateral suite","Packaging design","Unlimited revisions"],color:"#2563EB",popular:false}],
    faqs:[{q:"How many logo concepts do you provide?",a:"We provide 3 unique logo concepts. You choose your favorite and we refine it."},{q:"What file formats do I receive?",a:"You get all source files (AI, PSD, Figma) plus exports in PNG, SVG, JPG, PDF."},{q:"Can you match our existing brand style?",a:"Absolutely. We can work within your existing brand guidelines or evolve your brand."},{q:"How long does a brand identity take?",a:"A logo alone takes 1-2 weeks. A full brand identity package typically takes 3-4 weeks."}],
    relatedServices:["video","web-mobile"],
  },
  video: {
    id:"video", title:"Video Editing", headline:"Cinematic Content\nThat Captivates", tagline:"Reels · YouTube · Ads · Motion Graphics — storytelling at its finest", color:"#F59E0B", icon:"video",
    description:"Professional video editing, color grading, motion graphics, and short-form content that tells your story visually and drives engagement.",
    subServices:[
      {title:"Social Media Reels",icon:"smartphone",desc:"TikTok, Instagram Reels & YouTube Shorts optimized for virality",color:"#EC4899"},
      {title:"YouTube Videos",icon:"video",desc:"Full production — editing, thumbnails, intros, outros & SEO",color:"#EF4444"},
      {title:"Ad Creatives",icon:"megaphone",desc:"High-converting video ads for Facebook, Google & TikTok",color:"#2563EB"},
      {title:"Motion Graphics",icon:"sparkles",desc:"Animated explainers, logo reveals, infographic videos",color:"#8B5CF6"},
      {title:"Corporate Videos",icon:"briefcase",desc:"Company profiles, testimonials, event coverage & training",color:"#06B6D4"},
    ],
    beforeAfter:[
      {label:"Color Grading",before:{gradient:"linear-gradient(135deg,#4a5568,#2d3748,#1a202c)",text:"RAW",bars:[40,55,35,50,30]},after:{gradient:"linear-gradient(135deg,#F59E0B,#EC4899,#8B5CF6)",text:"GRADED",bars:[85,70,90,75,95]}},
      {label:"Motion Graphics",before:{gradient:"linear-gradient(135deg,#374151,#1f2937,#111827)",text:"PLAIN",bars:[30,25,45,20,35]},after:{gradient:"linear-gradient(135deg,#2563EB,#06B6D4,#8B5CF6)",text:"ANIMATED",bars:[90,85,80,95,88]}},
    ],
    techStack:[{name:"Premiere Pro",color:"#9999FF"},{name:"After Effects",color:"#9999FF"},{name:"DaVinci Resolve",color:"#FF6B35"},{name:"Final Cut Pro",color:"#999999"},{name:"CapCut Pro",color:"#00F0FF"},{name:"Audition",color:"#00E4BB"}],
    process:[{step:"Brief",icon:"search",desc:"Understand the vision, audience, platform & style requirements"},{step:"Storyboard",icon:"layers",desc:"Script outline, shot list & visual plan"},{step:"Edit",icon:"video",desc:"Professional editing — cuts, transitions, pacing"},{step:"Color & Sound",icon:"palette",desc:"Cinematic color grading, sound mixing & music"},{step:"Deliver",icon:"send",desc:"Export in all formats, platform-optimized"}],
    whyUs:[{title:"Cinematic Quality",desc:"Hollywood-grade color grading and professional editing.",icon:"award"},{title:"Platform Optimized",desc:"Videos tailored for each platform — aspect ratio, length, hooks.",icon:"smartphone"},{title:"Fast Turnaround",desc:"Reels in 24-48 hours. Full videos in 5-7 business days.",icon:"zap"},{title:"Engagement Focused",desc:"Editing techniques proven to boost retention.",icon:"trending_up"}],
    pricing:[{tier:"Basic",price:"$200",period:"Per video",features:["Social media reel (30-60s)","Basic cuts & transitions","Background music","Text overlays","1 revision round"],color:"#F59E0B",popular:false},{tier:"Standard",price:"$800",period:"Per video",features:["YouTube video (5-15 min)","Professional editing","Color grading","Motion graphics","Sound design","Thumbnail design"],color:"#EC4899",popular:true},{tier:"Premium",price:"$2,500",period:"Per project",features:["Full video campaign","Multiple formats","Advanced motion graphics","Voiceover recording","Licensed music","Unlimited revisions"],color:"#8B5CF6",popular:false}],
    faqs:[{q:"What video formats do you deliver?",a:"We deliver in MP4, MOV, and any platform-specific format you need."},{q:"How fast can you deliver a reel?",a:"Reels can be delivered within 24-48 hours. Longer videos take 5-7 business days."},{q:"Can you do monthly video editing?",a:"Yes! We offer monthly retainer packages for consistent content."},{q:"Do you handle music licensing?",a:"Yes, we use royalty-free music libraries and can handle commercial licensing."}],
    relatedServices:["design","marketing"],
  },
  marketing: {
    id:"marketing", title:"Digital Marketing", headline:"Ads That Convert,\nGrowth That Lasts", tagline:"Paid Ads · Content · Social · Analytics — data-driven growth", color:"#10B981", icon:"megaphone",
    description:"Full-funnel digital marketing across Facebook, Instagram, LinkedIn, Google, TikTok, Snapchat, and WhatsApp. Data-driven campaigns that maximize ROAS.",
    subServices:[
      {title:"Paid Advertising",icon:"trending_up",desc:"Facebook, Google, TikTok, LinkedIn & Snapchat ad campaigns",color:"#2563EB"},
      {title:"Content Strategy",icon:"layers",desc:"Content calendars, copywriting & visual content production",color:"#EC4899"},
      {title:"Community Management",icon:"users",desc:"Social media management, engagement & brand voice building",color:"#8B5CF6"},
      {title:"Analytics & Reporting",icon:"trending_up",desc:"Data dashboards, conversion tracking & performance insights",color:"#F59E0B"},
      {title:"WhatsApp Marketing",icon:"phone",desc:"Broadcast campaigns, chatbots & customer engagement flows",color:"#25D366"},
    ],
    techStack:[{name:"Meta Ads",color:"#1877F2"},{name:"Google Ads",color:"#4285F4"},{name:"TikTok Ads",color:"#EE1D52"},{name:"Mailchimp",color:"#FFE01B"},{name:"HubSpot",color:"#FF7A59"},{name:"Google Analytics",color:"#E37400"},{name:"Hotjar",color:"#FD3A5C"}],
    process:[{step:"Research",icon:"search",desc:"Audience analysis, competitor research & market mapping"},{step:"Strategy",icon:"target",desc:"Campaign goals, funnel design, budget allocation & KPIs"},{step:"Create",icon:"palette",desc:"Ad creatives, copy, landing pages & tracking setup"},{step:"Launch",icon:"send",desc:"Campaign deployment with proper targeting & optimization"},{step:"Optimize",icon:"trending_up",desc:"A/B testing, audience refinement & ROAS improvement"}],
    whyUs:[{title:"Data-Driven",desc:"Every decision backed by analytics, not guesswork.",icon:"trending_up"},{title:"Multi-Platform",desc:"Unified campaigns across Facebook, Google, TikTok & more.",icon:"globe"},{title:"ROI Focused",desc:"We optimize for conversions and revenue, not vanity metrics.",icon:"target"},{title:"Transparent Reporting",desc:"Weekly reports with clear metrics, insights & next steps.",icon:"award"}],
    pricing:[{tier:"Basic",price:"$800",period:"/month",features:["1 platform management","Ad campaign setup","4 ad creatives/month","Monthly reporting","Budget up to $1,000/mo"],color:"#10B981",popular:false},{tier:"Standard",price:"$2,500",period:"/month",features:["3 platform management","Full funnel campaigns","12 ad creatives/month","A/B testing","Bi-weekly reporting","Landing page design"],color:"#2563EB",popular:true},{tier:"Premium",price:"$6,000",period:"/month",features:["All platforms managed","Unlimited ad creatives","Video ad production","Email marketing","Weekly strategy calls","Dedicated account manager"],color:"#8B5CF6",popular:false}],
    faqs:[{q:"Which platforms do you advertise on?",a:"We run campaigns on Facebook, Instagram, LinkedIn, Google, TikTok, Snapchat, and WhatsApp."},{q:"What is your minimum ad budget?",a:"We recommend a minimum of $500/month in ad spend."},{q:"How quickly will I see results?",a:"Initial results appear within 1-2 weeks. Optimal performance comes after 4-6 weeks."},{q:"Do you create the ad content?",a:"Yes! Our team creates ad copy, images, and videos."}],
    relatedServices:["seo","design"],
  },
  seo: {
    id:"seo", title:"SEO Services", headline:"Rank Higher,\nGrow Faster", tagline:"On-Page · Off-Page · Technical SEO — dominate search results", color:"#EF4444", icon:"search",
    description:"Comprehensive SEO solutions covering On-page, Off-page, and Technical SEO. We audit, optimize, and build authority to dominate search engines.",
    subServices:[
      {title:"On-Page SEO",icon:"code",desc:"Meta tags, headings, content optimization & internal linking",color:"#2563EB"},
      {title:"Off-Page SEO",icon:"external_link",desc:"Link building, guest posting, PR & domain authority growth",color:"#10B981"},
      {title:"Technical SEO",icon:"monitor",desc:"Site speed, crawlability, schema markup & Core Web Vitals",color:"#F59E0B"},
      {title:"Local SEO",icon:"map_pin",desc:"Google Business Profile, local citations & map pack rankings",color:"#EC4899"},
      {title:"Content Strategy",icon:"layers",desc:"Keyword-driven blog posts, pillar pages & topical authority",color:"#8B5CF6"},
    ],
    pillars:[
      {name:"On-Page SEO",desc:"Optimize every page element — titles, headings, content, images.",icon:"code",color:"#2563EB",items:["Title & Meta Tags","Header Structure","Content Optimization","Image Alt Text","Internal Linking","Schema Markup"]},
      {name:"Off-Page SEO",desc:"Build real authority through ethical link building and digital PR.",icon:"external_link",color:"#10B981",items:["Guest Posting","Link Building","Brand Mentions","Social Signals","Forum Outreach","Influencer Collab"]},
      {name:"Technical SEO",desc:"Ensure search engines can crawl, index, and rank your site.",icon:"monitor",color:"#F59E0B",items:["Site Speed","Core Web Vitals","Crawl Budget","XML Sitemaps","HTTPS Migration","Mobile-First"]},
    ],
    techStack:[{name:"SEMrush",color:"#FF642D"},{name:"Ahrefs",color:"#2563EB"},{name:"Google SC",color:"#4285F4"},{name:"Screaming Frog",color:"#73C41D"},{name:"Moz",color:"#1DA1F2"},{name:"Surfer SEO",color:"#29B6F6"},{name:"GA4",color:"#E37400"}],
    process:[{step:"Audit",icon:"search",desc:"Full technical SEO audit & competitor analysis"},{step:"Research",icon:"target",desc:"Keyword research, search intent analysis & content gaps"},{step:"Optimize",icon:"code",desc:"On-page fixes, content optimization & technical improvements"},{step:"Build",icon:"external_link",desc:"Link building, content creation & authority development"},{step:"Monitor",icon:"trending_up",desc:"Rank tracking, traffic analysis & continuous optimization"}],
    whyUs:[{title:"White-Hat Only",desc:"Ethical, sustainable SEO that builds lasting authority.",icon:"award"},{title:"Data-Driven",desc:"Every action backed by keyword data and analytics.",icon:"trending_up"},{title:"Proven Results",desc:"Average 200% traffic increase within 6 months.",icon:"zap"},{title:"Monthly Reporting",desc:"Transparent rank tracking, traffic reports & ROI analysis.",icon:"target"}],
    pricing:[{tier:"Basic",price:"$600",period:"/month",features:["SEO audit","10 keyword targets","On-page optimization","Google Business setup","Monthly rank report"],color:"#EF4444",popular:false},{tier:"Standard",price:"$1,500",period:"/month",features:["25 keyword targets","On-page + Off-page SEO","4 blog posts/month","Link building (5/mo)","Technical SEO fixes","Bi-weekly reporting"],color:"#2563EB",popular:true},{tier:"Premium",price:"$4,000",period:"/month",features:["50+ keyword targets","Full SEO management","8 blog posts/month","Link building (15/mo)","Content strategy","Weekly reporting","Dedicated SEO manager"],color:"#8B5CF6",popular:false}],
    faqs:[{q:"How long does SEO take to show results?",a:"Initial improvements in 3-4 months, significant results in 6-12 months."},{q:"Do you guarantee first page rankings?",a:"No one can honestly guarantee rankings. We guarantee clear improvement through proven methods."},{q:"What is your link building approach?",a:"White-hat: guest posts, digital PR, broken link building, and content-driven outreach."},{q:"Do you provide content writing?",a:"Yes! SEO content writers create keyword-optimized blog posts and pillar content."}],
    relatedServices:["marketing","web-mobile"],
  },
};

// ─── HERO BACKGROUNDS ─────────────────────────────────────────────────────────
const CodeRainBg = () => { const ref = useRef(null); useEffect(() => { const c = ref.current; if (!c) return; const ctx = c.getContext("2d"); let w=c.width=c.parentElement.offsetWidth, h=c.height=c.parentElement.offsetHeight; const cols=Math.floor(w/18), drops=Array(cols).fill(1), chars="const function return import export async await => {} () [] <> React Next.js Flutter Node".split(""); let raf; const draw=()=>{ctx.fillStyle="rgba(10,15,44,0.08)";ctx.fillRect(0,0,w,h);ctx.font="13px monospace";for(let i=0;i<drops.length;i++){ctx.fillStyle=`rgba(37,99,235,${Math.random()*0.5+0.1})`;ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*18,drops[i]*18);if(drops[i]*18>h&&Math.random()>0.975)drops[i]=0;drops[i]++;}raf=requestAnimationFrame(draw);}; draw(); return()=>cancelAnimationFrame(raf);},[]); return <canvas ref={ref} style={{position:"absolute",inset:0,opacity:0.6,pointerEvents:"none"}}/>; };
const MorphBlobsBg = () => { const [t, setT] = useState(0); useEffect(() => { const id = setInterval(() => setT(p => p + 1), 50); return () => clearInterval(id); }, []); const blobs = [{color:"#EC4899",s:350,t:"10%",l:"60%"},{color:"#8B5CF6",s:280,t:"50%",l:"20%"},{color:"#2563EB",s:220,t:"30%",l:"75%"},{color:"#06B6D4",s:180,t:"70%",l:"50%"}]; return <div style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"}}>{blobs.map((b,i)=><div key={i} style={{position:"absolute",width:b.s,height:b.s,top:b.t,left:b.l,background:`radial-gradient(circle,${b.color}20 0%,transparent 70%)`,filter:"blur(40px)",borderRadius:`${30+Math.sin(t*0.02+i)*20}% ${70-Math.sin(t*0.02+i)*20}% ${50+Math.cos(t*0.03+i)*20}% ${50-Math.cos(t*0.03+i)*20}%`,transform:`translate(${Math.sin(t*0.01+i)*30}px,${Math.cos(t*0.01+i)*20}px)`,transition:"border-radius 0.5s ease"}}/>)}</div>; };
const FilmGrainBg = () => { const ref = useRef(null); useEffect(() => { const c = ref.current; if(!c) return; const ctx = c.getContext("2d"); c.width=200; c.height=200; let raf; const draw=()=>{const d=ctx.createImageData(200,200);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*40;d.data[i]=v;d.data[i+1]=v;d.data[i+2]=v;d.data[i+3]=30;}ctx.putImageData(d,0,0);raf=requestAnimationFrame(draw);}; draw(); return()=>cancelAnimationFrame(raf);},[]); return <div style={{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden"}}><canvas ref={ref} style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0.5,imageRendering:"pixelated"}}/><div style={{position:"absolute",top:0,left:0,right:0,height:40,background:"linear-gradient(to bottom,rgba(0,0,0,0.4),transparent)"}}/><div style={{position:"absolute",bottom:0,left:0,right:0,height:40,background:"linear-gradient(to top,rgba(0,0,0,0.4),transparent)"}}/><div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(245,158,11,0.08),rgba(139,92,246,0.06))"}}/></div>; };
const OrbitingIconsBg = () => { const [rot, setRot] = useState(0); useEffect(() => { const id = setInterval(() => setRot(r => r + 0.5), 30); return () => clearInterval(id); }, []); const platforms=[{n:"FB",c:"#1877F2",o:140,s:0},{n:"IG",c:"#E4405F",o:140,s:51},{n:"LI",c:"#0A66C2",o:140,s:103},{n:"G",c:"#4285F4",o:200,s:30},{n:"TT",c:"#EE1D52",o:200,s:102},{n:"SC",c:"#FFFC00",o:200,s:174},{n:"WA",c:"#25D366",o:200,s:246}]; return <div style={{position:"absolute",right:"8%",top:"50%",transform:"translateY(-50%)",width:420,height:420,pointerEvents:"none"}}><div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:64,height:64,borderRadius:"50%",background:"linear-gradient(135deg,#10B981,#06B6D4)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 40px rgba(16,185,129,0.3)"}}><Icon name="trending_up" size={28}/></div><div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:280,height:280,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.06)"}}/><div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:400,height:400,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.04)"}}/>{platforms.map((p,i)=>{const angle=((rot+(p.s*(360/7)))/180)*Math.PI;const x=Math.cos(angle)*p.o;const y=Math.sin(angle)*p.o;return <div key={i} style={{position:"absolute",top:"50%",left:"50%",transform:`translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,width:36,height:36,borderRadius:"50%",background:p.c,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#fff",boxShadow:`0 0 16px ${p.c}50`}}>{p.n}</div>;})}</div>; };
const RankingsBg = () => { const results=[{rank:1,width:"92%"},{rank:2,width:"80%"},{rank:3,width:"72%"},{rank:4,width:"65%"},{rank:5,width:"58%"}]; return <div style={{position:"absolute",right:"6%",top:"50%",transform:"translateY(-50%)",width:320,pointerEvents:"none",opacity:0.5}}>{results.map((r,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}><div style={{width:28,height:28,borderRadius:6,background:i===0?"rgba(239,68,68,0.2)":"rgba(255,255,255,0.04)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:i===0?"#EF4444":"rgba(255,255,255,0.3)",border:i===0?"1px solid rgba(239,68,68,0.3)":"1px solid rgba(255,255,255,0.06)"}}>{r.rank}</div><div style={{flex:1,height:8,background:"rgba(255,255,255,0.04)",borderRadius:4,overflow:"hidden"}}><div style={{height:"100%",width:r.width,background:i===0?"linear-gradient(90deg,#EF4444,#F59E0B)":`rgba(255,255,255,${0.15-i*0.025})`,borderRadius:4}}/></div>{i===0&&<div style={{color:"#10B981",fontSize:12,fontWeight:800}}>▲</div>}</div>)}</div>; };
const HERO_BGS = {development:CodeRainBg,design:MorphBlobsBg,video:FilmGrainBg,marketing:OrbitingIconsBg,seo:RankingsBg};

// ─── PROCESS STEPPER ──────────────────────────────────────────────────────────
const ProcessStepper = ({steps,color,darkMode}) => {
  const [active, setActive] = useState(0);
  useEffect(() => { const id = setInterval(() => setActive(p => (p+1) % steps.length), 3000); return () => clearInterval(id); }, [steps.length]);
  const c = darkMode;
  return <div><div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:0,marginBottom:48,overflowX:"auto",padding:"0 16px"}}>{steps.map((s,i) => <div key={s.step} style={{display:"flex",alignItems:"center"}}><div onClick={()=>setActive(i)} style={{width:72,height:72,borderRadius:"50%",cursor:"pointer",background:active===i?`linear-gradient(135deg,${color},${color}bb)`:c?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.04)",border:`2px solid ${active===i?color:c?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.08)"}`,display:"flex",alignItems:"center",justifyContent:"center",color:active===i?"#fff":c?"rgba(255,255,255,0.4)":"rgba(10,15,44,0.4)",transition:"all 0.4s ease",flexShrink:0,transform:active===i?"scale(1.1)":"scale(1)"}}><Icon name={s.icon} size={22}/></div>{i<steps.length-1 && <div style={{width:60,height:2,background:c?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",position:"relative",flexShrink:0}}><div style={{height:"100%",width:active>i?"100%":"0%",background:color,borderRadius:2,transition:"width 0.5s"}}/></div>}</div>)}</div><div style={{textAlign:"center",maxWidth:500,margin:"0 auto"}}><div style={{fontSize:13,fontWeight:700,color,letterSpacing:"1px",textTransform:"uppercase",marginBottom:8}}>Step {active+1}</div><h3 style={{fontFamily:"'Syne', sans-serif",fontWeight:800,fontSize:24,color:c?"#fff":"#0A0F2C",marginBottom:12}}>{steps[active].step}</h3><p style={{fontSize:15,color:c?"rgba(255,255,255,0.6)":"rgba(10,15,44,0.6)",lineHeight:1.7}}>{steps[active].desc}</p></div></div>;
};

// ─── PRICING CARDS ────────────────────────────────────────────────────────────
const PricingCards = ({pricing,darkMode,setPage}) => <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24,alignItems:"stretch"}} className="stats-grid">{pricing.map(plan => <div key={plan.tier} style={{position:"relative",height:"100%",background:darkMode?"rgba(255,255,255,0.03)":"rgba(255,255,255,0.85)",backdropFilter:"blur(20px)",border:`${plan.popular?"2":"1"}px solid ${plan.popular?plan.color:darkMode?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.06)"}`,borderRadius:20,padding:32,display:"flex",flexDirection:"column",transform:plan.popular?"scale(1.05)":"none",boxShadow:plan.popular?`0 20px 60px ${plan.color}20`:"none",zIndex:plan.popular?2:1}}>{plan.popular && <div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",background:`linear-gradient(135deg,${plan.color},${plan.color}cc)`,padding:"4px 20px",borderRadius:100,fontSize:11,fontWeight:700,color:"#fff",letterSpacing:"1px",textTransform:"uppercase"}}>Most Popular</div>}<div style={{fontSize:13,fontWeight:700,color:plan.color,letterSpacing:"1px",textTransform:"uppercase",marginBottom:8}}>{plan.tier}</div><div style={{fontSize:42,fontWeight:900,fontFamily:"'Syne', sans-serif",color:darkMode?"#fff":"#0A0F2C",marginBottom:4}}>{plan.price}</div><div style={{fontSize:13,color:darkMode?"rgba(255,255,255,0.4)":"rgba(10,15,44,0.4)",marginBottom:28}}>{plan.period}</div><div style={{flex:1,display:"flex",flexDirection:"column",gap:12,marginBottom:28}}>{plan.features.map(f => <div key={f} style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:20,height:20,borderRadius:"50%",background:`${plan.color}15`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name="check" size={11} style={{color:plan.color}}/></div><span style={{fontSize:14,color:darkMode?"rgba(255,255,255,0.7)":"rgba(10,15,44,0.7)"}}>{f}</span></div>)}</div><button onClick={()=>setPage("contact")} data-hover style={{background:plan.popular?`linear-gradient(135deg,${plan.color},${plan.color}cc)`:"transparent",border:plan.popular?"none":`1px solid ${plan.color}50`,padding:"14px",borderRadius:12,color:plan.popular?"#fff":plan.color,fontWeight:700,fontSize:15,width:"100%",cursor:"pointer",boxShadow:plan.popular?`0 8px 24px ${plan.color}30`:"none"}}>Get Started</button></div>)}</div>;

// ─── FAQ ACCORDION ────────────────────────────────────────────────────────────
const FAQAccordion = ({faqs,color,darkMode}) => { const [open, setOpen] = useState(null); return <div style={{display:"flex",flexDirection:"column",gap:12,maxWidth:800}}>{faqs.map((f,i) => <GlassCard key={i} darkMode={darkMode} hover={false} onClick={()=>setOpen(open===i?null:i)} style={{padding:0,cursor:"pointer",overflow:"hidden"}}><div style={{padding:"20px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:16}}><span style={{fontWeight:700,fontSize:15,color:darkMode?"#fff":"#0A0F2C",flex:1}}>{f.q}</span><div style={{color,flexShrink:0,transform:open===i?"rotate(180deg)":"rotate(0)",transition:"transform 0.3s"}}><Icon name="chevron_down" size={18}/></div></div>{open===i && <div style={{padding:"0 24px 20px",fontSize:14,color:darkMode?"rgba(255,255,255,0.6)":"rgba(10,15,44,0.6)",lineHeight:1.8,borderTop:`1px solid ${darkMode?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)"}`,paddingTop:16}}>{f.a}</div>}</GlassCard>)}</div>; };

// ─── BEFORE/AFTER SLIDER ──────────────────────────────────────────────────────
const BeforeAfterSlider = ({items,darkMode}) => { const [idx,setIdx] = useState(0); const [pos,setPos] = useState(50); const ref = useRef(null); const dragging = useRef(false); const handleMove = (clientX) => { if(!ref.current) return; const r=ref.current.getBoundingClientRect(); setPos(Math.max(2,Math.min(98,((clientX-r.left)/r.width)*100))); }; useEffect(()=>{const up=()=>{dragging.current=false;};window.addEventListener("mouseup",up);return()=>window.removeEventListener("mouseup",up);},[]);const item=items[idx]; const c=darkMode;return <div><div style={{display:"flex",gap:12,marginBottom:32,justifyContent:"center"}}>{items.map((it,i)=><button key={it.label} onClick={()=>{setIdx(i);setPos(50);}} style={{padding:"10px 24px",borderRadius:100,fontWeight:700,fontSize:14,cursor:"pointer",border:"none",background:idx===i?"linear-gradient(135deg,#F59E0B,#EC4899)":c?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.05)",color:idx===i?"#fff":c?"rgba(255,255,255,0.6)":"rgba(10,15,44,0.6)",transition:"all 0.3s",fontFamily:"inherit"}}>{it.label}</button>)}</div><div ref={ref} onMouseMove={e=>{if(dragging.current)handleMove(e.clientX);}} onTouchMove={e=>handleMove(e.touches[0].clientX)} style={{position:"relative",maxWidth:800,margin:"0 auto",borderRadius:20,overflow:"hidden",height:380,userSelect:"none",border:`1px solid ${c?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.06)"}`,boxShadow:c?"0 20px 60px rgba(0,0,0,0.5)":"0 20px 60px rgba(0,0,0,0.1)"}}><div style={{position:"absolute",inset:0,background:item.after.gradient}}><div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:16}}><div style={{fontSize:14,fontWeight:800,letterSpacing:"3px",color:"rgba(255,255,255,0.9)",textTransform:"uppercase"}}>{item.after.text}</div><div style={{display:"flex",gap:8,alignItems:"flex-end",height:100}}>{item.after.bars.map((h,i)=><div key={i} style={{width:32,height:`${h}%`,background:"rgba(255,255,255,0.3)",borderRadius:6}}/>)}</div><div style={{fontSize:12,color:"rgba(255,255,255,0.6)",fontWeight:600}}>AFTER</div></div></div><div style={{position:"absolute",inset:0,background:item.before.gradient,clipPath:`inset(0 ${100-pos}% 0 0)`}}><div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:16}}><div style={{fontSize:14,fontWeight:800,letterSpacing:"3px",color:"rgba(255,255,255,0.5)",textTransform:"uppercase"}}>{item.before.text}</div><div style={{display:"flex",gap:8,alignItems:"flex-end",height:100}}>{item.before.bars.map((h,i)=><div key={i} style={{width:32,height:`${h}%`,background:"rgba(255,255,255,0.15)",borderRadius:6}}/>)}</div><div style={{fontSize:12,color:"rgba(255,255,255,0.4)",fontWeight:600}}>BEFORE</div></div></div><div onMouseDown={()=>{dragging.current=true;}} onTouchStart={()=>{dragging.current=true;}} style={{position:"absolute",top:0,bottom:0,left:`${pos}%`,transform:"translateX(-50%)",width:4,background:"#fff",cursor:"ew-resize",zIndex:10,boxShadow:"0 0 20px rgba(0,0,0,0.4)"}}><div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:44,height:44,borderRadius:"50%",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 20px rgba(0,0,0,0.3)"}}><div style={{display:"flex",gap:4}}><div style={{width:2,height:16,background:"#333",borderRadius:2}}/><div style={{width:2,height:16,background:"#333",borderRadius:2}}/></div></div></div><div style={{position:"absolute",top:16,left:20,fontSize:11,fontWeight:700,letterSpacing:"2px",color:"rgba(255,255,255,0.4)",textTransform:"uppercase",zIndex:5}}>Before</div><div style={{position:"absolute",top:16,right:20,fontSize:11,fontWeight:700,letterSpacing:"2px",color:"rgba(255,255,255,0.7)",textTransform:"uppercase",zIndex:5}}>After</div></div><p style={{textAlign:"center",marginTop:20,fontSize:13,color:c?"rgba(255,255,255,0.4)":"rgba(10,15,44,0.4)",fontStyle:"italic"}}>← Drag the slider to compare →</p></div>; };

// ─── PORTFOLIO SHOWCASE ───────────────────────────────────────────────────────
const PortfolioShowcase = ({items,darkMode}) => { const [filter, setFilter] = useState("All"); const cats = ["All", ...new Set(items.map(i=>i.category))]; const filtered = filter==="All"?items:items.filter(i=>i.category===filter); const c = darkMode; return <div><div style={{display:"flex",gap:8,marginBottom:40,flexWrap:"wrap"}}>{cats.map(cat=><button key={cat} onClick={()=>setFilter(cat)} style={{padding:"8px 20px",borderRadius:100,fontWeight:600,fontSize:13,cursor:"pointer",border:"none",background:filter===cat?"linear-gradient(135deg,#EC4899,#8B5CF6)":c?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.05)",color:filter===cat?"#fff":c?"rgba(255,255,255,0.6)":"rgba(10,15,44,0.6)",transition:"all 0.3s",fontFamily:"inherit"}}>{cat}</button>)}</div><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))",gap:20}}>{filtered.map(item=><GlassCard key={item.title} darkMode={c} style={{padding:0,overflow:"hidden"}}><div style={{height:200,background:`linear-gradient(135deg,${item.color}25,${item.color}50)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:64,position:"relative"}}>{item.emoji}<div style={{position:"absolute",top:14,right:14,background:item.color,borderRadius:100,padding:"4px 14px"}}><span style={{fontSize:11,fontWeight:700,color:"#fff"}}>{item.category}</span></div></div><div style={{padding:24}}><h3 style={{fontWeight:800,fontSize:17,fontFamily:"'Syne', sans-serif",color:c?"#fff":"#0A0F2C",marginBottom:8,letterSpacing:"-0.5px"}}>{item.title}</h3><p style={{fontSize:13,color:c?"rgba(255,255,255,0.5)":"rgba(10,15,44,0.55)",lineHeight:1.7}}>{item.desc}</p></div></GlassCard>)}</div></div>; };

// ─── FULL SERVICE PAGE ────────────────────────────────────────────────────────
const ServicePage = ({ serviceKey, darkMode, setPage }) => {
  const data = SERVICE_PAGES[serviceKey];
  if (!data) return null;
  const HeroBg = HERO_BGS[serviceKey];
  const c = darkMode;
  const related = (data.relatedServices||[]).map(id => SERVICES.find(s=>s.id===id)).filter(Boolean);
  return (
    <div style={{ paddingTop: 80 }}>
      {/* HERO */}
      <section style={{ padding: "80px 40px 80px", background: c ? "#070B1F" : "#EEF2FF", position: "relative", overflow: "hidden", minHeight: 460 }}>
        {HeroBg && <HeroBg />}
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${c?"rgba(37,99,235,0.03)":"rgba(37,99,235,0.02)"} 1px,transparent 1px),linear-gradient(90deg,${c?"rgba(37,99,235,0.03)":"rgba(37,99,235,0.02)"} 1px,transparent 1px)`, backgroundSize: "60px 60px", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <button onClick={() => setPage("services")} data-hover style={{ background: "none", border: "none", cursor: "pointer", color: c ? "rgba(255,255,255,0.55)" : "rgba(10,15,44,0.55)", display: "flex", alignItems: "center", gap: 6, fontSize: 14, marginBottom: 32, fontFamily: "inherit" }}><Icon name="arrow_left" size={16} /> All Services</button>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: `${data.color}18`, border: `1px solid ${data.color}35`, display: "flex", alignItems: "center", justifyContent: "center", color: data.color, marginBottom: 24 }}><Icon name={data.icon} size={30} /></div>
          <h1 style={{ fontSize: "clamp(36px,5vw,68px)", fontWeight: 900, fontFamily: "'Syne', sans-serif", color: c ? "#fff" : "#0A0F2C", letterSpacing: "-2px", lineHeight: 1.05, marginBottom: 16, whiteSpace: "pre-line", maxWidth: 600 }}>{data.headline}</h1>
          <p style={{ fontSize: 17, color: data.color, fontWeight: 600, marginBottom: 24 }}>{data.tagline}</p>
          <p style={{ fontSize: 16, color: c ? "rgba(255,255,255,0.6)" : "rgba(10,15,44,0.6)", maxWidth: 560, lineHeight: 1.8, marginBottom: 32 }}>{data.description}</p>
          <button onClick={() => setPage("contact")} data-hover style={{ background: `linear-gradient(135deg,${data.color},${data.color}cc)`, border: "none", cursor: "pointer", padding: "14px 28px", borderRadius: 10, color: "#fff", fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center", gap: 8, boxShadow: `0 8px 32px ${data.color}40` }}>Start a Project <Icon name="arrow_right" size={18} /></button>
        </div>
      </section>
      {/* SUB-SERVICES */}
      <Section darkMode={c}><SectionTag label={`${data.title} Services`} darkMode={c} /><SectionTitle darkMode={c}>What We <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Offer</span></SectionTitle><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20, marginTop: 40 }}>{data.subServices.map(sub => <GlassCard key={sub.title} darkMode={c} style={{ padding: 28 }}><div style={{ width: 48, height: 48, borderRadius: 14, background: `${sub.color}18`, border: `1px solid ${sub.color}30`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, color: sub.color }}><Icon name={sub.icon} size={22} /></div><h3 style={{ fontWeight: 800, fontSize: 16, fontFamily: "'Syne', sans-serif", color: c ? "#fff" : "#0A0F2C", marginBottom: 8 }}>{sub.title}</h3><p style={{ fontSize: 13, color: c ? "rgba(255,255,255,0.5)" : "rgba(10,15,44,0.55)", lineHeight: 1.7 }}>{sub.desc}</p></GlassCard>)}</div></Section>
      {/* PORTFOLIO (Design) */}
      {data.portfolio && <Section darkMode={c} style={{ background: c ? "#070B1F" : "#EEF2FF" }}><SectionTag label="Portfolio" darkMode={c} /><SectionTitle darkMode={c}>Our Design <span style={{ background: "linear-gradient(135deg,#EC4899,#8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Showcase</span></SectionTitle><p style={{ color: c ? "rgba(255,255,255,0.55)" : "rgba(10,15,44,0.55)", fontSize: 16, maxWidth: 480, marginBottom: 40, lineHeight: 1.8 }}>A curated selection of our finest design work.</p><PortfolioShowcase items={data.portfolio} darkMode={c} /></Section>}
      {/* BEFORE/AFTER (Video) */}
      {data.beforeAfter && <Section darkMode={c} style={{ background: c ? "#070B1F" : "#EEF2FF" }}><SectionTag label="Before & After" darkMode={c} /><SectionTitle darkMode={c}>See the <span style={{ background: "linear-gradient(135deg,#F59E0B,#EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Transformation</span></SectionTitle><p style={{ color: c ? "rgba(255,255,255,0.55)" : "rgba(10,15,44,0.55)", fontSize: 16, maxWidth: 480, marginBottom: 40, lineHeight: 1.8 }}>Drag the slider to compare raw footage with our professional editing.</p><BeforeAfterSlider items={data.beforeAfter} darkMode={c} /></Section>}
      {/* SEO PILLARS */}
      {data.pillars && <Section darkMode={c} style={{ background: c ? "#070B1F" : "#EEF2FF" }}><SectionTag label="Three Pillars" darkMode={c} /><SectionTitle darkMode={c}>The Foundation of <span style={{ background: "linear-gradient(135deg,#EF4444,#F59E0B)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>SEO Success</span></SectionTitle><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, marginTop: 40 }} className="stats-grid">{data.pillars.map(p => <GlassCard key={p.name} darkMode={c} hover={false} style={{ padding: 28 }}><div style={{ width: 52, height: 52, borderRadius: 14, background: `${p.color}18`, border: `1px solid ${p.color}30`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, color: p.color }}><Icon name={p.icon} size={24} /></div><h3 style={{ fontWeight: 800, fontSize: 18, fontFamily: "'Syne', sans-serif", color: c ? "#fff" : "#0A0F2C", marginBottom: 10 }}>{p.name}</h3><p style={{ fontSize: 13, color: c ? "rgba(255,255,255,0.5)" : "rgba(10,15,44,0.5)", lineHeight: 1.7, marginBottom: 20 }}>{p.desc}</p><div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{p.items.map(item => <div key={item} style={{ display: "flex", alignItems: "center", gap: 8 }}><Icon name="check" size={12} style={{ color: p.color }} /><span style={{ fontSize: 13, color: c ? "rgba(255,255,255,0.65)" : "rgba(10,15,44,0.65)" }}>{item}</span></div>)}</div></GlassCard>)}</div></Section>}
      {/* PROCESS */}
      <Section darkMode={c}><SectionTag label="Our Process" darkMode={c} /><SectionTitle darkMode={c}>How We <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Deliver</span></SectionTitle><div style={{ marginTop: 48 }}><ProcessStepper steps={data.process} color={data.color} darkMode={c} /></div></Section>
      {/* TECH STACK */}
      <Section darkMode={c} style={{ background: c ? "#070B1F" : "#EEF2FF" }}><SectionTag label="Tools & Tech" darkMode={c} /><SectionTitle darkMode={c}>Tools We <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Master</span></SectionTitle><div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 40 }}>{data.techStack.map(t => <GlassCard key={t.name} darkMode={c} style={{ padding: "14px 24px", display: "flex", alignItems: "center", gap: 10 }}><div style={{ width: 10, height: 10, borderRadius: "50%", background: t.color, boxShadow: `0 0 12px ${t.color}60` }} /><span style={{ fontWeight: 600, fontSize: 14, color: c ? "#fff" : "#0A0F2C" }}>{t.name}</span></GlassCard>)}</div></Section>
      {/* WHY US */}
      <Section darkMode={c}><SectionTag label="Why Stack Systems" darkMode={c} /><SectionTitle darkMode={c}>Why Choose Us for <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{data.title}</span></SectionTitle><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 20, marginTop: 40 }}>{data.whyUs.map(item => <GlassCard key={item.title} darkMode={c} style={{ padding: 28 }}><div style={{ width: 48, height: 48, borderRadius: 14, background: `${data.color}15`, border: `1px solid ${data.color}25`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, color: data.color }}><Icon name={item.icon} size={22} /></div><h4 style={{ fontWeight: 800, fontSize: 15, fontFamily: "'Syne', sans-serif", color: c ? "#fff" : "#0A0F2C", marginBottom: 8 }}>{item.title}</h4><p style={{ fontSize: 13, color: c ? "rgba(255,255,255,0.5)" : "rgba(10,15,44,0.5)", lineHeight: 1.7 }}>{item.desc}</p></GlassCard>)}</div></Section>
      {/* PRICING */}
      <Section darkMode={c} style={{ background: c ? "#070B1F" : "#EEF2FF" }}><SectionTag label="Pricing" darkMode={c} /><SectionTitle darkMode={c}>Transparent <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Pricing</span></SectionTitle><p style={{ color: c ? "rgba(255,255,255,0.55)" : "rgba(10,15,44,0.55)", fontSize: 16, maxWidth: 480, marginBottom: 48, lineHeight: 1.8 }}>Choose the plan that fits. Custom quotes available.</p><PricingCards pricing={data.pricing} darkMode={c} setPage={setPage} /></Section>
      {/* FAQ */}
      <Section darkMode={c}><SectionTag label="FAQ" darkMode={c} /><SectionTitle darkMode={c}>Frequently Asked <span style={{ background: `linear-gradient(135deg,${data.color},${data.color}aa)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Questions</span></SectionTitle><div style={{ marginTop: 40 }}><FAQAccordion faqs={data.faqs} color={data.color} darkMode={c} /></div></Section>
      {/* RELATED */}
      {related.length > 0 && <Section darkMode={c} style={{ background: c ? "#070B1F" : "#EEF2FF" }}><SectionTag label="Related Services" darkMode={c} /><SectionTitle darkMode={c}>You Might Also <span style={{ background: "linear-gradient(135deg,#2563EB,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Need</span></SectionTitle><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20, marginTop: 40 }}>{related.map(s => <GlassCard key={s.id} darkMode={c} onClick={() => setPage(`service-${s.id}`)} style={{ padding: 28 }}><div style={{ width: 48, height: 48, borderRadius: 14, background: `${s.color}18`, border: `1px solid ${s.color}30`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, color: s.color }}><Icon name={s.icon} size={22} /></div><h3 style={{ fontWeight: 800, fontSize: 16, fontFamily: "'Syne', sans-serif", color: c ? "#fff" : "#0A0F2C", marginBottom: 8 }}>{s.label}</h3><p style={{ fontSize: 13, color: c ? "rgba(255,255,255,0.5)" : "rgba(10,15,44,0.55)", lineHeight: 1.7, marginBottom: 16 }}>{s.desc}</p><div style={{ display: "flex", alignItems: "center", gap: 6, color: s.color, fontWeight: 600, fontSize: 13 }}>Explore <Icon name="arrow_right" size={14} /></div></GlassCard>)}</div></Section>}
      {/* CTA */}
      <section style={{ padding: "80px 40px", background: `linear-gradient(135deg,${data.color},${data.color}cc)`, position: "relative", overflow: "hidden" }}><div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} /><div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}><h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 900, fontFamily: "'Syne', sans-serif", color: "#fff", letterSpacing: "-1.5px", marginBottom: 16 }}>Ready to Start Your {data.title} Project?</h2><p style={{ color: "rgba(255,255,255,0.8)", fontSize: 16, marginBottom: 32, lineHeight: 1.7 }}>Get a free consultation and custom quote.</p><div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}><button onClick={() => setPage("contact")} data-hover style={{ background: "#fff", border: "none", cursor: "pointer", padding: "16px 32px", borderRadius: 12, color: data.color, fontWeight: 800, fontSize: 15, boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }}>Get a Free Quote</button><button data-hover style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", cursor: "pointer", padding: "16px 32px", borderRadius: 12, color: "#fff", fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center", gap: 8 }}><Icon name="phone" size={16} /> Chat on WhatsApp</button></div></div></section>
    </div>
  );
};

// ─── CURSOR ───────────────────────────────────────────────────────────────────
const CustomCursor = ({ darkMode }) => {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const hovering = useRef(false);
  const raf = useRef(null);

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      const el = document.elementFromPoint(e.clientX, e.clientY);
      hovering.current = el && (el.tagName === "BUTTON" || el.tagName === "A" || el.closest("button") || el.closest("a") || el.closest("[data-hover]"));
    };
    window.addEventListener("mousemove", move);
    const animate = () => {
      dotPos.current.x += (pos.current.x - dotPos.current.x) * 0.12;
      dotPos.current.y += (pos.current.y - dotPos.current.y) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.current.x - 5}px, ${pos.current.y - 5}px) scale(${hovering.current ? 2.5 : 1})`;
        cursorRef.current.style.opacity = hovering.current ? "0.6" : "1";
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x - 20}px, ${dotPos.current.y - 20}px) scale(${hovering.current ? 1.5 : 1})`;
      }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf.current); };
  }, []);

  return (
    <>
      <div ref={cursorRef} style={{ position: "fixed", width: 10, height: 10, borderRadius: "50%", background: "#06B6D4", zIndex: 99999, pointerEvents: "none", transition: "transform 0.1s ease, opacity 0.2s", top: 0, left: 0, mixBlendMode: "screen" }} />
      <div ref={dotRef} style={{ position: "fixed", width: 40, height: 40, borderRadius: "50%", border: "1px solid rgba(6,182,212,0.5)", zIndex: 99998, pointerEvents: "none", transition: "transform 0.15s ease", top: 0, left: 0 }} />
    </>
  );
};

// ─── LOADER ───────────────────────────────────────────────────────────────────
const Loader = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setTimeout(() => { setFadeOut(true); setTimeout(onDone, 600); }, 300); return 100; }
        return p + Math.random() * 8 + 3;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <div style={{ position: "fixed", inset: 0, background: "#0A0F2C", zIndex: 99999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, transition: "opacity 0.6s ease", opacity: fadeOut ? 0 : 1, pointerEvents: fadeOut ? "none" : "all" }}>
      {/* Grid BG */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(37,99,235,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,0.08) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
      {/* Logo */}
      <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <div style={{ fontSize: 48, fontWeight: 900, letterSpacing: "-2px", fontFamily: "'Syne', 'Space Grotesk', sans-serif", background: "linear-gradient(135deg, #2563EB, #06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Stack Systems
        </div>
        <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, letterSpacing: "4px", textTransform: "uppercase", marginTop: 8 }}>
          We Build. We Design. We Grow.
        </div>
        {/* Animated rings */}
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 180, height: 180, borderRadius: "50%", border: "1px solid rgba(37,99,235,0.3)", animation: "ping 2s ease-out infinite", zIndex: -1 }} />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 220, height: 220, borderRadius: "50%", border: "1px solid rgba(6,182,212,0.2)", animation: "ping 2s ease-out infinite 0.5s", zIndex: -1 }} />
      </div>
      {/* Progress bar */}
      <div style={{ width: 240, position: "relative", zIndex: 1 }}>
        <div style={{ height: 2, background: "rgba(255,255,255,0.1)", borderRadius: 4 }}>
          <div style={{ height: "100%", background: "linear-gradient(90deg,#2563EB,#06B6D4)", borderRadius: 4, width: `${Math.min(progress, 100)}%`, transition: "width 0.1s ease" }} />
        </div>
        <div style={{ textAlign: "center", color: "rgba(255,255,255,0.4)", fontSize: 11, marginTop: 12, letterSpacing: 2, fontFamily: "monospace" }}>
          {Math.min(Math.floor(progress), 100)}%
        </div>
      </div>
      <style>{`@keyframes ping{0%{transform:translate(-50%,-50%) scale(1);opacity:0.6}100%{transform:translate(-50%,-50%) scale(2);opacity:0}}`}</style>
    </div>
  );
};

// ─── NAV ──────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { id: "home", label: "Home" }, { id: "services", label: "Services" },
  { id: "portfolio", label: "Work" }, { id: "about", label: "About" }, { id: "contact", label: "Contact" },
];

const Navbar = ({ page, setPage, darkMode, setDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const bg = darkMode
    ? scrolled ? "rgba(10,15,44,0.92)" : "transparent"
    : scrolled ? "rgba(255,255,255,0.92)" : "transparent";

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: "16px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", background: bg, backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? `1px solid ${darkMode ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}` : "none", transition: "all 0.4s ease" }}>
      {/* Logo */}
      <button onClick={() => setPage("home")} data-hover style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#2563EB,#06B6D4)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="layers" size={18} className="" style={{ color: "#fff" }} />
        </div>
        <span style={{ fontWeight: 800, fontSize: 18, fontFamily: "'Syne', sans-serif", color: darkMode ? "#fff" : "#0A0F2C", letterSpacing: "-0.5px" }}>Stack Systems</span>
      </button>
      {/* Desktop links */}
      <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="desktop-nav">
        {NAV_LINKS.map(l => (
          <button key={l.id} onClick={() => setPage(l.id)} data-hover style={{ background: "none", border: "none", cursor: "pointer", padding: "8px 14px", borderRadius: 8, fontWeight: 500, fontSize: 14, color: page === l.id ? "#2563EB" : darkMode ? "rgba(255,255,255,0.75)" : "rgba(10,15,44,0.7)", transition: "all 0.2s", position: "relative" }}>
            {l.label}
            {page === l.id && <div style={{ position: "absolute", bottom: 4, left: "50%", transform: "translateX(-50%)", width: 4, height: 4, borderRadius: "50%", background: "#2563EB" }} />}
          </button>
        ))}
        <button onClick={() => setDarkMode(!darkMode)} data-hover style={{ background: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)", border: "none", cursor: "pointer", padding: "8px", borderRadius: 8, color: darkMode ? "#fff" : "#0A0F2C", display: "flex", alignItems: "center", marginLeft: 8 }}>
          <Icon name={darkMode ? "sun" : "moon"} size={16} />
        </button>
        <button onClick={() => setPage("contact")} data-hover style={{ background: "linear-gradient(135deg,#2563EB,#06B6D4)", border: "none", cursor: "pointer", padding: "9px 20px", borderRadius: 8, color: "#fff", fontWeight: 600, fontSize: 13, marginLeft: 8, letterSpacing: "0.3px" }}>
          Get Started
        </button>
      </div>
      {/* Mobile */}
      <button onClick={() => setMobileOpen(!mobileOpen)} style={{ background: "none", border: "none", cursor: "pointer", color: darkMode ? "#fff" : "#0A0F2C", display: "none" }} className="mobile-menu-btn">
        <Icon name={mobileOpen ? "x" : "menu"} size={22} />
      </button>
      {mobileOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: darkMode ? "#0A0F2C" : "#fff", zIndex: 999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <button onClick={() => setMobileOpen(false)} style={{ position: "absolute", top: 20, right: 24, background: "none", border: "none", cursor: "pointer", color: darkMode ? "#fff" : "#0A0F2C" }}><Icon name="x" size={24} /></button>
          {NAV_LINKS.map(l => (
            <button key={l.id} onClick={() => { setPage(l.id); setMobileOpen(false); }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 28, fontWeight: 700, fontFamily: "'Syne', sans-serif", color: page === l.id ? "#2563EB" : darkMode ? "#fff" : "#0A0F2C", padding: "12px 24px" }}>
              {l.label}
            </button>
          ))}
        </div>
      )}
      <style>{`.desktop-nav{display:flex}@media(max-width:768px){.desktop-nav{display:none}.mobile-menu-btn{display:flex!important}}`}</style>
    </nav>
  );
};

// ─── HERO ─────────────────────────────────────────────────────────────────────
const HeroSection = ({ darkMode, setPage }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({ x: (e.clientX - rect.left) / rect.width - 0.5, y: (e.clientY - rect.top) / rect.height - 0.5 });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const c = darkMode;
  return (
    <section ref={heroRef} style={{ minHeight: "100vh", background: c ? "#0A0F2C" : "#F8FAFF", position: "relative", display: "flex", alignItems: "center", overflow: "hidden", padding: "120px 40px 80px" }}>
      {/* Animated grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${c ? "rgba(37,99,235,0.07)" : "rgba(37,99,235,0.05)"} 1px,transparent 1px),linear-gradient(90deg,${c ? "rgba(37,99,235,0.07)" : "rgba(37,99,235,0.05)"} 1px,transparent 1px)`, backgroundSize: "60px 60px" }} />
      {/* Orbs */}
      <div style={{ position: "absolute", top: "20%", right: "10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)", transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px)`, transition: "transform 0.3s ease", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", left: "5%", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)", transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)`, transition: "transform 0.3s ease", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", position: "relative", zIndex: 1 }} className="hero-grid">
        {/* Left */}
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: c ? "rgba(37,99,235,0.12)" : "rgba(37,99,235,0.08)", border: `1px solid ${c ? "rgba(37,99,235,0.3)" : "rgba(37,99,235,0.2)"}`, borderRadius: 100, padding: "6px 16px", marginBottom: 32 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981", animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", color: "#2563EB" }}>United Kingdom's Premium Digital Agency</span>
          </div>
          <TypewriterHeadline darkMode={c} />
          <p style={{ fontSize: 18, color: c ? "rgba(255,255,255,0.6)" : "rgba(10,15,44,0.6)", lineHeight: 1.8, maxWidth: 480, marginBottom: 40 }}>
            Stack Systems delivers cutting-edge digital solutions — from apps and websites to marketing campaigns that scale your business globally.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button onClick={() => setPage("services")} data-hover style={{ background: "linear-gradient(135deg,#2563EB,#06B6D4)", border: "none", cursor: "pointer", padding: "14px 28px", borderRadius: 10, color: "#fff", fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center", gap: 8, boxShadow: "0 8px 32px rgba(37,99,235,0.4)" }}>
              Explore Services <Icon name="arrow_right" size={18} />
            </button>
            <button onClick={() => setPage("portfolio")} data-hover style={{ background: c ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)", border: `1px solid ${c ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"}`, cursor: "pointer", padding: "14px 28px", borderRadius: 10, color: c ? "#fff" : "#0A0F2C", fontWeight: 600, fontSize: 15 }}>
              View Our Work
            </button>
          </div>
          {/* Stats row */}
          <div style={{ marginTop: 56 }}>
            <AnimatedStats stats={STATS} darkMode={c} layout="row" />
          </div>
        </div>
        {/* Right — 3D-ish floating card stack */}
        <div style={{ position: "relative", height: 480 }} className="hero-visual">
          {/* Central card */}
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: `translate(-50%,-50%) rotate(-6deg) translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)`, width: 260, background: c ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.9)", backdropFilter: "blur(20px)", border: `1px solid ${c ? "rgba(255,255,255,0.08)" : "rgba(37,99,235,0.15)"}`, borderRadius: 20, padding: 24, boxShadow: c ? "0 40px 80px rgba(0,0,0,0.5)" : "0 40px 80px rgba(37,99,235,0.15)", transition: "transform 0.3s ease" }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>📱</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: c ? "#fff" : "#0A0F2C", marginBottom: 4 }}>Mobile App</div>
            <div style={{ fontSize: 12, color: c ? "rgba(255,255,255,0.5)" : "rgba(10,15,44,0.5)" }}>React Native · Flutter</div>
            <div style={{ marginTop: 16, height: 4, background: c ? "rgba(255,255,255,0.06)" : "#F0F4FF", borderRadius: 2 }}>
              <div style={{ height: "100%", width: "80%", background: "linear-gradient(90deg,#2563EB,#06B6D4)", borderRadius: 2 }} />
            </div>
          </div>
          <div style={{ position: "absolute", top: "30%", left: "55%", transform: `rotate(8deg) translate(${mousePos.x * -12}px, ${mousePos.y * 12}px)`, width: 200, background: c ? "rgba(37,99,235,0.12)" : "rgba(37,99,235,0.06)", backdropFilter: "blur(20px)", border: "1px solid rgba(37,99,235,0.2)", borderRadius: 16, padding: 20, transition: "transform 0.3s ease" }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>🚀</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: c ? "#fff" : "#0A0F2C", marginBottom: 2 }}>SEO Growth</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#2563EB", fontFamily: "'Syne', sans-serif" }}>+320%</div>
            <div style={{ fontSize: 11, color: c ? "rgba(255,255,255,0.4)" : "rgba(10,15,44,0.4)" }}>Organic traffic boost</div>
          </div>
          <div style={{ position: "absolute", bottom: "22%", left: "15%", transform: `rotate(-4deg) translate(${mousePos.x * 20}px, ${mousePos.y * -10}px)`, width: 180, background: c ? "rgba(6,182,212,0.1)" : "rgba(6,182,212,0.08)", backdropFilter: "blur(20px)", border: "1px solid rgba(6,182,212,0.2)", borderRadius: 14, padding: 18, transition: "transform 0.3s ease" }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>🎨</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: c ? "#fff" : "#0A0F2C", marginBottom: 8 }}>Brand Identity</div>
            <div style={{ display: "flex", gap: 4 }}>
              {["#2563EB", "#06B6D4", "#EC4899", "#10B981"].map(col => <div key={col} style={{ width: 20, height: 20, borderRadius: "50%", background: col }} />)}
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}@media(max-width:768px){.hero-grid{grid-template-columns:1fr!important}.hero-visual{display:none}}`}</style>
    </section>
  );
};

// ─── SECTION WRAPPER ──────────────────────────────────────────────────────────
const Section = ({ children, darkMode, style = {}, id }) => (
  <section id={id} style={{ padding: "100px 40px", background: darkMode ? "#0A0F2C" : "#F8FAFF", ...style }}>
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>{children}</div>
  </section>
);

const SectionTag = ({ label, darkMode }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: darkMode ? "rgba(37,99,235,0.12)" : "rgba(37,99,235,0.08)", border: `1px solid ${darkMode ? "rgba(37,99,235,0.25)" : "rgba(37,99,235,0.15)"}`, borderRadius: 100, padding: "5px 14px", marginBottom: 20 }}>
    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#2563EB" }} />
    <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "#2563EB" }}>{label}</span>
  </div>
);

const SectionTitle = ({ children, darkMode }) => (
  <h2 style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900, fontFamily: "'Syne', sans-serif", color: darkMode ? "#fff" : "#0A0F2C", letterSpacing: "-1.5px", lineHeight: 1.1, marginBottom: 20 }}>
    {children}
  </h2>
);

const GlassCard = ({ children, darkMode, style = {}, onClick, hover = true }) => {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      data-hover={hover ? "" : undefined}
      style={{
        background: darkMode ? (hov ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.04)") : (hov ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.85)"),
        backdropFilter: "blur(20px)",
        border: `1px solid ${darkMode ? (hov ? "rgba(37,99,235,0.3)" : "rgba(255,255,255,0.08)") : (hov ? "rgba(37,99,235,0.3)" : "rgba(0,0,0,0.06)")}`,
        borderRadius: 16,
        transition: "all 0.3s ease",
        transform: hov && hover ? "translateY(-4px)" : "none",
        boxShadow: hov ? (darkMode ? "0 20px 60px rgba(0,0,0,0.4)" : "0 20px 60px rgba(37,99,235,0.12)") : "none",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ─── SERVICES PAGE ─────────────────────────────────────────────────────────────
const ServicesSection = ({ darkMode, setPage, mini = false }) => (
  <Section darkMode={darkMode} style={mini ? { padding: "80px 40px" } : {}}>
    <SectionTag label="Our Services" darkMode={darkMode} />
    <SectionTitle darkMode={darkMode}>
      Everything Your Business<br />
      <span style={{ background: "linear-gradient(135deg,#2563EB,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Needs to Thrive Online</span>
    </SectionTitle>
    <p style={{ color: darkMode ? "rgba(255,255,255,0.55)" : "rgba(10,15,44,0.55)", fontSize: 17, maxWidth: 520, marginBottom: 60, lineHeight: 1.8 }}>
      From code to creative, from strategy to execution — Stack Systems is your end-to-end digital partner.
    </p>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
      {SERVICES.map(s => (
        <GlassCard key={s.id} darkMode={darkMode} onClick={() => setPage(`service-${s.id}`)} style={{ padding: 28 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: `${s.color}18`, border: `1px solid ${s.color}30`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, color: s.color }}>
            <Icon name={s.icon} size={24} />
          </div>
          <h3 style={{ fontWeight: 800, fontSize: 18, fontFamily: "'Syne', sans-serif", color: darkMode ? "#fff" : "#0A0F2C", marginBottom: 10, letterSpacing: "-0.5px" }}>{s.label}</h3>
          <p style={{ fontSize: 14, color: darkMode ? "rgba(255,255,255,0.5)" : "rgba(10,15,44,0.55)", lineHeight: 1.7, marginBottom: 20 }}>{s.desc}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: s.color, fontWeight: 600, fontSize: 13 }}>
            Learn more <Icon name="arrow_right" size={14} />
          </div>
        </GlassCard>
      ))}
    </div>
  </Section>
);

// ─── PORTFOLIO PAGE ────────────────────────────────────────────────────────────
const PortfolioSection = ({ darkMode, mini = false }) => {
  const [lightbox, setLightbox] = useState(null);
  return (
    <Section darkMode={darkMode} style={mini ? { padding: "80px 40px", background: darkMode ? "#070B1F" : "#EEF2FF" } : { background: darkMode ? "#070B1F" : "#EEF2FF" }}>
      <SectionTag label="Our Work" darkMode={darkMode} />
      <SectionTitle darkMode={darkMode}>
        Projects That{" "}
        <span style={{ background: "linear-gradient(135deg,#2563EB,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Define Us</span>
      </SectionTitle>
      <p style={{ color: darkMode ? "rgba(255,255,255,0.55)" : "rgba(10,15,44,0.55)", fontSize: 17, maxWidth: 500, marginBottom: 60, lineHeight: 1.8 }}>
        A snapshot of our finest work across industries and disciplines.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 20 }}>
        {PORTFOLIO.map((p, i) => (
          <GlassCard key={i} darkMode={darkMode} onClick={() => setLightbox(p)} style={{ padding: 0, overflow: "hidden", cursor: "pointer" }}>
            <div style={{ height: 200, background: `linear-gradient(135deg, ${p.color}22, ${p.color}44)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, position: "relative" }}>
              {p.img}
              <div style={{ position: "absolute", top: 16, right: 16, background: p.color, borderRadius: 100, padding: "4px 12px" }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#fff", letterSpacing: "0.5px" }}>{p.tag}</span>
              </div>
              {/* Hover overlay */}
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0)", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(0,0,0,0.35)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(0,0,0,0)"}>
                <div style={{ opacity: 0, transform: "scale(0.8)", transition: "all 0.25s", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", borderRadius: 10, padding: "8px 18px", color: "#fff", fontWeight: 700, fontSize: 13, border: "1px solid rgba(255,255,255,0.2)" }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "scale(1)"; e.currentTarget.parentElement.style.background = "rgba(0,0,0,0.35)"; }}
                  ref={el => { if (el) { const parent = el.parentElement; parent.onmouseenter = () => { el.style.opacity = "1"; el.style.transform = "scale(1)"; }; parent.onmouseleave = () => { el.style.opacity = "0"; el.style.transform = "scale(0.8)"; }; } }}>
                  View Project ↗
                </div>
              </div>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ fontSize: 12, color: p.color, fontWeight: 600, letterSpacing: "0.5px", marginBottom: 8 }}>{p.cat}</div>
              <h3 style={{ fontWeight: 800, fontSize: 18, fontFamily: "'Syne', sans-serif", color: darkMode ? "#fff" : "#0A0F2C", letterSpacing: "-0.5px", marginBottom: 16 }}>{p.title}</h3>
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: p.color, fontWeight: 600, fontSize: 13 }}>
                View Case Study <Icon name="external_link" size={13} />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
      <PortfolioLightbox item={lightbox} onClose={() => setLightbox(null)} darkMode={darkMode} />
    </Section>
  );
};

// ─── ABOUT PAGE ────────────────────────────────────────────────────────────────
const AboutPage = ({ darkMode, setPage }) => (
  <div style={{ paddingTop: 80 }}>
    <Section darkMode={darkMode}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="about-grid">
        <div>
          <SectionTag label="About Stack Systems" darkMode={darkMode} />
          <SectionTitle darkMode={darkMode}>
            Crafted in United Kingdom.<br />
            <span style={{ background: "linear-gradient(135deg,#2563EB,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Built for the World.</span>
          </SectionTitle>
          <p style={{ color: darkMode ? "rgba(255,255,255,0.6)" : "rgba(10,15,44,0.6)", fontSize: 16, lineHeight: 1.9, marginBottom: 24 }}>
            Stack Systems is a premium digital agency based in United Kingdom. We've spent years refining our craft — combining technical excellence with strategic thinking to deliver digital products that make a real difference.
          </p>
          <p style={{ color: darkMode ? "rgba(255,255,255,0.6)" : "rgba(10,15,44,0.6)", fontSize: 16, lineHeight: 1.9, marginBottom: 40 }}>
            Our team of designers, developers, and marketers work in perfect sync to bring your vision to life — on time, on budget, and beyond expectations.
          </p>
          <AnimatedStats stats={STATS} darkMode={darkMode} layout="grid" />
        </div>
        <div>
          {/* Values */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { icon: "zap", title: "Speed & Quality", desc: "We move fast without cutting corners. Agile delivery with enterprise-grade quality.", color: "#F59E0B" },
              { icon: "target", title: "Results-Driven", desc: "Every pixel, line of code, and ad campaign is optimized for measurable outcomes.", color: "#10B981" },
              { icon: "users", title: "Client-First", desc: "We treat every client as a long-term partner, not just a project.", color: "#2563EB" },
              { icon: "trending_up", title: "Always Evolving", desc: "We stay ahead of the curve so your brand stays ahead of the competition.", color: "#EC4899" },
            ].map(v => (
              <GlassCard key={v.title} darkMode={darkMode} hover={false} style={{ padding: 20, display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${v.color}18`, border: `1px solid ${v.color}30`, display: "flex", alignItems: "center", justifyContent: "center", color: v.color, flexShrink: 0 }}>
                  <Icon name={v.icon} size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: darkMode ? "#fff" : "#0A0F2C", marginBottom: 4, fontFamily: "'Syne', sans-serif" }}>{v.title}</div>
                  <div style={{ fontSize: 13, color: darkMode ? "rgba(255,255,255,0.5)" : "rgba(10,15,44,0.5)", lineHeight: 1.6 }}>{v.desc}</div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr!important}}`}</style>
    </Section>
    {/* Team */}
    <Section darkMode={darkMode} style={{ background: darkMode ? "#070B1F" : "#EEF2FF" }}>
      <SectionTag label="The Team" darkMode={darkMode} />
      <SectionTitle darkMode={darkMode}>Meet the Builders</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 20, marginTop: 48 }}>
        {TEAM.map(m => (
          <GlassCard key={m.name} darkMode={darkMode} style={{ padding: 28, textAlign: "center" }}>
            <div style={{ width: 72, height: 72, borderRadius: "50%", background: `linear-gradient(135deg, ${m.color}, ${m.color}88)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 24, fontWeight: 800, color: "#fff", fontFamily: "'Syne', sans-serif" }}>{m.initials}</div>
            <div style={{ fontWeight: 800, fontSize: 16, color: darkMode ? "#fff" : "#0A0F2C", fontFamily: "'Syne', sans-serif", marginBottom: 4 }}>{m.name}</div>
            <div style={{ fontSize: 12, color: m.color, fontWeight: 600, letterSpacing: "0.5px" }}>{m.role}</div>
          </GlassCard>
        ))}
      </div>
    </Section>
  </div>
);

// ─── CONFETTI BURST ────────────────────────────────────────────────────────────
const ConfettiBurst = ({ active }) => {
  const [particles, setParticles] = useState([]);
  useEffect(() => {
    if (!active) return;
    const colors = ["#2563EB","#06B6D4","#EC4899","#10B981","#F59E0B","#8B5CF6","#EF4444"];
    const p = Array.from({length:60}, (_,i) => ({
      id: i, x: 50 + (Math.random()-0.5)*20, y: 50,
      vx: (Math.random()-0.5)*12, vy: -Math.random()*14 - 4,
      color: colors[Math.floor(Math.random()*colors.length)],
      size: Math.random()*6+4, rot: Math.random()*360,
      shape: Math.random()>0.5 ? "circle" : "rect",
    }));
    setParticles(p);
    const fade = setTimeout(() => setParticles([]), 2500);
    return () => clearTimeout(fade);
  }, [active]);
  if (!particles.length) return null;
  return <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:99997,overflow:"hidden"}}>
    {particles.map(p => <div key={p.id} style={{
      position:"absolute", left:`${p.x}%`, top:`${p.y}%`,
      width:p.size, height:p.shape==="circle"?p.size:p.size*1.5,
      borderRadius:p.shape==="circle"?"50%":"2px",
      background:p.color, transform:`rotate(${p.rot}deg)`,
      animation:`confetti-fall 2s ease-out forwards`,
      animationDelay:`${Math.random()*0.3}s`,
      "--vx":`${p.vx*20}px`, "--vy":`${p.vy*30}px`,
    }}/>)}
    <style>{`@keyframes confetti-fall{0%{transform:translate(0,0) rotate(0deg) scale(1);opacity:1}100%{transform:translate(var(--vx),calc(100vh + var(--vy))) rotate(720deg) scale(0.3);opacity:0}}`}</style>
  </div>;
};

// ─── CONTACT PAGE (Enhanced) ──────────────────────────────────────────────────
const ContactPage = ({ darkMode }) => {
  const [form, setForm] = useState({ name:"", email:"", phone:"", service:"", budget:3000, message:"" });
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const validate = (field, val) => {
    if (field === "name") return val.trim().length >= 2;
    if (field === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    if (field === "phone") return val.length === 0 || /^[+]?[\d\s-]{7,15}$/.test(val);
    if (field === "message") return val.trim().length >= 10;
    return true;
  };
  const isValid = (field) => validate(field, form[field]);
  const showError = (field) => touched[field] && !isValid(field);
  const showOk = (field) => touched[field] && isValid(field) && form[field].length > 0;

  const blur = (field) => setTouched(p => ({...p, [field]: true}));

  const submit = () => {
    setTouched({name:true, email:true, phone:true, message:true});
    if (isValid("name") && isValid("email") && isValid("message")) {
      setConfetti(true);
      setSent(true);
      setForm({name:"",email:"",phone:"",service:"",budget:3000,message:""});
      setTouched({});
      setTimeout(() => setConfetti(false), 3000);
    }
  };

  const c = darkMode;
  const inputStyle = (field) => ({
    width:"100%", padding:"14px 16px", paddingRight: touched[field] ? 44 : 16, borderRadius:10,
    background: c ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
    border:`1.5px solid ${showError(field) ? "#EF4444" : showOk(field) ? "#10B981" : c ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
    color: c ? "#fff" : "#0A0F2C", fontSize:14, outline:"none", fontFamily:"'DM Sans', sans-serif", boxSizing:"border-box",
    transition:"border-color 0.3s",
  });

  const InputWrap = ({field, children}) => (
    <div style={{position:"relative"}}>
      {children}
      {showOk(field) && <div style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",color:"#10B981",fontSize:16}}>✓</div>}
      {showError(field) && <div style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",color:"#EF4444",fontSize:14}}>✕</div>}
    </div>
  );

  const errorMsg = (field, msg) => showError(field) ? <div style={{fontSize:12,color:"#EF4444",marginTop:4,marginLeft:4}}>{msg}</div> : null;

  const budgetLabels = ["$500","$1K","$3K","$5K","$10K","$15K","$25K+"];
  const budgetValues = [500,1000,3000,5000,10000,15000,25000];
  const budgetIdx = budgetValues.findIndex(v => form.budget <= v);

  return (
    <div style={{ paddingTop: 80 }}>
      <ConfettiBurst active={confetti} />
      <Section darkMode={c}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }} className="contact-grid">
          <ContactInfoPanel darkMode={c} />
          <GlassCard darkMode={c} hover={false} style={{ padding: 36 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(16,185,129,0.15)", border: "2px solid rgba(16,185,129,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", color: "#10B981", animation: "scaleIn 0.5s ease" }}>
                  <Icon name="check" size={36} />
                </div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, color: c ? "#fff" : "#0A0F2C", marginBottom: 12 }}>Message Sent! 🎉</h3>
                <p style={{ color: c ? "rgba(255,255,255,0.6)" : "rgba(10,15,44,0.6)", fontSize: 15, marginBottom: 8, lineHeight: 1.8 }}>We'll contact you within <strong style={{color:"#10B981"}}>24 hours</strong>!</p>
                <p style={{ color: c ? "rgba(255,255,255,0.4)" : "rgba(10,15,44,0.4)", fontSize: 13 }}>Check your inbox for a confirmation email.</p>
                <button onClick={() => setSent(false)} data-hover style={{ marginTop: 28, background: "linear-gradient(135deg,#2563EB,#06B6D4)", border: "none", cursor: "pointer", padding: "14px 28px", borderRadius: 10, color: "#fff", fontWeight: 700, fontSize: 14 }}>Send Another Message</button>
                <style>{`@keyframes scaleIn{0%{transform:scale(0);opacity:0}50%{transform:scale(1.2)}100%{transform:scale(1);opacity:1}}`}</style>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: c ? "#fff" : "#0A0F2C", marginBottom: 4 }}>Start Your Project</h3>
                {/* Name */}
                <InputWrap field="name"><input placeholder="Full Name *" value={form.name} onChange={e => setForm({...form, name:e.target.value})} onBlur={() => blur("name")} style={inputStyle("name")} /></InputWrap>
                {errorMsg("name","Name must be at least 2 characters")}
                {/* Email */}
                <InputWrap field="email"><input placeholder="Email Address *" type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} onBlur={() => blur("email")} style={inputStyle("email")} /></InputWrap>
                {errorMsg("email","Please enter a valid email address")}
                {/* Phone */}
                <InputWrap field="phone"><input placeholder="Phone Number (optional)" type="tel" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} onBlur={() => blur("phone")} style={inputStyle("phone")} /></InputWrap>
                {errorMsg("phone","Please enter a valid phone number")}
                {/* Service */}
                <select value={form.service} onChange={e => setForm({...form, service:e.target.value})} style={{...inputStyle("service"), appearance:"none", paddingRight:16}}>
                  <option value="">Select a Service</option>
                  {SERVICES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
                {/* Budget Slider */}
                <div>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                    <span style={{fontSize:13,fontWeight:600,color:c?"rgba(255,255,255,0.6)":"rgba(10,15,44,0.6)"}}>Project Budget</span>
                    <span style={{fontSize:14,fontWeight:800,color:"#2563EB",fontFamily:"'Syne', sans-serif"}}>
                      {form.budget >= 25000 ? "$25,000+" : `$${form.budget.toLocaleString()}`}
                    </span>
                  </div>
                  <input type="range" min="500" max="25000" step="500" value={form.budget} onChange={e => setForm({...form, budget:parseInt(e.target.value)})}
                    style={{width:"100%",height:6,borderRadius:3,appearance:"none",background:`linear-gradient(90deg,#2563EB 0%,#06B6D4 ${(form.budget/25000)*100}%,${c?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.08)"} ${(form.budget/25000)*100}%)`,outline:"none"}} />
                  <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
                    <span style={{fontSize:11,color:c?"rgba(255,255,255,0.3)":"rgba(10,15,44,0.3)"}}>$500</span>
                    <span style={{fontSize:11,color:c?"rgba(255,255,255,0.3)":"rgba(10,15,44,0.3)"}}>$25K+</span>
                  </div>
                  <style>{`input[type=range]::-webkit-slider-thumb{appearance:none;width:20px;height:20px;border-radius:50%;background:linear-gradient(135deg,#2563EB,#06B6D4);cursor:pointer;box-shadow:0 2px 8px rgba(37,99,235,0.4);border:3px solid #fff}`}</style>
                </div>
                {/* Message */}
                <InputWrap field="message"><textarea placeholder="Tell us about your project... *" value={form.message} onChange={e => setForm({...form, message:e.target.value})} onBlur={() => blur("message")} rows={4} style={{...inputStyle("message"), resize:"vertical"}} /></InputWrap>
                {errorMsg("message","Please describe your project (min 10 chars)")}
                {/* Submit */}
                <button onClick={submit} data-hover style={{ background: "linear-gradient(135deg,#2563EB,#06B6D4)", border: "none", cursor: "pointer", padding: "16px", borderRadius: 12, color: "#fff", fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 8px 32px rgba(37,99,235,0.35)", transition: "transform 0.2s", marginTop: 4 }}>
                  Send Message <Icon name="send" size={16} />
                </button>
              </div>
            )}
          </GlassCard>
        </div>
        <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important}}`}</style>
      </Section>
    </div>
  );
};

// ─── FLOATING ELEMENTS (WhatsApp + Back to Top) ───────────────────────────────
const FloatingElements = ({ darkMode }) => {
  const [showTop, setShowTop] = useState(false);
  const [waTooltip, setWaTooltip] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp Button */}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9990 }}
        onMouseEnter={() => setWaTooltip(true)} onMouseLeave={() => setWaTooltip(false)}>
        {waTooltip && <div style={{ position: "absolute", bottom: "100%", right: 0, marginBottom: 10, background: darkMode ? "rgba(0,0,0,0.85)" : "#fff", color: darkMode ? "#fff" : "#0A0F2C", padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", boxShadow: "0 4px 20px rgba(0,0,0,0.2)", border: `1px solid ${darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}` }}>
          💬 Chat with us
          <div style={{ position: "absolute", bottom: -5, right: 20, width: 10, height: 10, background: darkMode ? "rgba(0,0,0,0.85)" : "#fff", transform: "rotate(45deg)", borderRight: `1px solid ${darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`, borderBottom: `1px solid ${darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}` }} />
        </div>}
        <a href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer" data-hover
          style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 56, height: 56, borderRadius: "50%", background: "#25D366", color: "#fff", boxShadow: "0 4px 20px rgba(37,211,102,0.4)", animation: "waBounce 3s ease-in-out infinite", textDecoration: "none", fontSize: 26 }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </a>
        <style>{`@keyframes waBounce{0%,20%,50%,80%,100%{transform:translateY(0)}40%{transform:translateY(-8px)}60%{transform:translateY(-4px)}}`}</style>
      </div>

      {/* Back to Top */}
      <button onClick={() => window.scrollTo({top:0,behavior:"smooth"})} data-hover
        style={{
          position: "fixed", bottom: 90, right: 28, zIndex: 9989,
          width: 44, height: 44, borderRadius: "50%",
          background: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
          backdropFilter: "blur(10px)",
          border: `1px solid ${darkMode ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"}`,
          color: darkMode ? "#fff" : "#0A0F2C", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: showTop ? 1 : 0, transform: showTop ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.4s ease", pointerEvents: showTop ? "all" : "none",
        }}>
        <Icon name="chevron_up" size={20} />
      </button>
    </>
  );
};

// ─── COOKIE CONSENT ───────────────────────────────────────────────────────────
const CookieConsent = ({ darkMode }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const accepted = localStorage.getItem("cookie-consent");
    if (!accepted) setTimeout(() => setShow(true), 2000);
  }, []);
  const accept = () => { localStorage.setItem("cookie-consent","true"); setShow(false); };
  if (!show) return null;
  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 9980,
      background: darkMode ? "rgba(10,15,44,0.95)" : "rgba(255,255,255,0.95)",
      backdropFilter: "blur(20px)",
      borderTop: `1px solid ${darkMode ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}`,
      padding: "16px 40px",
      display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24,
      animation: "slideUp 0.5s ease",
    }}>
      <p style={{ fontSize: 13, color: darkMode ? "rgba(255,255,255,0.6)" : "rgba(10,15,44,0.6)", margin: 0, lineHeight: 1.6 }}>
        🍪 We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
      </p>
      <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
        <button onClick={accept} data-hover style={{ background: "linear-gradient(135deg,#2563EB,#06B6D4)", border: "none", cursor: "pointer", padding: "10px 24px", borderRadius: 8, color: "#fff", fontWeight: 700, fontSize: 13 }}>Accept</button>
        <button onClick={() => setShow(false)} style={{ background: "none", border: `1px solid ${darkMode ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"}`, cursor: "pointer", padding: "10px 18px", borderRadius: 8, color: darkMode ? "rgba(255,255,255,0.6)" : "rgba(10,15,44,0.6)", fontWeight: 600, fontSize: 13, fontFamily: "inherit" }}>Dismiss</button>
      </div>
      <style>{`@keyframes slideUp{from{transform:translateY(100%);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>
    </div>
  );
};

// ─── 404 PAGE ─────────────────────────────────────────────────────────────────
const NotFoundPage = ({ darkMode, setPage }) => {
  const [bob, setBob] = useState(0);
  useEffect(() => { const id = setInterval(() => setBob(p => p + 1), 50); return () => clearInterval(id); }, []);
  const c = darkMode;
  return (
    <div style={{ paddingTop: 80, minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", background: c ? "#0A0F2C" : "#F8FAFF" }}>
      <div style={{ textAlign: "center", maxWidth: 500, padding: "40px" }}>
        {/* Animated robot */}
        <div style={{ fontSize: 100, marginBottom: 24, transform: `translateY(${Math.sin(bob*0.06)*10}px)`, transition: "transform 0.3s ease" }}>🤖</div>
        <div style={{ fontSize: 80, fontWeight: 900, fontFamily: "'Syne', sans-serif", background: "linear-gradient(135deg,#2563EB,#06B6D4,#EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16, letterSpacing: "-3px" }}>404</div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: c ? "#fff" : "#0A0F2C", marginBottom: 16 }}>Page Not Found</h2>
        <p style={{ color: c ? "rgba(255,255,255,0.5)" : "rgba(10,15,44,0.5)", fontSize: 15, lineHeight: 1.8, marginBottom: 32 }}>
          The page you're looking for seems to have wandered off into the digital void. Let's get you back on track.
        </p>
        <button onClick={() => setPage("home")} data-hover style={{ background: "linear-gradient(135deg,#2563EB,#06B6D4)", border: "none", cursor: "pointer", padding: "14px 32px", borderRadius: 12, color: "#fff", fontWeight: 700, fontSize: 15, display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "0 8px 32px rgba(37,99,235,0.35)" }}>
          <Icon name="arrow_left" size={16} /> Go Home
        </button>
      </div>
    </div>
  );
};



// ─── FOOTER ────────────────────────────────────────────────────────────────────
const Footer = ({ darkMode, setPage }) => (
  <footer style={{ background: darkMode ? "#050813" : "#0A0F2C", padding: "60px 40px 32px" }}>
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }} className="footer-grid">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#2563EB,#06B6D4)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="layers" size={16} />
            </div>
            <span style={{ fontWeight: 800, fontSize: 16, color: "#fff", fontFamily: "'Syne', sans-serif" }}>Stack Systems</span>
          </div>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.8, maxWidth: 260 }}>United Kingdom's premium digital agency. We build, design, and grow businesses worldwide.</p>
        </div>
        {[
          { label: "Services", links: SERVICES.slice(0, 4).map(s => ({ label: s.short, id: `service-${s.id}` })) },
          { label: "Company", links: [{ label: "About", id: "about" }, { label: "Portfolio", id: "portfolio" }, { label: "Contact", id: "contact" }] },
          { label: "Contact", links: [{ label: "hello@stacksystems.pk", id: "contact" }, { label: "+92 300 0000000", id: "contact" }, { label: "Islamabad, PK", id: "contact" }] },
        ].map(col => (
          <div key={col.label}>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 13, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 16 }}>{col.label}</div>
            {col.links.map(l => (
              <button key={l.label} onClick={() => setPage(l.id)} style={{ display: "block", background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.45)", fontSize: 14, marginBottom: 10, padding: 0, textAlign: "left", fontFamily: "inherit", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#06B6D4"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.45)"}>
                {l.label}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>© 2024 Stack Systems. All rights reserved.</div>
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>Made with ♥ in United Kingdom</div>
      </div>
    </div>
    <style>{`@media(max-width:768px){.footer-grid{grid-template-columns:1fr!important}}`}</style>
  </footer>
);

// ─── HOME PAGE ─────────────────────────────────────────────────────────────────
const HomePage = ({ darkMode, setPage }) => (
  <>
    <HeroSection darkMode={darkMode} setPage={setPage} />
    <ServicesSection darkMode={darkMode} setPage={setPage} mini />
    <PortfolioSection darkMode={darkMode} mini />
    <TestimonialsSection darkMode={darkMode} />
    {/* CTA Banner */}
    <section style={{ padding: "80px 40px", background: "linear-gradient(135deg, #2563EB, #06B6D4)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <h2 style={{ fontSize: "clamp(28px,4vw,52px)", fontWeight: 900, fontFamily: "'Syne', sans-serif", color: "#fff", letterSpacing: "-2px", marginBottom: 20 }}>Ready to Transform Your Business?</h2>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 17, marginBottom: 36, lineHeight: 1.7 }}>Join 80+ businesses that trust Stack Systems with their digital growth.</p>
        <button onClick={() => setPage("contact")} data-hover style={{ background: "#fff", border: "none", cursor: "pointer", padding: "16px 36px", borderRadius: 12, color: "#2563EB", fontWeight: 800, fontSize: 16, boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }}>
          Start Your Project Today
        </button>
      </div>
    </section>
  </>
);

// ─── SEO HEAD ─────────────────────────────────────────────────────────────────
const SEOHead = ({ page }) => {
  const titles = {
    home: "Stack Systems — UK's Premium Digital Agency | Web, Design, Marketing",
    services: "Our Services — Stack Systems | Development, Design, Marketing, SEO",
    portfolio: "Our Work — Stack Systems | Case Studies & Portfolio",
    about: "About Us — Stack Systems | Meet the Team",
    contact: "Contact Us — Stack Systems | Get a Free Quote",
  };
  const descriptions = {
    home: "Stack Systems is a premium digital agency based in the UK. We build powerful web & mobile apps, stunning designs, and data-driven marketing campaigns.",
    services: "Explore our full range of digital services: Web & Mobile Development, Graphic Design, Video Editing, Digital Marketing, and SEO.",
    portfolio: "See our finest work across industries — web apps, brand identities, marketing campaigns, and more.",
    about: "Meet the talented team behind Stack Systems. We combine technical excellence with creative vision.",
    contact: "Get in touch with Stack Systems. Free consultation and custom quotes for your next digital project.",
  };
  const t = page.startsWith("service-") ? "Stack Systems — Premium Digital Services" : (titles[page] || titles.home);
  const d = descriptions[page] || descriptions.home;
  useEffect(() => {
    document.title = t;
    const setMeta = (name, content, prop = "name") => {
      let el = document.querySelector(`meta[${prop}="${name}"]`);
      if (!el) { el = document.createElement("meta"); el.setAttribute(prop, name); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };
    setMeta("description", d);
    setMeta("og:title", t, "property");
    setMeta("og:description", d, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:site_name", "Stack Systems", "property");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", t);
    setMeta("twitter:description", d);
  }, [t, d]);
  return null;
};

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [darkMode, setDarkMode] = useState(true);
  const [loading, setLoading] = useState(true);
  const [prevPage, setPrevPage] = useState(null);
  const [animating, setAnimating] = useState(false);
  const mainRef = useRef(null);

  const navigate = useCallback((to) => {
    if (to === page) return;
    setAnimating(true);
    setTimeout(() => {
      setPrevPage(page);
      setPage(to);
      setAnimating(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 200);
  }, [page]);

  const renderPage = () => {
    if (page === "home") return <HomePage darkMode={darkMode} setPage={navigate} />;
    if (page === "services") return <div style={{ paddingTop: 80 }}><ServicesSection darkMode={darkMode} setPage={navigate} /></div>;
    if (page === "portfolio") return <div style={{ paddingTop: 80 }}><PortfolioSection darkMode={darkMode} /></div>;
    if (page === "about") return <AboutPage darkMode={darkMode} setPage={navigate} />;
    if (page === "contact") return <ContactPage darkMode={darkMode} />;
    if (page.startsWith("service-")) { const sid = page.replace("service-", ""); const key = SERVICE_KEY_MAP[sid] || sid; return <ServicePage serviceKey={key} darkMode={darkMode} setPage={navigate} />; }
    return <NotFoundPage darkMode={darkMode} setPage={navigate} />;
  };

  return (
    <div style={{ minHeight: "100vh", background: darkMode ? "#0A0F2C" : "#F8FAFF", fontFamily: "'DM Sans', 'Inter', sans-serif", color: darkMode ? "#fff" : "#0A0F2C", overflowX: "hidden", transition: "background 0.4s ease, color 0.4s ease" }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800;900&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <SEOHead page={page} />
      {loading && <Loader onDone={() => setLoading(false)} />}
      <CustomCursor darkMode={darkMode} />
      <Navbar page={page} setPage={navigate} darkMode={darkMode} setDarkMode={setDarkMode} />
      <main ref={mainRef} style={{ transition: "opacity 0.2s ease, transform 0.2s ease", opacity: animating ? 0 : 1, transform: animating ? "translateY(8px)" : "translateY(0)" }}>
        {renderPage()}
      </main>
      <Footer darkMode={darkMode} setPage={navigate} />
      <FloatingElements darkMode={darkMode} />
      <CookieConsent darkMode={darkMode} />
      <style>{`*{margin:0;padding:0;box-sizing:border-box;cursor:none!important}body{cursor:none!important}button,a{cursor:none!important}::selection{background:rgba(37,99,235,0.3);color:inherit}::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(37,99,235,0.4);border-radius:3px}@font-face{font-display:swap}`}</style>
    </div>
  );
}
