
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, ColorBlindnessMode } from '../../types';
import { TRANSLATIONS } from '../constants';

interface AppContextType {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  
  // Accessibility State - Enhanced
  accessibilityPanelOpen: boolean;
  setAccessibilityPanelOpen: (isOpen: boolean) => void;
  
  // Vision
  dyslexiaFont: boolean;
  toggleDyslexiaFont: () => void;
  colorBlindnessMode: ColorBlindnessMode;
  setColorBlindnessMode: (mode: ColorBlindnessMode) => void;
  textSize: 'normal' | 'lg' | 'xl';
  setTextSize: (size: 'normal' | 'lg' | 'xl') => void;
  saturation: 'normal' | 'low' | 'high' | 'mono';
  setSaturation: (sat: 'normal' | 'low' | 'high' | 'mono') => void;
  cursorBig: boolean;
  setCursorBig: (isBig: boolean) => void;

  // Cognitive
  spacing: 'normal' | 'lg' | 'xl';
  setSpacing: (space: 'normal' | 'lg' | 'xl') => void;
  stopAnimations: boolean;
  setStopAnimations: (stop: boolean) => void;
  readingGuide: boolean;
  setReadingGuide: (active: boolean) => void;

  resetAccessibility: () => void;

  // Navigation State
  route: string;
  navigate: (path: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [language, setLanguageState] = useState<Language>(Language.EN);
  const [accessibilityPanelOpen, setAccessibilityPanelOpen] = useState(false);
  
  // Accessibility Defaults
  const [dyslexiaFont, setDyslexiaFont] = useState(false);
  const [colorBlindnessMode, setColorBlindnessMode] = useState<ColorBlindnessMode>('none');
  const [textSize, setTextSize] = useState<'normal' | 'lg' | 'xl'>('normal');
  const [spacing, setSpacing] = useState<'normal' | 'lg' | 'xl'>('normal');
  const [saturation, setSaturation] = useState<'normal' | 'low' | 'high' | 'mono'>('normal');
  const [cursorBig, setCursorBig] = useState(false);
  const [stopAnimations, setStopAnimations] = useState(false);
  const [readingGuide, setReadingGuide] = useState(false);

  // Navigation State
  const getInitialRoute = () => {
    try {
        return window.location.pathname || '/';
    } catch (e) {
        return '/';
    }
  };
  
  const [route, setRoute] = useState(getInitialRoute());

  const navigate = (path: string) => {
    try {
        window.history.pushState({}, '', path);
    } catch (e) {
        console.warn("Navigation URL update failed (likely sandboxed environment). Continuing with internal state.", e);
    }
    setRoute(path);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handlePopState = () => {
      try {
        setRoute(window.location.pathname || '/');
      } catch (e) {
        setRoute('/');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Theme & Accessibility Effects
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    const html = window.document.documentElement;
    
    // Apply Theme
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);

    // --- Accessibility Applications (Applying to HTML for global scope) ---
    
    // 1. Dyslexia
    if (dyslexiaFont) html.classList.add('dyslexia-mode');
    else html.classList.remove('dyslexia-mode');

    // 2. Color Filters (SVG Filters)
    html.classList.remove('cb-protanopia', 'cb-deuteranopia', 'cb-tritanopia', 'cb-grayscale', 'cb-contrast');
    if (colorBlindnessMode !== 'none') html.classList.add(`cb-${colorBlindnessMode}`);

    // 3. Text Size (Scaling REMs)
    html.classList.remove('access-text-lg', 'access-text-xl');
    if (textSize !== 'normal') html.classList.add(`access-text-${textSize}`);

    // 4. Spacing
    html.classList.remove('access-spacing-lg', 'access-spacing-xl');
    if (spacing !== 'normal') html.classList.add(`access-spacing-${spacing}`);

    // 5. Saturation
    // Handled via Overlay in Navbar.tsx to prevent fixed position breaking
    
    // 6. Cursor
    if (cursorBig) html.classList.add('access-cursor-big');
    else html.classList.remove('access-cursor-big');

    // 7. Animation
    if (stopAnimations) html.classList.add('access-stop-animations');
    else html.classList.remove('access-stop-animations');
    
  }, [theme, dyslexiaFont, colorBlindnessMode, textSize, spacing, saturation, cursorBig, stopAnimations]);

  // Reading Guide Effect
  useEffect(() => {
    if (!readingGuide) {
        const existing = document.getElementById('reading-guide-bar');
        if (existing) existing.remove();
        document.body.classList.remove('reading-guide-active');
        return;
    }

    document.body.classList.add('reading-guide-active');
    const guide = document.createElement('div');
    guide.id = 'reading-guide-bar';
    guide.style.position = 'fixed';
    guide.style.left = '0';
    guide.style.width = '100%';
    guide.style.height = '15px';
    guide.style.backgroundColor = 'rgba(243, 188, 60, 0.4)'; // Brand Gold Transparent
    guide.style.borderTop = '2px solid #f3bc3c';
    guide.style.borderBottom = '2px solid #f3bc3c';
    guide.style.boxShadow = '0 0 20px rgba(0,0,0,0.2)';
    guide.style.zIndex = '9999';
    guide.style.pointerEvents = 'none'; // Click through
    guide.style.transform = 'translateY(-50%)';
    guide.style.top = '50%';
    document.body.appendChild(guide);

    const moveGuide = (e: MouseEvent) => {
        guide.style.top = `${e.clientY}px`;
    };

    window.addEventListener('mousemove', moveGuide);

    return () => {
        window.removeEventListener('mousemove', moveGuide);
        if (guide.parentElement) guide.remove();
    }
  }, [readingGuide]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleDyslexiaFont = () => {
    setDyslexiaFont(prev => !prev);
  };

  const resetAccessibility = () => {
    setDyslexiaFont(false);
    setColorBlindnessMode('none');
    setTextSize('normal');
    setSpacing('normal');
    setSaturation('normal');
    setCursorBig(false);
    setStopAnimations(false);
    setReadingGuide(false);
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (path: string): string => {
    const keys = path.split('.');
    let current: any = TRANSLATIONS[language];
    for (const key of keys) {
      if (current[key] === undefined) return path;
      current = current[key];
    }
    return current as string;
  };

  return (
    <AppContext.Provider value={{ 
      theme, 
      toggleTheme, 
      language, 
      setLanguage, 
      t,
      accessibilityPanelOpen,
      setAccessibilityPanelOpen,
      dyslexiaFont, toggleDyslexiaFont,
      colorBlindnessMode, setColorBlindnessMode,
      textSize, setTextSize,
      spacing, setSpacing,
      saturation, setSaturation,
      cursorBig, setCursorBig,
      stopAnimations, setStopAnimations,
      readingGuide, setReadingGuide,
      resetAccessibility,
      route,
      navigate
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
