
import React, { useEffect, useState } from 'react';
import { SectionContainer, SectionHeader } from '../sections/Sections';
import { useApp } from '../../contexts/AppContext';
import { HelpCircle, Plus, Minus, Building2, Code, Gamepad2 } from 'lucide-react';
import { FAQs, APPSCRIPT_SERIES_DATA, GAME_PROJECT_DATA } from '../../constants';
import { Language } from '../../../types';

// Page Wrapper
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return <>{children}</>;
}

export const FAQPage: React.FC = () => {
  const { language, t } = useApp();
  const [activeTab, setActiveTab] = useState<'general' | 'appscript' | 'games'>('general');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Get Data based on Language
  const generalFaqs = FAQs[language] || FAQs[Language.EN];
  
  const appScriptData = APPSCRIPT_SERIES_DATA[language] || APPSCRIPT_SERIES_DATA[Language.ID];
  const appScriptFaqs = appScriptData.faq.map((item: any) => ({
      question: item.q,
      answer: item.a
  }));

  const gamesData = GAME_PROJECT_DATA[language] || GAME_PROJECT_DATA[Language.EN];
  const gamesFaqs = gamesData.comparison.map((item: any) => ({
      question: item.q,
      answer: item.a
  }));

  // Map current FAQs based on tab
  const currentFaqs = activeTab === 'general' ? generalFaqs : activeTab === 'appscript' ? appScriptFaqs : gamesFaqs;

  return (
    <PageWrapper>
      <div className="min-h-screen bg-brand-light dark:bg-[#050f1e] pt-28 pb-20">
          <SectionContainer id="faq-page">
              <div className="text-center mb-16">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-gold/20 text-brand-gold mb-6 shadow-lg">
                      <HelpCircle size={40} />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-black text-brand-dark dark:text-white mb-4">
                      {t('sections.faqTitle')}
                  </h1>
                  <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                      {t('pages.faq.subtitle')}
                  </p>
              </div>

              {/* Tabs */}
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                  <button 
                    onClick={() => { setActiveTab('general'); setOpenFaq(null); }}
                    className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all duration-300 ${activeTab === 'general' ? 'bg-brand-dark text-white shadow-xl scale-105' : 'bg-white dark:bg-[#0a1c3d] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5'}`}
                  >
                      <Building2 size={20} className={activeTab === 'general' ? 'text-brand-gold' : ''} />
                      {t('common.general')}
                  </button>
                  <button 
                    onClick={() => { setActiveTab('appscript'); setOpenFaq(null); }}
                    className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all duration-300 ${activeTab === 'appscript' ? 'bg-brand-dark text-white shadow-xl scale-105' : 'bg-white dark:bg-[#0a1c3d] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5'}`}
                  >
                      <Code size={20} className={activeTab === 'appscript' ? 'text-brand-gold' : ''} />
                      {t('nav.appscript')}
                  </button>
                  <button 
                    onClick={() => { setActiveTab('games'); setOpenFaq(null); }}
                    className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all duration-300 ${activeTab === 'games' ? 'bg-brand-dark text-white shadow-xl scale-105' : 'bg-white dark:bg-[#0a1c3d] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5'}`}
                  >
                      <Gamepad2 size={20} className={activeTab === 'games' ? 'text-brand-gold' : ''} />
                      {t('nav.games')}
                  </button>
              </div>

              {/* FAQ List */}
              <div className="max-w-3xl mx-auto space-y-4 min-h-[400px]">
                  {currentFaqs.map((faq: any, idx: number) => (
                      <div key={idx} className={`bg-white dark:bg-[#0a1c3d] rounded-2xl overflow-hidden border transition-all duration-300 animate-fade-in ${openFaq === idx ? 'border-brand-gold shadow-lg' : 'border-slate-200 dark:border-white/10'}`} style={{animationDelay: `${idx * 0.05}s`}}>
                          <button 
                            onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                            className="w-full flex justify-between items-center p-6 text-left font-bold text-brand-dark dark:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                          >
                              <span className="text-lg pr-4">{faq.question}</span>
                              <span className={`text-brand-gold flex-shrink-0 transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`}>
                                {openFaq === idx ? <Minus size={24} /> : <Plus size={24} />}
                              </span>
                          </button>
                          <div className={`transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                              <p className="px-6 pb-6 text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/5 pt-4">
                                  {faq.answer}
                              </p>
                          </div>
                      </div>
                  ))}
              </div>
          </SectionContainer>
      </div>
    </PageWrapper>
  );
};
