
import React, { useEffect, useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { APPSCRIPT_SERIES_DATA } from '../../constants';
import { SectionContainer, SectionHeader } from '../sections/Sections';
import { Button } from '../ui/Button';
import { 
  Sheet, Zap, Layout, CheckCircle, 
  Rocket, HelpCircle, Minus, Plus, 
  Briefcase, ShoppingBag, Megaphone, 
  Quote, Feather, Database, Sparkles, Layers, Eye, Share2,
  ArrowRight
} from 'lucide-react';
import { Language } from '../../../types';

// Page Wrapper
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return <>{children}</>;
}

// Abstract UI Representations (Enhanced for Dark Mode Depth)
const AbstractPortfolioUI = () => (
  <div className="w-full h-full relative bg-slate-50 dark:bg-[#0f254a] overflow-hidden flex items-center justify-center">
     <div className="absolute inset-0 bg-pattern opacity-10 dark:opacity-20"></div>
     {/* Glow effect behind profile */}
     <div className="absolute w-40 h-40 bg-brand-gold/20 rounded-full blur-3xl"></div>
     
     {/* Circle Profile */}
     <div className="w-28 h-28 rounded-full bg-white/50 dark:bg-white/5 border-2 border-brand-gold/50 backdrop-blur-sm flex items-center justify-center relative z-10 shadow-2xl">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-gold to-[#d4a017] shadow-inner"></div>
     </div>
     
     {/* Abstract Lines */}
     <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-56 space-y-4 z-10">
         <div className="h-3 bg-slate-200 dark:bg-white/10 rounded-full w-3/4 mx-auto shadow-sm"></div>
         <div className="h-3 bg-slate-200 dark:bg-white/10 rounded-full w-full shadow-sm"></div>
         <div className="h-3 bg-slate-200 dark:bg-white/10 rounded-full w-5/6 mx-auto shadow-sm"></div>
     </div>

     {/* Decorative Elements */}
     <div className="absolute top-12 right-12 w-12 h-12 border border-brand-gold/20 rounded-xl rotate-12 backdrop-blur-md dark:bg-white/5"></div>
     <div className="absolute bottom-12 left-8 w-16 h-16 border border-brand-dark/10 dark:border-white/5 rounded-full backdrop-blur-sm"></div>
  </div>
);

const AbstractCatalogUI = () => (
    <div className="w-full h-full relative bg-slate-50 dark:bg-[#0f254a] overflow-hidden flex items-center justify-center">
       <div className="absolute inset-0 bg-pattern opacity-10 dark:opacity-20"></div>
       <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-brand-gold/5 pointer-events-none"></div>
       
       <div className="grid grid-cols-2 gap-6 p-8 rotate-6 hover:rotate-0 transition-transform duration-700 ease-out">
           {[1,2,3,4].map(i => (
               <div key={i} className="w-24 h-32 rounded-2xl bg-white dark:bg-[#1a2f55] border border-slate-200 dark:border-white/10 shadow-lg dark:shadow-black/30 flex flex-col p-3 gap-3 transform transition-all hover:scale-105">
                   <div className="w-full h-16 bg-slate-100 dark:bg-black/20 rounded-lg"></div>
                   <div className="w-3/4 h-2 bg-brand-gold/60 rounded-full"></div>
                   <div className="w-1/2 h-2 bg-slate-200 dark:bg-white/10 rounded-full"></div>
               </div>
           ))}
       </div>
    </div>
);

const AbstractCampaignUI = () => (
    <div className="w-full h-full relative bg-slate-50 dark:bg-[#0f254a] overflow-hidden flex items-center justify-center">
       <div className="absolute inset-0 bg-pattern opacity-10 dark:opacity-20"></div>
       
       {/* Burst Background */}
       <div className="absolute w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl animate-pulse"></div>

       <div className="relative z-10 text-center transform hover:scale-110 transition-transform duration-500">
           <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-gold/20 to-brand-dark/5 dark:to-white/5 backdrop-blur-md border border-brand-gold/30 mb-6 shadow-2xl shadow-brand-gold/10">
               <Megaphone size={40} className="text-brand-dark dark:text-brand-gold" />
           </div>
           <div className="w-48 h-4 bg-slate-200 dark:bg-white/10 rounded-full mx-auto mb-3 shadow-inner"></div>
           <div className="w-32 h-10 bg-brand-gold rounded-full mx-auto shadow-lg shadow-brand-gold/30 flex items-center justify-center text-brand-dark font-bold text-xs uppercase tracking-wider">
               Launch
           </div>
       </div>
    </div>
);


export const AppScriptPage: React.FC = () => {
  const { language, t } = useApp();
  
  // Data fallback
  const content = APPSCRIPT_SERIES_DATA[language] || APPSCRIPT_SERIES_DATA[Language.ID];

  const handleOrder = () => {
    window.open('https://wa.me/6281234567890?text=Halo%20AureLab,%20saya%20tertarik%20dengan%20AppScript%20Series', '_blank');
  };

  return (
    <PageWrapper>
      <div className="min-h-screen bg-brand-light dark:bg-[#050f1e] pt-24 transition-colors duration-500">

        {/* HERO SECTION */}
        <div className="relative overflow-hidden min-h-[85vh] flex items-center justify-center">
            {/* Background Image with Overlay - SME/Workspace Theme */}
            <div className="absolute inset-0 z-0">
                 <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop" 
                    alt="Workspace Background" 
                    className="w-full h-full object-cover opacity-20 dark:opacity-30 grayscale transition-opacity duration-500"
                 />
                 <div className="absolute inset-0 bg-gradient-to-b from-brand-light/90 via-brand-light/80 to-brand-light dark:from-[#050f1e]/95 dark:via-[#050f1e]/80 dark:to-[#050f1e]"></div>
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-gold/5 via-transparent to-transparent pointer-events-none"></div>
            </div>

            <SectionContainer id="appscript-hero" className="relative z-10 pt-12 pb-12">
                <div className="text-center max-w-5xl mx-auto">
                    <div className="inline-flex items-center justify-center px-5 py-2.5 bg-white/50 dark:bg-white/5 rounded-full text-brand-dark dark:text-brand-gold mb-10 border border-slate-200 dark:border-brand-gold/20 backdrop-blur-md animate-fade-in shadow-sm">
                        <Feather size={16} className="mr-2.5" /> 
                        <span className="font-mono font-bold uppercase tracking-widest text-xs">{t('pages.appscript.badge')}</span>
                    </div>
                    
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-brand-dark dark:text-white mb-10 tracking-tighter leading-[1.05] animate-fade-in-down drop-shadow-lg">
                        {content.hero.headline}
                    </h1>
                    
                    <p className="text-lg md:text-2xl text-slate-700 dark:text-slate-300 mb-12 leading-relaxed max-w-3xl mx-auto font-medium opacity-90">
                        {content.hero.subheadline}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row justify-center gap-6 animate-fade-in" style={{animationDelay: '0.3s'}}>
                        <Button onClick={() => document.getElementById('products')?.scrollIntoView({behavior:'smooth'})} className="shadow-2xl shadow-brand-gold/20 !text-lg !px-10 !py-4 !rounded-full">
                            {content.hero.cta}
                        </Button>
                    </div>
                </div>
            </SectionContainer>
        </div>

        {/* PHILOSOPHY SECTION */}
        <div className="bg-white dark:bg-[#0a1c3d] py-24 border-y border-slate-200 dark:border-white/5 relative overflow-hidden">
            {/* Subtle Mesh Gradient for Dark Mode Depth */}
            <div className="absolute inset-0 opacity-0 dark:opacity-10 bg-[radial-gradient(at_top_left,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent pointer-events-none"></div>
            
            <SectionContainer id="philosophy">
                <div className="text-center mb-20 relative z-10">
                    <h2 className="text-3xl md:text-5xl font-bold text-brand-dark dark:text-white mb-6 font-serif italic">{content.philosophy.title}</h2>
                    <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-lg leading-relaxed">{content.philosophy.description}</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative z-10">
                    {content.philosophy.points.map((item: any, idx: number) => (
                        <div key={idx} className="p-8 rounded-[2.5rem] bg-slate-50 dark:bg-[#0f254a] border border-slate-200 dark:border-white/5 hover:border-brand-gold/50 transition-all duration-500 hover:-translate-y-2 shadow-lg hover:shadow-2xl group dark:hover:bg-[#152b55]">
                            <div className="w-16 h-16 bg-white dark:bg-[#0a1c3d] rounded-2xl flex items-center justify-center text-brand-dark dark:text-brand-gold mb-8 shadow-sm group-hover:scale-110 transition-transform border border-slate-100 dark:border-white/5">
                                {idx === 0 ? <Sparkles size={28} strokeWidth={1.5} /> : idx === 1 ? <Database size={28} strokeWidth={1.5} /> : <Eye size={28} strokeWidth={1.5} />}
                            </div>
                            <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-4">{item.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionContainer>
        </div>

        {/* PRODUCTS SHOWCASE */}
        <div id="products" className="py-32 relative bg-slate-50 dark:bg-[#050f1e]">
            <div className="absolute inset-0 bg-pattern opacity-30 dark:opacity-10 pointer-events-none"></div>
            
            <SectionContainer id="products-inner">
                 <div className="space-y-40">
                    {/* 1. Portfolio */}
                    <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center group">
                         <div className="w-full lg:w-1/2 h-[550px] rounded-[3rem] overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl dark:shadow-[0_0_50px_rgba(0,0,0,0.3)] relative order-2 lg:order-1 bg-white dark:bg-[#0f254a]">
                             <AbstractPortfolioUI />
                             {/* Glass Overlay Label */}
                             <div className="absolute bottom-10 left-10 right-10 bg-white/80 dark:bg-[#0a1c3d]/80 backdrop-blur-xl p-6 rounded-3xl border border-white/20 dark:border-white/10 shadow-lg">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Series</p>
                                        <span className="text-brand-dark dark:text-white font-bold text-lg">{content.products.portfolio.title}</span>
                                    </div>
                                    <span className="text-brand-dark dark:text-brand-gold font-mono font-bold text-2xl">{content.products.portfolio.price}</span>
                                </div>
                             </div>
                         </div>
                         <div className="w-full lg:w-1/2 space-y-10 order-1 lg:order-2">
                             <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-dark/5 dark:bg-brand-gold/10 rounded-full text-brand-dark dark:text-brand-gold text-xs font-bold uppercase tracking-widest border border-transparent dark:border-brand-gold/20">
                                 <Briefcase size={14} /> {content.products.portfolio.tag}
                             </div>
                             <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-brand-dark dark:text-white leading-tight">{content.products.portfolio.headline}</h3>
                             <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{content.products.portfolio.description}</p>
                             
                             <div className="grid grid-cols-2 gap-y-4 gap-x-8 py-8 border-y border-slate-200 dark:border-white/10">
                                 {content.products.portfolio.features.map((f: string, i: number) => (
                                     <div key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium">
                                         <div className="w-2 h-2 bg-brand-gold rounded-full shadow-[0_0_8px_rgba(243,188,60,0.6)]"></div> {f}
                                     </div>
                                 ))}
                             </div>
                             <Button onClick={handleOrder} className="w-full sm:w-auto !py-4 !px-10 !text-lg !rounded-2xl shadow-xl hover:shadow-brand-gold/20">
                                {t('common.orderNow')} <ArrowRight size={20} />
                             </Button>
                         </div>
                    </div>

                    {/* 2. Catalog */}
                    <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center group">
                         <div className="w-full lg:w-1/2 space-y-10 order-1">
                             <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-dark/5 dark:bg-brand-gold/10 rounded-full text-brand-dark dark:text-brand-gold text-xs font-bold uppercase tracking-widest border border-transparent dark:border-brand-gold/20">
                                 <ShoppingBag size={14} /> {content.products.catalog.tag}
                             </div>
                             <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-brand-dark dark:text-white leading-tight">{content.products.catalog.headline}</h3>
                             <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{content.products.catalog.description}</p>
                             
                             <div className="grid grid-cols-2 gap-y-4 gap-x-8 py-8 border-y border-slate-200 dark:border-white/10">
                                 {content.products.catalog.features.map((f: string, i: number) => (
                                     <div key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium">
                                         <div className="w-2 h-2 bg-brand-gold rounded-full shadow-[0_0_8px_rgba(243,188,60,0.6)]"></div> {f}
                                     </div>
                                 ))}
                             </div>
                             <Button onClick={handleOrder} className="w-full sm:w-auto !py-4 !px-10 !text-lg !rounded-2xl shadow-xl hover:shadow-brand-gold/20">
                                {t('common.orderNow')} <ArrowRight size={20} />
                             </Button>
                         </div>
                         <div className="w-full lg:w-1/2 h-[550px] rounded-[3rem] overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl dark:shadow-[0_0_50px_rgba(0,0,0,0.3)] relative order-2 bg-white dark:bg-[#0f254a]">
                             <AbstractCatalogUI />
                              {/* Glass Overlay Label */}
                             <div className="absolute bottom-10 left-10 right-10 bg-white/80 dark:bg-[#0a1c3d]/80 backdrop-blur-xl p-6 rounded-3xl border border-white/20 dark:border-white/10 shadow-lg">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Series</p>
                                        <span className="text-brand-dark dark:text-white font-bold text-lg">{content.products.catalog.title}</span>
                                    </div>
                                    <span className="text-brand-dark dark:text-brand-gold font-mono font-bold text-2xl">{content.products.catalog.price}</span>
                                </div>
                             </div>
                         </div>
                    </div>

                    {/* 3. Campaign */}
                    <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center group">
                         <div className="w-full lg:w-1/2 h-[550px] rounded-[3rem] overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl dark:shadow-[0_0_50px_rgba(0,0,0,0.3)] relative order-2 lg:order-1 bg-white dark:bg-[#0f254a]">
                             <AbstractCampaignUI />
                              {/* Glass Overlay Label */}
                             <div className="absolute bottom-10 left-10 right-10 bg-white/80 dark:bg-[#0a1c3d]/80 backdrop-blur-xl p-6 rounded-3xl border border-white/20 dark:border-white/10 shadow-lg">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Series</p>
                                        <span className="text-brand-dark dark:text-white font-bold text-lg">{content.products.campaign.title}</span>
                                    </div>
                                    <span className="text-brand-dark dark:text-brand-gold font-mono font-bold text-2xl">{content.products.campaign.price}</span>
                                </div>
                             </div>
                         </div>
                         <div className="w-full lg:w-1/2 space-y-10 order-1 lg:order-2">
                             <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-dark/5 dark:bg-brand-gold/10 rounded-full text-brand-dark dark:text-brand-gold text-xs font-bold uppercase tracking-widest border border-transparent dark:border-brand-gold/20">
                                 <Megaphone size={14} /> {content.products.campaign.tag}
                             </div>
                             <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-brand-dark dark:text-white leading-tight">{content.products.campaign.headline}</h3>
                             <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{content.products.campaign.description}</p>
                             
                             <div className="grid grid-cols-2 gap-y-4 gap-x-8 py-8 border-y border-slate-200 dark:border-white/10">
                                 {content.products.campaign.features.map((f: string, i: number) => (
                                     <div key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium">
                                         <div className="w-2 h-2 bg-brand-gold rounded-full shadow-[0_0_8px_rgba(243,188,60,0.6)]"></div> {f}
                                     </div>
                                 ))}
                             </div>
                             <Button onClick={handleOrder} className="w-full sm:w-auto !py-4 !px-10 !text-lg !rounded-2xl shadow-xl hover:shadow-brand-gold/20">
                                {t('common.orderNow')} <ArrowRight size={20} />
                             </Button>
                         </div>
                    </div>
                 </div>
            </SectionContainer>
        </div>

        {/* UPSELL SECTION */}
        <div className="bg-[#102b5e] py-32 relative overflow-hidden text-white">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop')] opacity-20 bg-cover bg-fixed"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#102b5e] via-transparent to-[#102b5e]"></div>
            
            <SectionContainer id="upsell" className="relative z-10">
                <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-[3rem] p-12 md:p-20 text-center shadow-2xl relative overflow-hidden group">
                    {/* Glow effect */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-brand-gold/5 blur-3xl rounded-full pointer-events-none group-hover:bg-brand-gold/10 transition-colors duration-700"></div>
                    
                    <div className="relative z-10">
                        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-brand-gold text-brand-dark mb-10 animate-bounce shadow-[0_0_30px_rgba(243,188,60,0.4)]">
                            <Rocket size={48} fill="currentColor" />
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">{content.upsell.title}</h2>
                        <p className="text-xl md:text-2xl text-slate-200 mb-14 leading-relaxed font-light max-w-3xl mx-auto">{content.upsell.desc}</p>
                        
                        <div className="grid md:grid-cols-3 gap-6 mb-16 text-left">
                            {content.upsell.features.map((f: string, i: number) => (
                                <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-black/30 border border-white/10 hover:border-brand-gold/50 transition-colors">
                                    <div className="w-2.5 h-2.5 bg-brand-gold rounded-full shadow-[0_0_10px_rgba(243,188,60,0.8)]"></div>
                                    <span className="font-bold text-base tracking-wide">{f}</span>
                                </div>
                            ))}
                        </div>
                        
                        <div className="flex flex-col md:flex-row items-center justify-center gap-10 border-t border-white/10 pt-12">
                            <div className="text-center md:text-right">
                                <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">{t('pages.appscript.investment')}</p>
                                <div className="text-5xl font-black text-white tracking-tight">{content.upsell.price}</div>
                            </div>
                            <div className="h-16 w-px bg-white/10 hidden md:block"></div>
                            <Button variant="primary" onClick={handleOrder} className="!py-5 !px-14 !text-xl shadow-2xl shadow-brand-gold/20 hover:scale-105">{t('pages.appscript.upgrade')}</Button>
                        </div>
                    </div>
                </div>
            </SectionContainer>
        </div>

        {/* TESTIMONIAL */}
        <div className="py-32 bg-slate-50 dark:bg-[#050f1e] relative">
             <SectionContainer id="appscript-testimonial">
                 <div className="max-w-4xl mx-auto text-center relative z-10">
                     <Quote size={100} className="text-brand-gold/10 dark:text-brand-gold/5 absolute -top-16 -left-16" />
                     <h3 className="text-2xl font-bold text-brand-gold mb-8 uppercase tracking-widest text-sm">{content.testimonial.highlight}</h3>
                     <blockquote className="text-3xl md:text-5xl font-serif italic text-brand-dark dark:text-white leading-tight mb-12 relative">
                        "{content.testimonial.content}"
                     </blockquote>
                     <div className="inline-block text-left border-l-4 border-brand-gold pl-8">
                         <div className="font-black text-2xl text-brand-dark dark:text-white">{content.testimonial.author}</div>
                         <div className="text-slate-500 dark:text-slate-400 uppercase tracking-wider text-sm font-bold mt-2">{content.testimonial.role}</div>
                     </div>
                 </div>
             </SectionContainer>
        </div>

      </div>
    </PageWrapper>
  );
};
