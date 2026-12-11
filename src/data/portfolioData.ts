export type PageId = 'home' | 'about' | 'portfolio' | 'services' | 'contact';

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  category: string;
  title: string;
  subtitle: string;
  targetPage: PageId;
  ctaLabel: string;
}

export interface ProjectItem {
  id: 'evergreen' | 'luxurySalon' | 'restaurant';
  indexLabel: string;
  title: string;
  industry: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    surfaceClass: string;
    textClass: string;
    accentClass: string;
  };
  highlights: string[];
  capabilities: string[];
  mockupContent: {
    brandName: string;
    tagline: string;
    navItems: string[];
    heroHeading: string;
    heroCta: string;
    cards: { title: string; detail: string }[];
  };
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  websiteTypeValue: string;
  description: string;
  deliverables: string[];
  iconName:
    | 'building'
    | 'sparkles'
    | 'utensils'
    | 'shoppingBag'
    | 'layout'
    | 'palette'
    | 'smartphone'
    | 'refresh';
}

export const IMAGES = {
  heroStudio: '/src/assets/images/hero_studio_showcase_1797005909084.jpg',
  evergreen: '/src/assets/images/project_evergreen_outdoor_1797005909467.jpg',
  luxurySalon: '/src/assets/images/project_luxury_salon_1797005910426.jpg',
  restaurant: '/src/assets/images/project_fine_restaurant_1797005910147.jpg',
  ecommerce: '/src/assets/images/hero_ecommerce_craft_1797005911357.jpg',
  portraitPlaceholder: '/src/assets/images/maham_editorial_frame_1797005911016.jpg',
  attachedPortrait: '/assets/aistudio/IMG_20261211_211306_714_e7057459.png',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'studio-craft',
    image: IMAGES.heroStudio,
    alt: 'Modern creative web design studio workspace in midnight navy and champagne gold',
    category: 'Creative Direction · Web Architecture',
    title: 'Tailored Digital Flagships for Modern Businesses',
    subtitle:
      'Strategic design systems and clean front-end engineering crafted for international brands across the USA, UK, Canada, and Australia.',
    targetPage: 'portfolio',
    ctaLabel: 'Explore Portfolio',
  },
  {
    id: 'evergreen-showcase',
    image: IMAGES.evergreen,
    alt: 'Evergreen Outdoor Living luxury garden and patio architecture',
    category: 'Project 01 · Architecture & Landscaping',
    title: 'Evergreen Outdoor Living',
    subtitle:
      'Forest green and warm cream editorial presentation with responsive project galleries and structured consultation pathways.',
    targetPage: 'portfolio',
    ctaLabel: 'View Case Study',
  },
  {
    id: 'salon-showcase',
    image: IMAGES.luxurySalon,
    alt: 'Luxury Beauty Salon travertine arches and champagne gold interior',
    category: 'Project 02 · Beauty & Wellness',
    title: 'Luxury Beauty Salon Experience',
    subtitle:
      'Serene hospitality-inspired web presence pairing service menus, visual sliders, and seamless appointment inquiries.',
    targetPage: 'portfolio',
    ctaLabel: 'View Case Study',
  },
  {
    id: 'restaurant-showcase',
    image: IMAGES.restaurant,
    alt: 'Upscale contemporary fine dining restaurant interior and artisanal cuisine',
    category: 'Project 03 · Culinary & Hospitality',
    title: 'Fine Dining & Restaurant Showcase',
    subtitle:
      'Atmospheric food photography, interactive menu layouts, and clear reservation navigation across desktop and mobile.',
    targetPage: 'portfolio',
    ctaLabel: 'View Case Study',
  },
  {
    id: 'ecommerce-showcase',
    image: IMAGES.ecommerce,
    alt: 'Minimalist luxury e-commerce storefront display on laptop and stone plinths',
    category: 'Digital Retail · Brand Storefronts',
    title: 'Refined Online Storefronts & Landing Pages',
    subtitle:
      'Clear product storytelling, responsive browsing, and purposeful calls-to-action built around customer trust.',
    targetPage: 'services',
    ctaLabel: 'Explore Services',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'evergreen',
    indexLabel: 'Project 01',
    title: 'Evergreen Outdoor Living',
    industry: 'Landscaping & Outdoor Architecture',
    summary:
      'A serene, nature-rooted web presence built with forest green and warm cream branding to present bespoke residential landscapes.',
    description:
      'Designed for an outdoor living and landscape design business, Evergreen Outdoor Living pairs large garden photography with calm editorial typography, interactive image sliders, and structured service navigation so homeowners can explore projects effortlessly on any device.',
    image: IMAGES.evergreen,
    imageAlt: 'Evergreen Outdoor Living website showcase featuring lush garden pergola and limestone pavers',
    palette: {
      primary: '#1B3B2B',
      secondary: '#FAF6EE',
      accent: '#B68D40',
      surfaceClass: 'bg-[#173024]',
      textClass: 'text-[#FAF6EE]',
      accentClass: 'text-[#D4B475]',
    },
    highlights: [
      'Forest green and warm cream visual branding',
      'Full-width garden and outdoor living image sliders',
      'Clean section hierarchy and editorial typography',
      'Responsive desktop, tablet, and mobile layouts',
      'Functional navigation and inquiry call-to-action flows',
    ],
    capabilities: [
      'Responsive Layout',
      'Interactive Image Sliders',
      'Custom Brand Palette',
      'Service Showcase Architecture',
    ],
    mockupContent: {
      brandName: 'EVERGREEN',
      tagline: 'Outdoor Living & Landscape Design',
      navItems: ['Spaces', 'Services', 'Gallery', 'Inquire'],
      heroHeading: 'Timeless Gardens & Architectural Patios',
      heroCta: 'Schedule Consultation',
      cards: [
        { title: 'Stone & Hardscaping', detail: 'Custom limestone terraces and walkways' },
        { title: 'Cedar Pergolas', detail: 'Handcrafted outdoor dining structures' },
      ],
    },
  },
  {
    id: 'luxurySalon',
    indexLabel: 'Project 02',
    title: 'Luxury Beauty Salon',
    industry: 'Beauty, Hair & Wellness Studio',
    summary:
      'An American-style luxury salon website combining warm travertine elegance, animated brand motion, and streamlined booking sections.',
    description:
      'Crafted to reflect the calm, high-touch experience of an upscale beauty salon, this website blends sophisticated neutral tones with animated visual elements, curated treatment sliders, service menus, and direct contact and social channels.',
    image: IMAGES.luxurySalon,
    imageAlt: 'Luxury Beauty Salon interior with travertine arches and champagne gold mirrors',
    palette: {
      primary: '#231C1E',
      secondary: '#F8F2EC',
      accent: '#C9A66B',
      surfaceClass: 'bg-[#261E21]',
      textClass: 'text-[#FAF5F0]',
      accentClass: 'text-[#E3C58E]',
    },
    highlights: [
      'Sophisticated American luxury salon visual aesthetic',
      'Animated logo and editorial visual presentation concept',
      'Curated image sliders for studio ambiance and services',
      'Structured treatment menu and booking inquiry sections',
      'Functional contact and social media connectivity',
    ],
    capabilities: [
      'Luxury Editorial UI',
      'Animated Brand Motion',
      'Services & Booking Flow',
      'Mobile-First Navigation',
    ],
    mockupContent: {
      brandName: 'MAISON LUMIÈRE',
      tagline: 'Luxury Hair & Beauty Atelier',
      navItems: ['Treatments', 'Atelier', 'Gallery', 'Book'],
      heroHeading: 'Refined Rituals in Hair & Skin Care',
      heroCta: 'Book Appointment',
      cards: [
        { title: 'Signature Styling', detail: 'Bespoke color, gloss, and precision cuts' },
        { title: 'Botanical Facials', detail: 'Restorative skin rituals in private suites' },
      ],
    },
  },
  {
    id: 'restaurant',
    indexLabel: 'Project 03',
    title: 'Restaurant Website',
    industry: 'Fine Dining & Culinary Hospitality',
    summary:
      'An appetizing, atmospheric hospitality site uniting rich culinary photography, categorized menu sections, and clear reservation pathways.',
    description:
      'Built to convey warmth and culinary craftsmanship from the very first scroll, this restaurant website highlights signature dishes through smooth sliders, organizes seasonal menus for quick scanning, and makes table reservations or direct inquiries effortless on mobile and desktop.',
    image: IMAGES.restaurant,
    imageAlt: 'Contemporary restaurant dining table with gourmet dish and warm candlelight',
    palette: {
      primary: '#1E1612',
      secondary: '#FAF6F0',
      accent: '#C9A66B',
      surfaceClass: 'bg-[#1F1713]',
      textClass: 'text-[#FAF6F0]',
      accentClass: 'text-[#D8B574]',
    },
    highlights: [
      'High-impact culinary and dining room photography',
      'Clear, scannable seasonal menu presentation',
      'Smooth image sliders showcasing dishes and ambiance',
      'Accessible table reservation and contact pathways',
      'Responsive multi-device navigation and layout',
    ],
    capabilities: [
      'Culinary Visual Storytelling',
      'Structured Menu Layout',
      'Reservation & Contact UI',
      'Interactive Gallery Slider',
    ],
    mockupContent: {
      brandName: 'ALDER & HEARTH',
      tagline: 'Contemporary Seasonal Kitchen',
      navItems: ['Menu', 'Dining Room', 'Private Events', 'Reserve'],
      heroHeading: 'Wood-Fired Cuisine & Curated Evenings',
      heroCta: 'Reserve a Table',
      cards: [
        { title: 'Evening Tasting', detail: 'Seasonal starters, mains, and cellar pairings' },
        { title: 'Private Dining', detail: 'Intimate gatherings and chef tables' },
      ],
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-websites',
    number: '01',
    title: 'Business Website Development',
    websiteTypeValue: 'Business Website',
    description:
      'Complete, custom-crafted company websites designed to communicate credibility, clarify your offerings, and guide international visitors toward getting in touch.',
    deliverables: ['Custom Brand Architecture', 'Clear Service Pages', 'Lead Capture Integration'],
    iconName: 'building',
  },
  {
    id: 'salon-spa',
    number: '02',
    title: 'Beauty Salon & Spa Websites',
    websiteTypeValue: 'Beauty Salon & Spa Website',
    description:
      'Refined, serene digital experiences featuring elegant treatment menus, studio photography sliders, and effortless appointment inquiry pathways.',
    deliverables: ['Service & Pricing Menus', 'Booking Flow Integration', 'Visual Gallery Sliders'],
    iconName: 'sparkles',
  },
  {
    id: 'restaurant-cafe',
    number: '03',
    title: 'Restaurant & Cafe Websites',
    websiteTypeValue: 'Restaurant & Cafe Website',
    description:
      'Atmospheric hospitality websites that showcase your culinary craft, organize menus clearly on mobile devices, and simplify table reservations.',
    deliverables: ['Interactive Menu Sections', 'Location & Hours Clarity', 'Reservation Inquiries'],
    iconName: 'utensils',
  },
  {
    id: 'ecommerce',
    number: '04',
    title: 'E-commerce Website Design',
    websiteTypeValue: 'E-commerce Website',
    description:
      'Clean, trustworthy online storefronts that present your products with editorial clarity, intuitive category navigation, and smooth checkout readiness.',
    deliverables: ['Product Showcase Layouts', 'Collection Filtering', 'Trust-Focused Checkout UI'],
    iconName: 'shoppingBag',
  },
  {
    id: 'landing-page',
    number: '05',
    title: 'Landing Page Design',
    websiteTypeValue: 'Landing Page Design',
    description:
      'Focused single-page campaign destinations built around one clear message, logical section flow, and frictionless inquiry actions.',
    deliverables: ['Focused Messaging Flow', 'Conversion-Ready CTAs', 'Fast-Loading Media'],
    iconName: 'layout',
  },
  {
    id: 'portfolio',
    number: '06',
    title: 'Portfolio Website Design',
    websiteTypeValue: 'Portfolio Website',
    description:
      'Distinctive personal and studio portfolios that frame photography, case studies, and creative work with museum-grade spacing and typography.',
    deliverables: ['Case Study Presentation', 'Lightbox Media Galleries', 'Personal Brand Framing'],
    iconName: 'palette',
  },
  {
    id: 'responsive-dev',
    number: '07',
    title: 'Responsive Website Development',
    websiteTypeValue: 'Responsive Website Development',
    description:
      'Thoughtfully engineered front-end builds that adapt fluidly across wide desktop displays, laptops, tablets, and mobile phones.',
    deliverables: ['Cross-Device Breakpoints', 'Touch-Friendly Controls', 'Accessible Markup'],
    iconName: 'smartphone',
  },
  {
    id: 'redesign',
    number: '08',
    title: 'Website Redesign & Improvements',
    websiteTypeValue: 'Website Redesign & Improvements',
    description:
      'Thoughtful visual and structural upgrades for existing websites—modernizing typography, navigation clarity, mobile usability, and polish.',
    deliverables: ['Visual Modernization', 'Navigation Simplification', 'Mobile Usability Fixes'],
    iconName: 'refresh',
  },
];

