
import React, { Suspense, useState, useEffect } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import { Navbar } from './components/layout/Navbar';
import { HeroScene } from './components/hero/HeroScene';
import { Button } from './components/ui/Button';
import { Modal } from './components/ui/Modal';
import { ChevronDown, MessageCircle, ChevronUp } from 'lucide-react';
import { LEGAL_CONTENT } from './constants';
import { 
    AboutSection, 
    PhilosophySection,
    VisionSection, 
    ProductsSection, 
    RoadmapSection, 
    TeamSection,
    InfoSection,
    ContactSection
} from './components/sections/Sections';
import { BlogNewsPage } from './components/pages/BlogNewsPage';
import { GamesPage } from './components/pages/GamesPage';
import { AppScriptPage } from './components/pages/AppScriptPage';
import { FAQPage } from './components/pages/FAQPage';

// Helper to scroll to hash element when navigating from another page or loading
const ScrollToHashElement = () => {
    const { route } = useApp();

    useEffect(() => {
        let timeoutId: number | undefined;
        if (window.location.hash) {
            const id = window.location.hash.replace("#", "");
            const element = document.getElementById(id);
            if (element) {
                timeoutId = window.setTimeout(() => {
                   element.scrollIntoView({ behavior: "smooth" });
                }, 100);
            }
        } else {
            if (route === '/') {
                window.scrollTo(0, 0);
            }
        }
        return () => {
            if (timeoutId) window.clearTimeout(timeoutId);
        };
    }, [route]);

    return null;
};

// Footer with Brand Colors
const Footer: React.FC<{ onOpenLegal: (type: 'privacy' | 'terms' | 'accessibility') => void }> = ({ onOpenLegal }) => ({
    render: () => (
    <footer className="bg-[#0a1c3d] text-slate-400 py-16 border-t border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-12">
            <div className="space-y-6">
                <span className="font-sans font-extrabold text-3xl text-white tracking-tight">Aure<span className="text-[#f3bc3c]">Lab</span></span>
                <p className="text-sm leading-relaxed text-slate-300">Synthesizing nature and technology for a sustainable, inclusive digital future.</p>
            </div>
            <div>
                <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm border-b border-white/10 pb-2 inline-block">Connect</h4>
                <ul className="space-y-3 text-sm">
                    <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#f3bc3c] transition-colors">LinkedIn</a></li>
                    <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#f3bc3c] transition-colors">Twitter / X</a></li>
                    <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#f3bc3c] transition-colors">GitHub</a></li>
                </ul>
            </div>
             <div>
                <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm border-b border-white/10 pb-2 inline-block">Legal</h4>
                <ul className="space-y-3 text-sm">
                    <li><button onClick={() => onOpenLegal('privacy')} className="hover:text-[#f3bc3c] transition-colors text-left">Privacy Policy</button></li>
                    <li><button onClick={() => onOpenLegal('terms')} className="hover:text-[#f3bc3c] transition-colors text-left">Terms of Service</button></li>
                    <li><button onClick={() => onOpenLegal('accessibility')} className="hover:text-[#f3bc3c] transition-colors text-left">Accessibility Statement</button></li>
                </ul>
            </div>
             <div className="md:text-right">
                <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} AureLab Research.</p>
                <p className="text-xs mt-2 text-slate-500">Ignite The Unseen.</p>
            </div>
        </div>
    </footer>
    )
}).render();

