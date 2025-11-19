
import React, { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { LANGUAGES } from '../../constants';
import { ColorBlindnessMode } from '../../../types';
import { Menu, X, Globe, Sun, Moon, Eye, ChevronDown, ArrowRight, User, BookOpen, Mail, Sprout, Zap, Layers, Type, MousePointer, Palette, Activity, MoveVertical, RefreshCcw } from 'lucide-react';
import { Button } from '../ui/Button';


export const Navbar: React.FC = () => {
  const { 
    theme, toggleTheme, 
    language, setLanguage, 
    t,
    // Accessibility State
    accessibilityPanelOpen, setAccessibilityPanelOpen,
    dyslexiaFont, toggleDyslexiaFont,
    colorBlindnessMode, setColorBlindnessMode,
    textSize, setTextSize,
    spacing, setSpacing,
    saturation, setSaturation,
    cursorBig, setCursorBig,
    stopAnimations, setStopAnimations,
    readingGuide, setReadingGuide,
    resetAccessibility,
    route, navigate
  } = useApp();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Robust Navigation Handler
  const handleNavigation = (id: string, path?: string) => {
    setIsMobileMenuOpen(false);
    setHoveredMenu(null);

    setTimeout(() => {
      if (path) {
        navigate(path);
      } else {
        if (route !== '/') {
          navigate('/');
          setTimeout(() => {
              const element = document.getElementById(id);
              if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
          }, 300);
        } else {
          const element = document.getElementById(id);
          if (element) {
             element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    }, 100);
  };

  // New Professional Nav Structure
  const navStructure = [
    {
      id: 'solutions',
      labelKey: 'nav.solutions',
      icon: Layers,
      items: [
        { key: 'nav.appscript', id: 'appscript', path: '/products/appscript' },
        { key: 'nav.games', id: 'games', path: '/project/games' }
      ]
    },
    { 
      id: 'company', 
      labelKey: 'nav.company', 
      icon: User, 
      items: [
        { key: 'nav.about', id: 'about' }, 
        { key: 'nav.philosophy', id: 'philosophy' }, 
        { key: 'nav.vision', id: 'vision' }, 
        { key: 'nav.team', id: 'team' }
      ] 
    },
    { 
      id: 'innovation', 
      labelKey: 'nav.innovation', 
      icon: Zap, 
      items: [
        { key: 'nav.roadmap', id: 'roadmap' },
      ] 
    },
    { 
      id: 'resources', 
      labelKey: 'nav.resources', 
      icon: BookOpen, 
      items: [
        { key: 'nav.blog', id: 'blog', path: '/blog' },
        { key: 'nav.faq', id: 'info', path: '/resources/faq' },
      ] 
    }
  ];

  const colorBlindOptions: { mode: ColorBlindnessMode; labelKey: string }[] = [
    { mode: 'none', labelKey: 'accessibility.modes.none' },
    { mode: 'contrast', labelKey: 'accessibility.modes.contrast' },
    { mode: 'grayscale', labelKey: 'accessibility.modes.grayscale' },
    { mode: 'protanopia', labelKey: 'accessibility.modes.protanopia' },
    { mode: 'deuteranopia', labelKey: 'accessibility.modes.deuteranopia' },
    { mode: 'tritanopia', labelKey: 'accessibility.modes.tritanopia' },
  ];

  // Determine Saturation Filter Style for Overlay
  const getOverlayStyle = () => {
      if (saturation === 'low') return { backdropFilter: 'saturate(50%)' };
      if (saturation === 'high') return { backdropFilter: 'saturate(150%)' };
      if (saturation === 'mono') return { backdropFilter: 'grayscale(100%)' };
      return {};
  };

  // --- Accessibility Sidebar ---
  const renderAccessibilitySidebar = () => (
    <>
       {/* Backdrop */}
       {accessibilityPanelOpen && (
           <div className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm transition-opacity" onClick={() => setAccessibilityPanelOpen(false)}></div>
       )}
       
       {/* Drawer */}
       <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white dark:bg-[#050f1e] shadow-2xl z-[70] transform transition-transform duration-300 ease-in-out border-l border-slate-200 dark:border-white/10 overflow-y-auto ${accessibilityPanelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
           <div className="p-6">
               <div className="flex justify-between items-center mb-8 border-b border-slate-200 dark:border-white/10 pb-4">
                   <h3 className="text-xl font-bold text-brand-dark dark:text-white flex items-center gap-2">
                       <Eye size={24} className="text-brand-gold" />
                       {t('accessibility.panelTitle')}
                   </h3>
                   <button onClick={() => setAccessibilityPanelOpen(false)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                       <X size={24} />
                   </button>
               </div>
               
               <div className="space-y-8">
                   {/* Section 1: Vision */}
                   <div className="space-y-4">
                       <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">{t('accessibility.categories.vision')}</h4>
                       
                       {/* Text Size */}
                       <div className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
                           <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-200 flex items-center gap-2">
                               <Type size={16} /> {t('accessibility.features.textSize')}
                           </label>
                           <div className="grid grid-cols-3 gap-2">
                               {['normal', 'lg', 'xl'].map((s) => (
                                   <button 
                                      key={s} 
                                      onClick={() => setTextSize(s as any)}
                                      className={`py-2 rounded-lg text-sm font-medium transition-all ${textSize === s ? 'bg-brand-dark text-white dark:bg-brand-gold dark:text-brand-dark shadow-md' : 'bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10'}`}
                                   >
                                      {s === 'normal' ? 'A' : s === 'lg' ? 'A+' : 'A++'}
                                   </button>
                               ))}
                           </div>
                       </div>

                       {/* Color Filter */}
                       <div className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
                            <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-200 flex items-center gap-2">
                               <Palette size={16} /> {t('accessibility.features.contrast')}
                            </label>
                           <div className="grid grid-cols-1 gap-2">
                                {colorBlindOptions.map((opt) => (
                                    <button key={opt.mode} onClick={() => setColorBlindnessMode(opt.mode)} className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-all ${colorBlindnessMode === opt.mode ? 'bg-brand-dark text-white dark:bg-brand-gold dark:text-brand-dark font-bold' : 'bg-white dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/5'}`}>
                                        {t(opt.labelKey)}
                                    </button>
                                ))}
                           </div>
                       </div>

                       {/* Saturation */}
                       <div className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
                           <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-200 flex items-center gap-2">
                               <Activity size={16} /> {t('accessibility.features.saturation')}
                           </label>
                           <div className="grid grid-cols-4 gap-2">
                               {['normal', 'low', 'high', 'mono'].map((s) => (
                                   <button 
                                      key={s} 
                                      onClick={() => setSaturation(s as any)}
                                      className={`py-2 rounded-lg text-xs font-medium transition-all ${saturation === s ? 'bg-brand-dark text-white dark:bg-brand-gold dark:text-brand-dark shadow-md' : 'bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10'}`}
                                   >
                                      {s}
                                   </button>
                               ))}
                           </div>
                       </div>
                   </div>

                   {/* Section 2: Cognitive */}
                   <div className="space-y-4">
                       <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">{t('accessibility.categories.cognitive')}</h4>
                       
                       <button onClick={toggleDyslexiaFont} className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${dyslexiaFont ? 'bg-brand-gold text-brand-dark font-bold shadow-md' : 'bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/5'}`}>
                           <span className="flex items-center gap-2"><Type size={16} /> {t('accessibility.features.dyslexia')}</span>
                           <div className={`w-10 h-5 rounded-full relative transition-colors ${dyslexiaFont ? 'bg-black/20' : 'bg-slate-300 dark:bg-white/20'}`}>
                               <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-transform ${dyslexiaFont ? 'left-6' : 'left-1'}`}></div>
                           </div>
                       </button>

                       <div className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
                           <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-200 flex items-center gap-2">
                               <MoveVertical size={16} /> {t('accessibility.features.spacing')}
                           </label>
                           <div className="grid grid-cols-3 gap-2">
                               {['normal', 'lg', 'xl'].map((s) => (
                                   <button 
                                      key={s} 
                                      onClick={() => setSpacing(s as any)}
                                      className={`py-2 rounded-lg text-sm font-medium transition-all ${spacing === s ? 'bg-brand-dark text-white dark:bg-brand-gold dark:text-brand-dark shadow-md' : 'bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10'}`}
                                   >
                                      {s === 'normal' ? '1x' : s === 'lg' ? '1.5x' : '2x'}
                                   </button>
                               ))}
                           </div>
                       </div>
                       
                       <button onClick={() => setReadingGuide(!readingGuide)} className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${readingGuide ? 'bg-brand-gold text-brand-dark font-bold shadow-md' : 'bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/5'}`}>
                           <span className="flex items-center gap-2"><MoveVertical size={16} /> {t('accessibility.features.readingGuide')}</span>
                           <div className={`w-10 h-5 rounded-full relative transition-colors ${readingGuide ? 'bg-black/20' : 'bg-slate-300 dark:bg-white/20'}`}>
                               <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-transform ${readingGuide ? 'left-6' : 'left-1'}`}></div>
                           </div>
                       </button>
                   </div>

                   {/* Section 3: Interaction */}
                   <div className="space-y-4">
                       <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">{t('accessibility.categories.interaction')}</h4>
                       
                       <div className="grid grid-cols-2 gap-4">
                           <button onClick={() => setCursorBig(!cursorBig)} className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all gap-2 border ${cursorBig ? 'bg-brand-gold text-brand-dark border-brand-gold' : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400'}`}>
                               <MousePointer size={24} />
                               <span className="text-xs font-bold">{t('accessibility.features.cursor')}</span>
                           </button>
                           <button onClick={() => setStopAnimations(!stopAnimations)} className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all gap-2 border ${stopAnimations ? 'bg-brand-gold text-brand-dark border-brand-gold' : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400'}`}>
                               <Activity size={24} />
                               <span className="text-xs font-bold">{t('accessibility.features.animation')}</span>
                           </button>
                       </div>
                   </div>

                   {/* Reset Button */}
                   <button 
                     onClick={resetAccessibility}
                     className="w-full py-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-white/20 text-slate-500 dark:text-slate-400 font-bold flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors mt-8"
                   >
                       <RefreshCcw size={18} /> {t('accessibility.reset')}
                   </button>
               </div>
           </div>
       </div>
    </>
  );

  return (
    <>
      {/* GLOBAL ACCESSIBILITY VISUAL OVERLAY */}
      {/* This overlay handles Saturation/Contrast filters without breaking fixed positioning of the Navbar */}
      <div 
        id="accessibility-overlay"
        className="fixed inset-0 z-[9999] pointer-events-none transition-all duration-300"
        style={getOverlayStyle()}
      />

      {renderAccessibilitySidebar()}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled || isMobileMenuOpen || route !== '/'
            ? 'bg-white/95 dark:bg-[#102b5e]/95 backdrop-blur-md shadow-lg border-b border-slate-200 dark:border-white/10 py-3' 
            : 'bg-transparent border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* --- Logo --- */}
            <button 
              className="flex-shrink-0 flex items-center gap-3 group focus:outline-none z-50 relative cursor-pointer" 
              onClick={() => handleNavigation('hero', '/')}
            >
               <div className="w-10 h-10 md:w-12 md:h-12 transition-transform duration-500 group-hover:scale-105 relative flex items-center justify-center">
                  {!logoError ? (
                    <img 
                      src="/Logo_AureLab.png" 
                      alt="AureLab Logo" 
                      className="w-full h-full object-contain" 
                      onError={() => setLogoError(true)}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-brand-gold to-yellow-600 rounded-xl flex items-center justify-center shadow-md text-brand-dark">
                       <Sprout size={24} strokeWidth={2.5} />
                    </div>
                  )}
               </div>
               <div className="flex flex-col items-start justify-center">
                  <span className="font-sans font-extrabold text-xl md:text-2xl tracking-tight leading-none">
                     <span className="text-brand-dark dark:text-white transition-colors duration-300">Aure</span><span className="text-brand-gold">Lab</span>
                  </span>
                  <span className="hidden md:block font-mono text-[0.55rem] tracking-[0.2em] text-brand-gold uppercase font-bold mt-1">Ignite The Unseen</span>
               </div>
            </button>

            {/* --- Desktop Nav --- */}
            <div className="hidden lg:flex items-center gap-2">
              {navStructure.map((group) => (
                  <div 
                      key={group.id}
                      className="relative group"
                      onMouseEnter={() => setHoveredMenu(group.id)}
                      onMouseLeave={() => setHoveredMenu(null)}
                  >
                      <button className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-brand-dark dark:hover:text-brand-gold hover:bg-slate-100 dark:hover:bg-white/10 transition-all cursor-pointer">
                          <span>{t(group.labelKey)}</span>
                          <ChevronDown size={14} strokeWidth={3} className={`transition-transform duration-300 ${hoveredMenu === group.id ? 'rotate-180 text-brand-gold' : 'text-slate-400'}`} />
                      </button>
                      {/* Dropdown */}
                      <div 
                          className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 w-60 transition-all duration-200 transform origin-top ${
                              hoveredMenu === group.id 
                              ? 'opacity-100 translate-y-0 visible' 
                              : 'opacity-0 -translate-y-2 invisible pointer-events-none'
                          }`}
                      >
                          {/* Transparent bridge */}
                          <div className="absolute -top-4 left-0 w-full h-4 bg-transparent"></div>
                          
                          <div className="bg-white dark:bg-[#0a1c3d] rounded-xl shadow-xl border border-slate-200 dark:border-white/10 overflow-hidden p-2 ring-1 ring-black/5">
                              {group.items.map((item: any) => (
                                  <button
                                      key={item.key}
                                      onClick={() => handleNavigation(item.id, item.path)}
                                      className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10 hover:text-brand-dark dark:hover:text-brand-gold transition-colors group/item flex items-center justify-between cursor-pointer"
                                  >
                                      <span>{t(item.key)}</span>
                                      <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-brand-gold" />
                                  </button>
                              ))}
                          </div>
                      </div>
                  </div>
              ))}
            </div>

            {/* --- Desktop Controls --- */}
            <div className="hidden lg:flex items-center space-x-4 pl-6 border-l border-slate-200 dark:border-white/10 ml-4">
              {/* Accessibility Trigger */}
              <button 
                  onClick={() => setAccessibilityPanelOpen(true)}
                  className={`p-2.5 rounded-full transition-colors ${accessibilityPanelOpen || dyslexiaFont || colorBlindnessMode !== 'none' ? 'bg-brand-gold text-brand-dark ring-2 ring-brand-gold ring-offset-2 dark:ring-offset-[#102b5e]' : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/10'}`}
                  aria-label="Accessibility Settings"
              >
                  <Eye size={18} strokeWidth={2.5} />
              </button>

              {/* Language Toggle */}
              <div className="relative">
                <button onClick={() => setIsLangMenuOpen(!isLangMenuOpen)} className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                  <Globe size={16} className="text-brand-dark dark:text-brand-gold" />
                  <span className="text-xs font-bold text-brand-dark dark:text-white">{language.toUpperCase()}</span>
                </button>
                {isLangMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsLangMenuOpen(false)}></div>
                    <div className="absolute right-0 mt-3 w-40 bg-white dark:bg-[#0a1c3d] rounded-xl shadow-xl py-2 ring-1 ring-black/5 z-20 animate-fade-in-down border border-slate-200 dark:border-white/10 overflow-hidden">
                      {LANGUAGES.map((lang) => (
                        <button key={lang.code} onClick={() => { setLanguage(lang.code); setIsLangMenuOpen(false); }} className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${language === lang.code ? 'text-brand-gold font-bold bg-brand-gold/5' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'}`}>
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Theme Toggle */}
              <button onClick={toggleTheme} className="p-2.5 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors text-brand-dark dark:text-brand-gold">
                {theme === 'dark' ? <Sun size={18} strokeWidth={2.5} /> : <Moon size={18} strokeWidth={2.5} />}
              </button>

               <Button variant="primary" className="!py-2 !px-6 !text-sm" onClick={() => handleNavigation('contact')}>
                  {t('nav.contact')}
               </Button>
            </div>

            {/* --- Mobile Menu Button --- */}
            <div className="lg:hidden flex items-center z-50 relative">
               <button 
                 onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                 className={`p-3 rounded-full transition-colors ${isMobileMenuOpen ? 'bg-slate-100 dark:bg-white/10 text-brand-dark dark:text-white' : 'text-brand-dark dark:text-white hover:bg-slate-100 dark:hover:bg-white/5'}`}
                 aria-label="Toggle Menu"
               >
                 {isMobileMenuOpen ? <X size={26} strokeWidth={2.5} /> : <Menu size={26} strokeWidth={2.5} />}
               </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- Mobile Menu Overlay --- */}
      <div 
        className={`fixed inset-0 z-40 bg-white dark:bg-[#050f1e] lg:hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col ${isMobileMenuOpen ? 'translate-x-0 opacity-100 visible' : 'translate-x-full opacity-0 invisible'}`}
      >
        {/* Header Placeholder */}
        <div className="h-24 flex-shrink-0"></div>

        <div className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-10">
          <div className="space-y-8 pt-4">
            {navStructure.map((group, groupIdx) => (
              <div 
                key={group.id} 
                className={`space-y-4 transition-all duration-500 delay-[${groupIdx * 100}ms] ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              >
                <h3 className="text-brand-gold font-bold uppercase tracking-wider text-xs flex items-center gap-2 border-b border-brand-gold/10 pb-2">
                  <group.icon size={16} /> {t(group.labelKey)}
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {group.items.map((item: any) => (
                    <button 
                      key={item.key}
                      onClick={() => handleNavigation(item.id, item.path)}
                      className="text-left py-4 px-5 rounded-xl bg-slate-50 dark:bg-white/5 active:bg-slate-100 dark:active:bg-white/10 border border-slate-100 dark:border-white/5 text-lg font-bold text-brand-dark dark:text-white transition-all flex justify-between items-center"
                    >
                      {t(item.key)}
                      <ArrowRight size={16} className="text-slate-400 dark:text-slate-500" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className={`mt-8 pt-6 border-t border-slate-200 dark:border-white/10 space-y-6 transition-all duration-700 delay-300 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            
            <button 
                onClick={() => handleNavigation('contact')}
                className="w-full bg-gradient-to-r from-brand-gold to-yellow-600 text-brand-dark py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 active:scale-[0.98] transition-transform"
            >
                <Mail size={20} />
                {t('nav.contact')}
            </button>

            <div className="grid grid-cols-2 gap-4">
               <button onClick={toggleTheme} className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-slate-100 dark:bg-white/5 text-brand-dark dark:text-white border border-slate-200 dark:border-white/5 active:scale-[0.98]">
                  {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
                  <span className="text-xs font-bold uppercase tracking-wider">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
               </button>
               
               <button onClick={() => setAccessibilityPanelOpen(true)} className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-brand-dark dark:text-white active:scale-[0.98] ${dyslexiaFont || colorBlindnessMode !== 'none' ? 'ring-2 ring-brand-gold' : ''}`}>
                  <Eye size={24} />
                  <span className="text-xs font-bold uppercase tracking-wider">Access</span>
               </button>
            </div>

            <div className="flex overflow-x-auto gap-3 py-2 no-scrollbar pb- safe-area-pb">
                {LANGUAGES.map(l => (
                    <button 
                      key={l.code} 
                      onClick={() => { setLanguage(l.code); }}
                      className={`flex-shrink-0 px-5 py-3 rounded-xl text-sm font-bold border transition-all ${language === l.code ? 'bg-brand-gold text-brand-dark border-brand-gold shadow' : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400'}`}
                    >
                      {l.label}
                    </button>
                ))}
            </div>

          </div>
        </div>
      </div>
    </>
  );
};