export const WEBSITE_BENEFITS = [
  {
    title: 'Build Trust and Credibility',
    description:
      'A composed, thoughtfully designed website immediately signals professionalism and care to first-time visitors comparing options.',
  },
  {
    title: 'Showcase Products and Services',
    description:
      'Structured layouts and high-resolution galleries allow prospective clients to understand exactly what you offer without confusion.',
  },
  {
    title: 'Reach More Potential Customers',
    description:
      'Accessible, search-friendly pages make your business discoverable across cities and time zones—from New York and London to Toronto and Sydney.',
  },
  {
    title: 'Make It Easier for Customers to Contact Businesses',
    description:
      'Clear inquiry forms, direct email buttons, and mobile-ready messaging links remove friction when a prospect is ready to reach out.',
  },
  {
    title: 'Strengthen Online Presence',
    description:
      'A cohesive visual identity unifies your website with your social channels and brand materials so every touchpoint feels intentional.',
  },
];

export const WHY_CHOOSE_MY_WORK = [
  {
    title: 'Modern and Unique Designs',
    description:
      'Each layout is tailored to your industry and brand personality rather than forcing your business into a generic template.',
  },
  {
    title: 'Mobile-Friendly Layouts',
    description:
      'Every section, slider, and button is crafted to read cleanly and respond comfortably on smartphones, tablets, and desktops.',
  },
  {
    title: 'User-Friendly Navigation',
    description:
      'Visitors find services, portfolios, and contact options effortlessly through clear hierarchy and intuitive menus.',
  },
  {
    title: 'Beautiful Visual Presentation',
    description:
      'Balanced typography, generous breathing room, and curated imagery elevate how customers perceive your business.',
  },
  {
    title: 'Functional Features',
    description:
      'Interactive sliders, responsive previews, and validated contact forms work reliably as genuine tools for your business.',
  },
  {
    title: 'Attention to Detail',
    description:
      'Careful alignment, consistent spacing, accessible contrast, and smooth micro-interactions distinguish polished craft.',
  },
  {
    title: 'Professional Communication',
    description:
      'Clear updates, attentive listening to your requirements, and collaborative refinement from initial brief to final delivery.',
  },
];