const HeroContent = () => {
    const { t } = useApp();
    const scrollToAbout = () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth'});
    };

    return (
        <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none flex flex-col justify-center items-center">
            {/* Centered Text Content */}
            <div className="pointer-events-auto text-center flex flex-col items-center max-w-5xl mx-auto pt-12 md:pt-0 relative z-20">
                
                {/* Tagline */}
                <div className="mb-8 animate-fade-in flex justify-center" style={{ animationDelay: '0.2s' }}>
                    <span className="inline-block text-[#102b5e] dark:text-[#f3bc3c] font-mono text-sm md:text-base tracking-[0.3em] uppercase font-bold px-6 py-2 border-y border-[#f3bc3c]/50 bg-white/80 dark:bg-[#0a1c3d]/60 backdrop-blur-md rounded-lg shadow-lg">
                        {t('hero.tagline')}
                    </span>
                </div>

                {/* Title with strict brand colors */}
                <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1] animate-fade-in-down drop-shadow-xl">
                    <span className="text-[#102b5e] dark:text-white">
                        {t('hero.title')}
                    </span>
                </h1>

                {/* Subtitle with better readability */}
                <p className="text-xl md:text-2xl text-[#102b5e] dark:text-slate-200 mb-12 leading-relaxed max-w-3xl font-medium animate-fade-in bg-white/60 dark:bg-[#0a1c3d]/40 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/40 dark:border-white/5" style={{ animationDelay: '0.4s' }}>
                    {t('hero.subtitle')}
                </p>

                {/* CTA Buttons */}
                <div className="flex gap-6 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                    <Button onClick={scrollToAbout} className="shadow-2xl shadow-[#f3bc3c]/20 text-lg px-12 py-4">
                        {t('hero.cta')}
                    </Button>
                </div>
            </div>
            
            {/* Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 pointer-events-auto flex flex-col items-center gap-3 opacity-80 hover:opacity-100 transition-opacity cursor-pointer" onClick={scrollToAbout}>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#102b5e] dark:text-[#f3bc3c]">Scroll to Discover</span>
                <div className="w-6 h-10 border-2 border-[#102b5e] dark:border-[#f3bc3c] rounded-full flex justify-center p-1 bg-white/10 backdrop-blur">
                    <div className="w-1.5 h-2.5 bg-[#102b5e] dark:bg-[#f3bc3c] rounded-full animate-[bounce_1.5s_infinite]"></div>
                </div>
            </div>
        </div>
    );
}

const FloatingUtilities = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-8 right-6 z-50 flex flex-col gap-4 items-center">
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/6281234567890" 
        target="_blank"
        rel="noreferrer"
        className="bg-[#f3bc3c] hover:bg-[#d4a017] text-[#102b5e] p-4 rounded-full shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:scale-110 animate-fade-in flex items-center justify-center group relative border-2 border-white/20"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} fill="currentColor" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white dark:bg-[#102b5e] text-[#102b5e] dark:text-[#f3bc3c] text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none border border-slate-200 dark:border-white/10">
            Chat with us
        </span>
      </a>

      {/* Back To Top */}
      <button 
        onClick={scrollToTop}
        className={`group bg-[#102b5e] dark:bg-[#102b5e] backdrop-blur-md border border-[#f3bc3c]/50 text-[#f3bc3c] p-3 rounded-full shadow-xl transition-all duration-500 hover:scale-110 hover:bg-[#0a1c3d] hover:shadow-2xl ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Back to Top"
      >
        <ChevronUp size={24} strokeWidth={3} className="group-hover:-translate-y-1 transition-transform duration-300" />
      </button>
    </div>
  );
};

const Home = () => {
  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section id="hero" className="relative h-screen w-full overflow-hidden bg-white dark:bg-[#102b5e] transition-colors duration-300">
        <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center bg-[#102b5e] text-[#f3bc3c]">Loading AureLab Experience...</div>}>
           <HeroScene />
        </Suspense>
        <HeroContent />
      </section>

      <AboutSection />
      <PhilosophySection />
      <VisionSection />
      <ProductsSection />
      <RoadmapSection />
      <TeamSection />
      <InfoSection />
      <ContactSection />
    </main>
  );
};

const AppContent: React.FC = () => {
  const { route } = useApp();
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | 'accessibility' | null>(null);

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <ScrollToHashElement />
      <Navbar />
      
      {/* Route Render Logic */}
      {route === '/blog' ? (
        <BlogNewsPage />
      ) : route === '/project/games' ? (
        <GamesPage />
      ) : route === '/products/appscript' ? (
        <AppScriptPage />
      ) : route === '/resources/faq' ? (
        <FAQPage />
      ) : (
        <Home />
      )}

      <Footer onOpenLegal={setLegalModal} />
      <FloatingUtilities />

      {legalModal && (
        <Modal 
          isOpen={!!legalModal} 
          onClose={() => setLegalModal(null)} 
          title={LEGAL_CONTENT[legalModal].title}
        >
          <div 
            className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300"
            dangerouslySetInnerHTML={{ __html: LEGAL_CONTENT[legalModal].content }}
          />
        </Modal>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
