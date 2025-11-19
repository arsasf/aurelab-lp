
export enum Language {
  EN = 'en',
  ID = 'id',
  DE = 'de',
  ES = 'es',
  NL = 'nl',
  JA = 'ja',
  ZH = 'zh',
  KO = 'ko'
}

export type ColorBlindnessMode = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'grayscale' | 'contrast';

export interface NavItem {
  label: string;
  href: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Translation {
  common: {
    orderNow: string;
    readMore: string;
    readArticle: string;
    close: string;
    writtenBy: string;
    bestValue: string;
    choose: string;
    learnMore: string;
    openCollaboration: string;
    sendMessage: string;
    sending: string;
    messageSent: string;
    backToHome: string;
    general: string;
  };
  hero: {
    title: string;
    tagline: string;
    subtitle: string;
    cta: string;
  };
  nav: {
    solutions: string; 
    company: string;   
    innovation: string; 
    resources: string; 
    
    appscript: string; 
    games: string;
    about: string;
    philosophy: string;
    vision: string;
    team: string;
    roadmap: string;
    blog: string;
    faq: string;
    contact: string;
    testimonials: string;
  };
  pages: {
    appscript: {
      badge: string;
      investment: string;
      upgrade: string;
    };
    games: {
      heroSubtitle: string;
      universalProfiles: string;
      kvkDashboard: string;
      oneTimePayment: string;
      selectTier: string;
      communityTitle: string;
      testimonialsTitle: string;
      testimonialsSubtitle: string;
    };
    blog: {
      subtitle: string;
      category: string;
    };
    faq: {
      subtitle: string;
    }
  };
  sections: {
    aboutTitle: string;
    aboutStory: string;
    aboutStory2: string;
    aboutConclusion: string;
    philosophyTitle: string;
    philosophySubtitle: string;
    foundationTitle: string;
    meaningTitle: string;
    logoTitle: string;
    leavesTitle: string;
    visionTitle: string;
    visionQuote: string;
    missionTitle: string;
    productsTitle: string;
    productsSubtitle: string;
    contactTitle: string;
    infoTitle: string;
    faqTitle: string;
    hoursTitle: string;
    locationTitle: string;
    locationSubtitle: string;
    testimonialTitle: string;
    testimonialSubtitle: string;
  };
  accessibility: {
    title: string;
    panelTitle: string;
    reset: string;
    categories: {
      vision: string;
      cognitive: string;
      interaction: string;
    };
    features: {
      textSize: string;
      spacing: string;
      dyslexia: string;
      cursor: string;
      saturation: string;
      contrast: string;
      animation: string;
      readingGuide: string;
    };
    modes: {
      none: string;
      protanopia: string;
      deuteranopia: string;
      tritanopia: string;
      grayscale: string;
      contrast: string;
    }
  };
}

export interface TeamMember {
  name: string;
  role: string;
  image?: string;
  origin?: string; // Asal Daerah
  reason?: string; // Alasan Bergabung
  bio?: string;
  skills?: string[];
  instagram?: string;
  linkedin?: string;
}

export interface TeamGroup {
  id: string;
  name: string;
  members: TeamMember[];
}

export interface RoadmapItem {
  year: string;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'upcoming';
}

export interface PhilosophyItem {
  title: string;
  desc: string;
  icon?: any;
}

export interface MeaningItem {
  term: string;
  meaning: string;
}

export interface LogoItem {
  symbol: string;
  meaning: string;
  description: string;
}

export interface ProductItem {
  title: string;
  desc: string;
  details: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  image?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Added content field
  date: string;
  author: string;
  category: string;
  image: string;
}