export const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Understanding Client Requirements',
    description:
      'We begin by clarifying your business goals, target audience, preferred aesthetic direction, and the essential pages or features your website needs.',
  },
  {
    step: '02',
    title: 'Planning & Creative Design',
    description:
      'I structure the user journey, establish a cohesive color palette and typography system, and compose clean visual layouts tailored to your brand.',
  },
  {
    step: '03',
    title: 'Website Development',
    description:
      'Designs are translated into clean, responsive, semantic front-end code with smooth sliders, clear navigation, and functional inquiry integrations.',
  },
  {
    step: '04',
    title: 'Testing & Optimization',
    description:
      'Every page is carefully checked across desktop, tablet, and mobile viewports for layout stability, visual contrast, accessibility, and interactive behavior.',
  },
  {
    step: '05',
    title: 'Final Delivery',
    description:
      'Once reviewed and refined together, your completed website is prepared for launch with clean, maintainable code and straightforward guidance.',
  },
];

export const CORE_CAPABILITIES = [
  {
    title: 'Editorial UI & Visual Design',
    description:
      'Crafting refined typographic hierarchies, balanced color systems, and luxury-grade layouts aligned with modern international agency standards.',
  },
  {
    title: 'Responsive Front-End Development',
    description:
      'Building clean, semantic, multi-device interfaces that feel cohesive across wide monitors, laptops, tablets, and mobile phones.',
  },
  {
    title: 'Interactive Sliders & Motion',
    description:
      'Implementing smooth hero carousels, project galleries, and subtle transitions that guide attention without distracting from the message.',
  },
  {
    title: 'Industry-Specific Presentation',
    description:
      'Adapting visual tone and content structure naturally for landscaping, beauty salons, restaurants, e-commerce, and corporate services.',
  },
  {
    title: 'Conversion-Focused Structure',
    description:
      'Organizing headlines, service overviews, and clear calls-to-action so visitors understand your value and know how to get in touch.',
  },
  {
    title: 'Collaborative Client Workflow',
    description:
      'Translating business requirements into thoughtful digital experiences through attentive communication and structured milestones.',
  },
];
