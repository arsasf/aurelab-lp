
import React, { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { GAME_PROJECT_DATA } from '../../constants';
import { SectionContainer, SectionHeader } from '../sections/Sections';
import { Button } from '../ui/Button';
import { Gamepad2, Users, Sheet, Zap, Globe, HelpCircle, ChevronDown, ChevronUp, BarChart3, Sword, MessageCircle, Crown, User, Target, CheckCircle, Quote, Minus, Plus } from 'lucide-react';
import { Language } from '../../../types';

// Page Wrapper to ensure scroll to top
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return <>{children}</>;
}

export const GamesPage: React.FC = () => {
  const { language, t } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Fallback to English if current language data isn't available
  const content = GAME_PROJECT_DATA[language] || GAME_PROJECT_DATA[Language.EN];
  const { profiles, dashboard } = content.products;

  // Handler for external links
  const handleDiscordRedirect = () => {
    window.open('https://discord.gg/aurelab', '_blank');
  };

  return (
    <PageWrapper>
      <div className="min-h-screen bg-brand-light dark:bg-[#050f1e] pt-24">
        
        {/* Hero Section */}
        <div className="relative overflow-hidden pb-12">
           <div className="absolute inset-0 opacity-10 dark:opacity-20 pointer-events-none bg-[url('https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-light dark:to-[#050f1e]"></div>
           
           <SectionContainer id="game-hero" className="relative z-10 text-center pt-12">
               <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-gold/20 text-brand-gold mb-6 animate-fade-in-down">
                   <Gamepad2 size={40} />
               </div>
               <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-brand-dark dark:text-white mb-6 tracking-tight leading-tight">
                   {content.title}
               </h1>
               <p className="text-lg md:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-8 font-medium">
                   {content.subtitle}
               </p>
               <div className="flex flex-wrap justify-center gap-4 mb-12">
                   {content.stats.map((stat: any, idx: number) => (
                       <div key={idx} className="px-6 py-3 bg-white/80 dark:bg-white/5 backdrop-blur rounded-xl border border-slate-200 dark:border-white/10">
                           <div className="text-2xl font-bold text-brand-dark dark:text-brand-gold">{stat.value}</div>
                           <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{stat.label}</div>
                       </div>
                   ))}
               </div>
               <div className="flex flex-wrap justify-center gap-4">
                   <Button onClick={() => document.getElementById('profiles')?.scrollIntoView({behavior: 'smooth'})} className="shadow-xl shadow-brand-gold/20">
                       {t('pages.games.universalProfiles')}
                   </Button>
                   <Button variant="outline" onClick={() => document.getElementById('kvk-dashboard')?.scrollIntoView({behavior: 'smooth'})} className="dark:hover:text-slate-900">
                       {t('pages.games.kvkDashboard')}
                   </Button>
               </div>
           </SectionContainer>
        </div>

        {/* PRODUCT 1: UNIVERSAL PROFILES */}
        <div id="profiles" className="bg-white dark:bg-[#0a1c3d] py-24 relative">
            <SectionContainer id="profiles-content">
                <SectionHeader title={profiles.title} subtitle={profiles.description} icon={User} />

                <div className="grid lg:grid-cols-2 gap-8 items-stretch">
                    {/* Individual Profile Card */}
                    <div className="bg-slate-50 dark:bg-[#050f1e] rounded-[2.5rem] p-8 md:p-12 border border-slate-200 dark:border-white/5 shadow-xl flex flex-col relative overflow-hidden group hover:border-brand-gold/30 transition-all">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                             <User size={140} />
                        </div>
                        
                        <div className="mb-8">
                            <h3 className="text-2xl md:text-4xl font-black text-brand-dark dark:text-white mb-2">{profiles.individual.title}</h3>
                            <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide text-sm">{profiles.individual.target}</p>
                        </div>

                        <div className="mb-8">
                            <h4 className="font-bold text-brand-gold mb-4 flex items-center gap-2 uppercase text-xs tracking-wider">
                                <HelpCircle size={16} /> {profiles.individual.reasonTitle}
                            </h4>
                            <ul className="space-y-3">
                                {profiles.individual.reasons.map((r: string, i: number) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <div className="mt-1 text-green-500 flex-shrink-0"><CheckCircle size={16} /></div>
                                        <span className="text-slate-700 dark:text-slate-300 font-medium">{r}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-auto bg-white dark:bg-[#0a1c3d] p-6 rounded-2xl border border-slate-200 dark:border-white/10">
                            <div className="flex justify-between items-end mb-4">
                                <div>
                                    <p className="text-xs text-slate-400 uppercase">{t('pages.games.oneTimePayment')}</p>
                                    <div className="text-3xl font-black text-brand-dark dark:text-white">{profiles.individual.price}</div>
                                </div>
                                <Button variant="primary" onClick={handleDiscordRedirect} className="!px-6 !py-2">{t('common.orderNow')}</Button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {profiles.individual.features.map((f: string, i: number) => (
                                    <span key={i} className="px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-md text-xs font-bold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/5">
                                        {f}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Guild Profile Card */}
                    <div className="bg-slate-50 dark:bg-[#050f1e] rounded-[2.5rem] p-8 md:p-12 border border-slate-200 dark:border-white/5 shadow-xl flex flex-col relative overflow-hidden group hover:border-brand-gold/30 transition-all">
                         <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                             <Crown size={140} />
                        </div>
                        
                        <div className="mb-8">
                            <h3 className="text-2xl md:text-4xl font-black text-brand-dark dark:text-white mb-2">{profiles.guild.title}</h3>
                            <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide text-sm">{profiles.guild.target}</p>
                        </div>

                        <div className="mb-8">
                            <h4 className="font-bold text-brand-gold mb-4 flex items-center gap-2 uppercase text-xs tracking-wider">
                                <HelpCircle size={16} /> {profiles.guild.reasonTitle}
                            </h4>
                            <ul className="space-y-3">
                                {profiles.guild.reasons.map((r: string, i: number) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <div className="mt-1 text-green-500 flex-shrink-0"><CheckCircle size={16} /></div>
                                        <span className="text-slate-700 dark:text-slate-300 font-medium">{r}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-auto bg-white dark:bg-[#0a1c3d] p-6 rounded-2xl border border-slate-200 dark:border-white/10">
                            <div className="flex justify-between items-end mb-4">
                                <div>
                                    <p className="text-xs text-slate-400 uppercase">{t('pages.games.oneTimePayment')}</p>
                                    <div className="text-3xl font-black text-brand-dark dark:text-white">{profiles.guild.price}</div>
                                </div>
                                <Button variant="primary" onClick={handleDiscordRedirect} className="!px-6 !py-2">{t('common.orderNow')}</Button>
                            </div>
                             <div className="flex flex-wrap gap-2">
                                {profiles.guild.features.map((f: string, i: number) => (
                                    <span key={i} className="px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-md text-xs font-bold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/5">
                                        {f}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </SectionContainer>
        </div>

        {/* PRODUCT 2: KVK DASHBOARD */}
        <div id="kvk-dashboard" className="py-32 bg-[#102b5e] relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-gold/10 via-[#102b5e] to-[#0a1c3d]"></div>
            
            <SectionContainer id="kvk-dashboard-content" className="relative z-10">
                <div className="text-center mb-16">
                     <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-gold text-brand-dark mb-6 shadow-lg">
                         <Sword size={32} />
                     </div>
                     <h2 className="text-3xl md:text-5xl font-black text-white mb-6">{dashboard.title}</h2>
                     <p className="text-xl text-slate-300 max-w-3xl mx-auto">{dashboard.subtitle}</p>
                </div>

                {/* Why Grid */}
                <div className="grid md:grid-cols-3 gap-6 mb-20">
                    {dashboard.reasons.map((reason: any, idx: number) => (
                        <div key={idx} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                            <h4 className="text-xl font-bold text-brand-gold mb-3">{reason.title}</h4>
                            <p className="text-slate-300 leading-relaxed">{reason.desc}</p>
                        </div>
                    ))}
                </div>

                {/* 5-Tier Pricing Grid */}
                <div className="relative">
                    <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                        <Target className="text-brand-gold" /> {t('pages.games.selectTier')}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {dashboard.tiers.map((tier: any, idx: number) => (
                            <div 
                                key={idx}
                                className={`relative flex flex-col h-full rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 ${
                                    tier.name === 'Diamond' 
                                    ? 'bg-[#0a1c3d] border-2 border-brand-gold shadow-[0_0_30px_rgba(243,188,60,0.3)] transform scale-105 z-10' 
                                    : 'bg-white dark:bg-[#0a1c3d]/50 border border-slate-200 dark:border-white/10 hover:border-brand-gold/30'
                                }`}
                            >
                                {tier.name === 'Diamond' && (
                                    <div className="bg-brand-gold text-brand-dark text-xs font-bold text-center py-1 uppercase tracking-widest">
                                        {t('common.bestValue')}
                                    </div>
                                )}
                                
                                <div className="p-5 flex-1 flex flex-col">
                                    <h4 className={`text-lg font-black mb-1 ${tier.name === 'Diamond' ? 'text-white' : 'text-brand-dark dark:text-white'}`}>
                                        {tier.name}
                                    </h4>
                                    <p className={`text-xs font-bold uppercase tracking-wider mb-4 ${tier.name === 'Diamond' ? 'text-brand-gold' : 'text-slate-500 dark:text-slate-400'}`}>
                                        {tier.target}
                                    </p>
                                    <div className={`text-xl font-bold mb-6 ${tier.name === 'Diamond' ? 'text-brand-gold' : 'text-brand-dark dark:text-white'}`}>
                                        {tier.price}
                                    </div>
                                    
                                    <ul className="space-y-3 mb-6 flex-1">
                                        {tier.features.map((feat: string, i: number) => (
                                            <li key={i} className="flex items-start gap-2 text-xs">
                                                <CheckCircle size={12} className={`mt-0.5 flex-shrink-0 ${tier.name === 'Diamond' ? 'text-brand-gold' : 'text-green-500'}`} />
                                                <span className={`${tier.name === 'Diamond' ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'}`}>
                                                    {feat}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                    
                                    <Button 
                                        variant={tier.name === 'Diamond' ? 'primary' : 'outline'}
                                        onClick={handleDiscordRedirect}
                                        className={`!w-full !py-2 !text-sm ${tier.name !== 'Diamond' && 'bg-slate-100 dark:bg-white/5 border-none'}`}
                                    >
                                        {t('common.choose')}
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionContainer>
        </div>

        {/* Community Section */}
        <SectionContainer id="community" className="bg-white dark:bg-[#0a1c3d] rounded-[3rem] border border-slate-200 dark:border-white/10 p-8 md:p-16 mb-16 shadow-xl mt-20">
             <div className="text-center max-w-3xl mx-auto">
                 <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-gold text-brand-dark mb-6 shadow-lg">
                     <Users size={32} />
                 </div>
                 <h2 className="text-3xl md:text-4xl font-bold text-brand-dark dark:text-white mb-6">
                     {t('pages.games.communityTitle')}
                 </h2>
                 <div className="flex flex-wrap justify-center gap-4">
                     {content.community.links.map((link: any, idx: number) => (
                         <a 
                             key={idx} 
                             href={link.url} 
                             target="_blank"
                             rel="noreferrer"
                             className={`flex items-center gap-3 px-6 py-4 rounded-xl font-bold transition-transform hover:-translate-y-1 shadow-md ${
                                 link.type === 'discord' 
                                 ? 'bg-[#5865F2] text-white hover:bg-[#4752C4]' 
                                 : 'bg-[#25D366] text-white hover:bg-[#128C7E]'
                             }`}
                         >
                             {link.type === 'discord' ? <Gamepad2 size={20} /> : <MessageCircle size={20} />}
                             {link.name}
                         </a>
                     ))}
                 </div>
             </div>
        </SectionContainer>
        
        {/* Testimonial Section */}
        <SectionContainer id="game-testimonials" className="mb-20">
            <SectionHeader title={t('pages.games.testimonialsTitle')} subtitle={t('pages.games.testimonialsSubtitle')} icon={Quote} />
            <div className="grid md:grid-cols-3 gap-8">
                {content.testimonials?.map((testi: any, idx: number) => (
                  <div key={idx} className="bg-white dark:bg-[#0a1c3d] rounded-[2rem] p-8 shadow-lg border border-slate-200 dark:border-white/10 relative">
                     <div className="absolute -top-4 left-8 w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center text-brand-dark shadow-lg">
                       <Quote size={24} className="fill-current" />
                     </div>
                     <p className="text-slate-600 dark:text-slate-300 mt-6 mb-8 text-lg italic leading-relaxed">"{testi.content}"</p>
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 dark:bg-white/10">
                           <img src={testi.image} alt={testi.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-bold text-brand-dark dark:text-white">{testi.name}</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">{testi.role}, {testi.company}</p>
                        </div>
                     </div>
                  </div>
                ))}
            </div>
        </SectionContainer>

      </div>
    </PageWrapper>
  );
};
