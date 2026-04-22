// ═══════════════════════════════════════════════════════════
// SERVICE PAGE DATA — unique content for each dedicated page
// ═══════════════════════════════════════════════════════════
import imgFinEdge from './assets/portfolio/finedge_mockup_1776837169612.png';
import imgNovaBrand from './assets/portfolio/novabrand_mockup_1776837234094.png';
import imgShopFlow from './assets/portfolio/shopflow_mockup_1776837255056.png';
import imgTechPulse from './assets/portfolio/techpulse_mockup_1776837324352.png';
import imgCineVault from './assets/portfolio/cinevault_mockup_1776837661087.png';
import imgRankBoost from './assets/portfolio/rankboost_mockup_1776837683703.png';

export const SERVICE_PAGES = {
  /* ─── 1. DEVELOPMENT ──────────────────────────────────── */
  development: {
    id: 'development',
    title: 'Development',
    headline: 'We Build Powerful\nDigital Products',
    tagline: 'Web · Mobile · Desktop — engineered for scale',
    color: '#2563EB',
    icon: 'code',
    description: 'From responsive web applications to native mobile apps and desktop software, we engineer robust digital products that perform flawlessly at scale.',
    subServices: [
      { title: 'Web Applications', icon: 'globe', desc: 'React, Next.js & Node.js SPAs, dashboards, and portals', color: '#2563EB' },
      { title: 'Mobile Applications', icon: 'smartphone', desc: 'React Native & Flutter cross-platform apps for iOS & Android', color: '#8B5CF6' },
      { title: 'Desktop Applications', icon: 'monitor', desc: 'Electron & .NET apps for Windows, macOS & Linux', color: '#06B6D4' },
      { title: 'Static Websites', icon: 'layers', desc: 'Blazing-fast Jamstack sites with Next.js, Astro & Hugo', color: '#10B981' },
      { title: 'Dynamic Websites', icon: 'zap', desc: 'WordPress, Shopify & custom CMS-driven websites', color: '#F59E0B' },
    ],
    techStack: [
      { name: 'React', color: '#61DAFB' },
      { name: 'Next.js', color: '#ffffff' },
      { name: 'Flutter', color: '#02569B' },
      { name: 'Node.js', color: '#339933' },
      { name: 'Python', color: '#3776AB' },
      { name: 'Laravel', color: '#FF2D20' },
      { name: 'TypeScript', color: '#3178C6' },
      { name: 'PostgreSQL', color: '#336791' },
      { name: 'MongoDB', color: '#47A248' },
      { name: 'Docker', color: '#2496ED' },
      { name: 'AWS', color: '#FF9900' },
      { name: 'Firebase', color: '#FFCA28' },
    ],
    process: [
      { step: 'Wireframe', icon: 'layers', desc: 'Map user flows, create wireframes and information architecture' },
      { step: 'Design', icon: 'palette', desc: 'Craft pixel-perfect UI/UX in Figma with your brand system' },
      { step: 'Code', icon: 'code', desc: 'Agile sprints with clean, tested, production-ready code' },
      { step: 'Test', icon: 'check', desc: 'Comprehensive QA — unit tests, integration, and UAT' },
      { step: 'Launch', icon: 'send', desc: 'Deploy to production with CI/CD, monitoring & support' },
    ],
    whyUs: [
      { title: 'Full-Stack Expertise', desc: 'Frontend, backend, mobile, DevOps — we cover the entire stack.', icon: 'layers' },
      { title: 'Agile Delivery', desc: 'Bi-weekly sprints, daily standups, and transparent progress tracking.', icon: 'zap' },
      { title: 'Scalable Architecture', desc: 'Microservices, serverless, and cloud-native patterns built to grow.', icon: 'trending_up' },
      { title: 'Post-Launch Support', desc: '6 months of free maintenance, bug fixes, and feature updates.', icon: 'target' },
    ],

    faqs: [
      { q: 'What technologies do you use for web development?', a: 'We primarily use React, Next.js, and Node.js for web applications. For mobile, we use React Native and Flutter. Our backend stack includes Node.js, Python, and Laravel depending on project needs.' },
      { q: 'How long does a typical project take?', a: 'A basic website takes 2-4 weeks. A standard web app takes 6-12 weeks. Enterprise applications with mobile can take 3-6 months depending on complexity.' },
      { q: 'Do you provide source code ownership?', a: 'Absolutely. You own 100% of the source code, design files, and all intellectual property upon project completion and final payment.' },
      { q: 'Can you work with our existing team?', a: 'Yes! We offer team augmentation services where our developers integrate seamlessly with your existing development workflow.' },
      { q: 'What about maintenance after launch?', a: 'All plans include post-launch support. We also offer ongoing maintenance retainers for continuous improvements, updates, and monitoring.' },
    ],
    relatedServices: ['design', 'seo'],
  },

  /* ─── 2. GRAPHIC DESIGNING ────────────────────────────── */
  design: {
    id: 'design',
    title: 'Graphic Designing',
    headline: 'Visual Stories\nThat Resonate',
    tagline: 'Brands · UI/UX · Print · Motion — crafted with precision',
    color: '#EC4899',
    icon: 'palette',
    description: 'We create compelling visual identities that capture attention, communicate value, and make your brand unforgettable across every touchpoint.',
    subServices: [
      { title: 'Brand Identity', icon: 'award', desc: 'Logo design, color systems, typography & brand guidelines', color: '#EC4899' },
      { title: 'Logo Design', icon: 'target', desc: 'Unique, memorable logos that represent your brand essence', color: '#8B5CF6' },
      { title: 'Social Media Kits', icon: 'megaphone', desc: 'Templates, covers, stories & post designs for all platforms', color: '#2563EB' },
      { title: 'UI/UX Design', icon: 'smartphone', desc: 'User-centered interfaces for web and mobile applications', color: '#06B6D4' },
      { title: 'Print Design', icon: 'briefcase', desc: 'Business cards, brochures, packaging & marketing collateral', color: '#F59E0B' },
    ],
    portfolio: [
      { title: 'NovaBrand Identity', category: 'Branding', emoji: imgNovaBrand, color: '#EC4899', desc: 'Complete brand identity system including logo, color palette, typography, and brand guidelines for a tech startup.' },
      { title: 'Zenith Logo Suite', category: 'Logo Design', emoji: imgCineVault, color: '#8B5CF6', desc: 'Minimalist logo design with multiple variations for digital and print applications.' },
      { title: 'Pulse Social Kit', category: 'Social Media', emoji: imgTechPulse, color: '#2563EB', desc: '30+ Instagram, Facebook, and LinkedIn post templates with consistent brand voice.' },
      { title: 'FinEdge Dashboard', category: 'UI Design', emoji: imgFinEdge, color: '#06B6D4', desc: 'Clean, data-rich dashboard interface design for a fintech analytics platform.' },
      { title: 'EcoBloom Packaging', category: 'Packaging', emoji: imgShopFlow, color: '#10B981', desc: 'Sustainable product packaging design for an organic skincare brand.' },
      { title: 'Apex Motion Reel', category: 'Motion Graphics', emoji: imgRankBoost, color: '#F59E0B', desc: 'Animated logo reveal and brand intro sequence for corporate presentations.' },
    ],
    techStack: [
      { name: 'Figma', color: '#F24E1E' },
      { name: 'Illustrator', color: '#FF9A00' },
      { name: 'Photoshop', color: '#31A8FF' },
      { name: 'After Effects', color: '#9999FF' },
      { name: 'InDesign', color: '#FF3366' },
      { name: 'Canva Pro', color: '#00C4CC' },
      { name: 'Blender', color: '#F5792A' },
      { name: 'Procreate', color: '#000000' },
    ],
    process: [
      { step: 'Discovery', icon: 'search', desc: 'Understand your brand, audience, competitors & goals' },
      { step: 'Mood Board', icon: 'palette', desc: 'Visual direction — colors, styles, references & inspiration' },
      { step: 'Concepts', icon: 'sparkles', desc: '3 unique design concepts presented for your review' },
      { step: 'Refine', icon: 'target', desc: 'Iterate based on feedback until perfect' },
      { step: 'Deliver', icon: 'check', desc: 'Final files in all formats + brand guidelines document' },
    ],
    whyUs: [
      { title: 'Creative Vision', desc: 'Award-winning designers who push creative boundaries.', icon: 'sparkles' },
      { title: 'Brand Strategy', desc: 'Design backed by research, strategy, and market understanding.', icon: 'target' },
      { title: 'Unlimited Revisions', desc: 'We iterate until you are 100% satisfied with the result.', icon: 'trending_up' },
      { title: 'Complete Packages', desc: 'From logo to full brand kit — everything your brand needs.', icon: 'briefcase' },
    ],

    faqs: [
      { q: 'How many logo concepts do you provide?', a: 'We provide 3 unique logo concepts. You choose your favorite and we refine it through revision rounds until it perfect.' },
      { q: 'What file formats do I receive?', a: 'You get all source files (AI, PSD, Figma) plus exports in PNG, SVG, JPG, PDF. We also provide files optimized for web, print, and social media.' },
      { q: 'Can you match our existing brand style?', a: 'Absolutely. We can work within your existing brand guidelines or evolve your brand while maintaining its core identity.' },
      { q: 'Do you design for print and digital?', a: 'Yes! We design for all mediums — digital (web, social, ads), print (cards, brochures, packaging), and motion (video intros, animations).' },
      { q: 'How long does a brand identity project take?', a: 'A logo alone takes 1-2 weeks. A full brand identity package typically takes 3-4 weeks from kickoff to final delivery.' },
    ],
    relatedServices: ['video', 'development'],
  },

  /* ─── 3. VIDEO EDITING ────────────────────────────────── */
  video: {
    id: 'video',
    title: 'Video Editing',
    headline: 'Cinematic Content\nThat Captivates',
    tagline: 'Reels · YouTube · Ads · Motion Graphics — storytelling at its finest',
    color: '#F59E0B',
    icon: 'video',
    description: 'Professional video editing, color grading, motion graphics, and short-form content that tells your story visually and drives engagement across every platform.',
    subServices: [
      { title: 'Social Media Reels', icon: 'smartphone', desc: 'TikTok, Instagram Reels & YouTube Shorts optimized for virality', color: '#EC4899' },
      { title: 'YouTube Videos', icon: 'video', desc: 'Full production — editing, thumbnails, intros, outros & SEO', color: '#EF4444' },
      { title: 'Ad Creatives', icon: 'megaphone', desc: 'High-converting video ads for Facebook, Google & TikTok', color: '#2563EB' },
      { title: 'Motion Graphics', icon: 'sparkles', desc: 'Animated explainers, logo reveals, infographic videos', color: '#8B5CF6' },
      { title: 'Corporate Videos', icon: 'briefcase', desc: 'Company profiles, testimonials, event coverage & training', color: '#06B6D4' },
    ],
    beforeAfter: [
      {
        label: 'Color Grading',
        before: { gradient: 'linear-gradient(135deg, #4a5568, #2d3748, #1a202c)', text: 'RAW', bars: [40, 55, 35, 50, 30] },
        after: { gradient: 'linear-gradient(135deg, #F59E0B, #EC4899, #8B5CF6)', text: 'GRADED', bars: [85, 70, 90, 75, 95] },
      },
      {
        label: 'Motion Graphics',
        before: { gradient: 'linear-gradient(135deg, #374151, #1f2937, #111827)', text: 'PLAIN', bars: [30, 25, 45, 20, 35] },
        after: { gradient: 'linear-gradient(135deg, #2563EB, #06B6D4, #8B5CF6)', text: 'ANIMATED', bars: [90, 85, 80, 95, 88] },
      },
    ],
    techStack: [
      { name: 'Premiere Pro', color: '#9999FF' },
      { name: 'After Effects', color: '#9999FF' },
      { name: 'DaVinci Resolve', color: '#FF6B35' },
      { name: 'Final Cut Pro', color: '#999999' },
      { name: 'CapCut Pro', color: '#00F0FF' },
      { name: 'Audition', color: '#00E4BB' },
    ],
    process: [
      { step: 'Brief', icon: 'search', desc: 'Understand the vision, audience, platform & style requirements' },
      { step: 'Storyboard', icon: 'layers', desc: 'Script outline, shot list & visual plan for the final product' },
      { step: 'Edit', icon: 'video', desc: 'Professional editing — cuts, transitions, pacing & structure' },
      { step: 'Color & Sound', icon: 'palette', desc: 'Cinematic color grading, sound mixing & music licensing' },
      { step: 'Deliver', icon: 'send', desc: 'Export in all formats, platform-optimized, ready to publish' },
    ],
    whyUs: [
      { title: 'Cinematic Quality', desc: 'Hollywood-grade color grading and professional editing techniques.', icon: 'award' },
      { title: 'Platform Optimized', desc: 'Videos tailored for each platform — aspect ratio, length, hooks.', icon: 'smartphone' },
      { title: 'Fast Turnaround', desc: 'Reels in 24-48 hours. Full videos in 5-7 business days.', icon: 'zap' },
      { title: 'Engagement Focused', desc: 'Editing techniques proven to boost retention and engagement.', icon: 'trending_up' },
    ],

    faqs: [
      { q: 'What video formats do you deliver?', a: 'We deliver in MP4, MOV, and any platform-specific format you need. We optimize for YouTube (16:9), Instagram/TikTok (9:16), and Facebook/LinkedIn (1:1).' },
      { q: 'Do you provide raw footage shooting?', a: 'We specialize in post-production (editing, effects, grading). However, we can recommend trusted videography partners for shooting.' },
      { q: 'How fast can you deliver a reel?', a: 'Reels and short-form content can be delivered within 24-48 hours. Longer videos take 5-7 business days depending on complexity.' },
      { q: 'Can you do ongoing monthly video editing?', a: 'Yes! We offer monthly retainer packages for consistent content — ideal for YouTube channels, brands, and social media managers.' },
      { q: 'Do you handle music licensing?', a: 'Yes, we use royalty-free music libraries and can handle commercial licensing for your specific needs.' },
    ],
    relatedServices: ['design', 'marketing'],
  },

  /* ─── 4. DIGITAL MARKETING ────────────────────────────── */
  marketing: {
    id: 'marketing',
    title: 'Digital Marketing',
    headline: 'Ads That Convert,\nGrowth That Lasts',
    tagline: 'Paid Ads · Content · Social · Analytics — data-driven growth',
    color: '#10B981',
    icon: 'megaphone',
    description: 'Full-funnel digital marketing across Facebook, Instagram, LinkedIn, Google, TikTok, Snapchat, and WhatsApp. We build data-driven campaigns that maximize ROAS and grow your brand.',
    subServices: [
      { title: 'Paid Advertising', icon: 'trending_up', desc: 'Facebook, Google, TikTok, LinkedIn & Snapchat ad campaigns', color: '#2563EB' },
      { title: 'Content Strategy', icon: 'layers', desc: 'Content calendars, copywriting & visual content production', color: '#EC4899' },
      { title: 'Community Management', icon: 'users', desc: 'Social media management, engagement & brand voice building', color: '#8B5CF6' },
      { title: 'Analytics & Reporting', icon: 'trending_up', desc: 'Data dashboards, conversion tracking & performance insights', color: '#F59E0B' },
      { title: 'WhatsApp Marketing', icon: 'phone', desc: 'Broadcast campaigns, chatbots & customer engagement flows', color: '#25D366' },
    ],
    platforms: [
      { name: 'Facebook', color: '#1877F2' },
      { name: 'Instagram', color: '#E4405F' },
      { name: 'LinkedIn', color: '#0A66C2' },
      { name: 'Google Ads', color: '#4285F4' },
      { name: 'TikTok', color: '#000000' },
      { name: 'Snapchat', color: '#FFFC00' },
      { name: 'WhatsApp', color: '#25D366' },
    ],
    techStack: [
      { name: 'Meta Ads', color: '#1877F2' },
      { name: 'Google Ads', color: '#4285F4' },
      { name: 'TikTok Ads', color: '#EE1D52' },
      { name: 'Mailchimp', color: '#FFE01B' },
      { name: 'Hootsuite', color: '#143059' },
      { name: 'HubSpot', color: '#FF7A59' },
      { name: 'Google Analytics', color: '#E37400' },
      { name: 'Hotjar', color: '#FD3A5C' },
    ],
    process: [
      { step: 'Research', icon: 'search', desc: 'Audience analysis, competitor research & market opportunity mapping' },
      { step: 'Strategy', icon: 'target', desc: 'Campaign goals, funnel design, budget allocation & KPIs' },
      { step: 'Create', icon: 'palette', desc: 'Ad creatives, copy, landing pages & tracking pixel setup' },
      { step: 'Launch', icon: 'send', desc: 'Campaign deployment with proper targeting & bid optimization' },
      { step: 'Optimize', icon: 'trending_up', desc: 'A/B testing, audience refinement & continuous ROAS improvement' },
    ],
    whyUs: [
      { title: 'Data-Driven', desc: 'Every decision backed by analytics, not guesswork.', icon: 'trending_up' },
      { title: 'Multi-Platform', desc: 'Unified campaigns across Facebook, Google, TikTok & more.', icon: 'globe' },
      { title: 'ROI Focused', desc: 'We optimize for conversions and revenue, not vanity metrics.', icon: 'target' },
      { title: 'Transparent Reporting', desc: 'Weekly reports with clear metrics, insights & next steps.', icon: 'award' },
    ],

    faqs: [
      { q: 'Which platforms do you advertise on?', a: 'We run campaigns on Facebook, Instagram, LinkedIn, Google (Search & Display), TikTok, Snapchat, and WhatsApp. We recommend the best platforms based on your audience.' },
      { q: 'What is your minimum ad budget?', a: 'We recommend a minimum of $500/month in ad spend for effective campaigns. Our management fees are separate from your ad budget.' },
      { q: 'How quickly will I see results?', a: 'Initial results appear within 1-2 weeks. Campaigns typically hit optimal performance after 4-6 weeks of data collection and optimization.' },
      { q: 'Do you create the ad content?', a: 'Yes! Our team creates ad copy, images, and videos. We also design landing pages for maximum conversion rates.' },
      { q: 'How do you report on performance?', a: 'You get access to a live dashboard plus regular reports (weekly or bi-weekly) with spend, impressions, clicks, conversions, ROAS, and strategic recommendations.' },
    ],
    relatedServices: ['seo', 'design'],
  },

  /* ─── 5. SEO ──────────────────────────────────────────── */
  seo: {
    id: 'seo',
    title: 'SEO Services',
    headline: 'Rank Higher,\nGrow Faster',
    tagline: 'On-Page · Off-Page · Technical SEO — dominate search results',
    color: '#EF4444',
    icon: 'search',
    description: 'Comprehensive SEO solutions covering On-page, Off-page, and Technical SEO. We audit, optimize, and build authority to dominate your niche in search engines.',
    subServices: [
      { title: 'On-Page SEO', icon: 'code', desc: 'Meta tags, headings, content optimization & internal linking', color: '#2563EB' },
      { title: 'Off-Page SEO', icon: 'external_link', desc: 'Link building, guest posting, PR & domain authority growth', color: '#10B981' },
      { title: 'Technical SEO', icon: 'monitor', desc: 'Site speed, crawlability, schema markup & Core Web Vitals', color: '#F59E0B' },
      { title: 'Local SEO', icon: 'map_pin', desc: 'Google Business Profile, local citations & map pack rankings', color: '#EC4899' },
      { title: 'Content Strategy', icon: 'layers', desc: 'Keyword-driven blog posts, pillar pages & topical authority', color: '#8B5CF6' },
    ],
    pillars: [
      { name: 'On-Page SEO', desc: 'Optimize every page element — titles, headings, content, images, internal links, schema markup.', icon: 'code', color: '#2563EB', items: ['Title & Meta Tags', 'Header Structure', 'Content Optimization', 'Image Alt Text', 'Internal Linking', 'Schema Markup'] },
      { name: 'Off-Page SEO', desc: 'Build real authority through ethical link building, brand mentions, and digital PR.', icon: 'external_link', color: '#10B981', items: ['Guest Posting', 'Link Building', 'Brand Mentions', 'Social Signals', 'Forum Outreach', 'Influencer Collab'] },
      { name: 'Technical SEO', desc: 'Ensure search engines can crawl, index, and rank your site efficiently.', icon: 'monitor', color: '#F59E0B', items: ['Site Speed', 'Core Web Vitals', 'Crawl Budget', 'XML Sitemaps', 'HTTPS Migration', 'Mobile-First'] },
    ],
    techStack: [
      { name: 'SEMrush', color: '#FF642D' },
      { name: 'Ahrefs', color: '#2563EB' },
      { name: 'Google SC', color: '#4285F4' },
      { name: 'Screaming Frog', color: '#73C41D' },
      { name: 'Moz', color: '#1DA1F2' },
      { name: 'Surfer SEO', color: '#29B6F6' },
      { name: 'GA4', color: '#E37400' },
      { name: 'PageSpeed', color: '#4285F4' },
    ],
    process: [
      { step: 'Audit', icon: 'search', desc: 'Full technical SEO audit, competitor analysis & opportunity mapping' },
      { step: 'Research', icon: 'target', desc: 'Keyword research, search intent analysis & content gap identification' },
      { step: 'Optimize', icon: 'code', desc: 'On-page fixes, content optimization & technical improvements' },
      { step: 'Build', icon: 'external_link', desc: 'Link building, content creation & authority development' },
      { step: 'Monitor', icon: 'trending_up', desc: 'Rank tracking, traffic analysis & continuous optimization' },
    ],
    whyUs: [
      { title: 'White-Hat Only', desc: 'Ethical, sustainable SEO that builds lasting authority.', icon: 'award' },
      { title: 'Data-Driven', desc: 'Every action backed by keyword data and analytics.', icon: 'trending_up' },
      { title: 'Proven Results', desc: 'Average 200% traffic increase within 6 months for our clients.', icon: 'zap' },
      { title: 'Monthly Reporting', desc: 'Transparent rank tracking, traffic reports & ROI analysis.', icon: 'target' },
    ],

    faqs: [
      { q: 'How long does SEO take to show results?', a: 'SEO is a long-term strategy. You can see initial improvements in 3-4 months, with significant results in 6-12 months depending on competition level.' },
      { q: 'Do you guarantee first page rankings?', a: 'No one can honestly guarantee specific rankings. What we guarantee is clear improvement in rankings, traffic, and conversions through proven methods.' },
      { q: 'What is your link building approach?', a: 'We use ethical, white-hat link building: guest posts on relevant sites, digital PR, broken link building, and content-driven outreach. No PBNs or spam.' },
      { q: 'Do you provide content writing?', a: 'Yes! Our SEO content writers create keyword-optimized blog posts, landing pages, and pillar content as part of our Standard and Premium plans.' },
      { q: 'How do you track and report progress?', a: 'We track keyword rankings, organic traffic, backlinks, and conversions using SEMrush, Google Analytics, and Search Console, with regular detailed reports.' },
    ],
    relatedServices: ['marketing', 'development'],
  },
};

export const SERVICE_PAGE_IDS = Object.keys(SERVICE_PAGES);
