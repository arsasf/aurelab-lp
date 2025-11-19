
import React, { useState, Suspense } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { TEAM_GROUPS, ROADMAP, FOUNDATIONS, NAME_MEANING, LOGO_MEANING, PRODUCT_DIRECTIONS, MISSIONS, LEAVES_MEANING, FAQs, OPERATING_HOURS, TESTIMONIALS } from '../../constants';
import { ArrowRight, Brain, Cpu, Leaf, Heart, Code, Lightbulb, Sprout, CircuitBoard, CheckCircle, Target, MapPin, Star, Linkedin, Instagram, ExternalLink, Clock, Plus, Minus, Map, Quote } from 'lucide-react';
import { Language, RoadmapItem, TeamMember, LogoItem, ProductItem, Testimonial } from '../../../types';
import { DNAHelixScene, VisionHeartScene, FloatingShapesScene, RoadmapScene, ContactNetworkScene, LocationGlobeScene } from '../3d/SceneElements';

// Exported Container
export const SectionContainer: React.FC<{ id: string; className?: string; children: React.ReactNode }> = ({ id, className = "", children }) => (
  <section id={id} className={`py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24 ${className}`}>
    {children}
  </section>
);

const getConstant = (obj: any, lang: Language) => {
  return obj[lang] || obj[Language.EN] || obj[Language.ID];
};

// Exported Header
export const SectionHeader: React.FC<{ title: string; subtitle?: string; icon?: any }> = ({ title, subtitle, icon: Icon }) => (
    <div className="text-center mb-16 md:mb-20">
        {Icon && (
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-gold/10 text-brand-gold mb-4">
                <Icon size={24} />
            </div>
        )}
        <h2 className="text-3xl md:text-5xl font-bold text-brand-dark dark:text-white mb-6 tracking-tight">{title}</h2>
        {subtitle && <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">{subtitle}</p>}
    </div>
);

// --- ABOUT SECTION ---
export const AboutSection = () => {
  const { t } = useApp();
  return (
    <SectionContainer id="about">
      <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
        <div className="space-y-8 order-2 md:order-1 relative z-10">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-gold/10 rounded-full border border-brand-gold/20">
            <div className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></div>
            <span className="text-brand-dark dark:text-brand-gold font-bold text-xs uppercase tracking-widest">{t('sections.aboutTitle')}</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-brand-dark dark:text-white leading-[1.1]">
            Humanizing the <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-600">Digital Future</span>
          </h2>
          
          <div className="space-y-6 text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
            <p>{t('sections.aboutStory')}</p>
            <div className="relative pl-8 italic text-slate-600 dark:text-slate-200 bg-white dark:bg-white/5 p-8 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm">
              <span className="absolute -top-5 -left-2 text-8xl text-brand-gold/20 font-serif">"</span>
              <p className="relative z-10">{t('sections.aboutStory2')}</p>
            </div>
            <p className="font-bold text-brand-dark dark:text-brand-gold text-xl border-l-4 border-brand-gold pl-4">
              {t('sections.aboutConclusion')}
            </p>
          </div>
        </div>
        
        <div className="relative group order-1 md:order-2 h-[400px] md:h-[600px] flex items-center justify-center">
          <div className="absolute inset-0 z-0">
            <Suspense fallback={null}>
                <DNAHelixScene />
            </Suspense>
          </div>
          
          <div className="relative z-10 bg-white dark:bg-[#0a1c3d]/80 bg-pattern backdrop-blur-lg border border-slate-200 dark:border-white/20 p-8 rounded-[2rem] shadow-2xl max-w-sm mx-auto transform group-hover:scale-105 transition-transform duration-500 text-center">
             <div className="w-16 h-16 mx-auto bg-gradient-to-br from-brand-dark to-blue-900 rounded-full flex items-center justify-center text-white mb-6 shadow-lg">
                 <Heart size={32} className="text-brand-gold" />
             </div>
             <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-3">Empathy Core</h3>
             <p className="text-slate-600 dark:text-slate-300 leading-relaxed">Integrating human psychology into digital logic structures to create systems that feel alive.</p>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
};

// --- PHILOSOPHY SECTION ---
export const PhilosophySection = () => {
  const { t, language } = useApp();
  const foundations = getConstant(FOUNDATIONS, language);
  const nameMeanings = getConstant(NAME_MEANING, language);
  const logoMeanings = getConstant(LOGO_MEANING, language);
  const leavesMeanings = getConstant(LEAVES_MEANING, language);

  const [modalContent, setModalContent] = useState<{ title: string, desc: string } | null>(null);
  const [selectedLogoItem, setSelectedLogoItem] = useState<LogoItem | null>(null);

  return (
    <div id="philosophy" className="bg-slate-50 dark:bg-[#050f1e] relative overflow-hidden transition-colors duration-300">
       {/* Modal Components */}
      <Modal isOpen={!!modalContent} onClose={() => setModalContent(null)} title={modalContent?.title || ""}>
        <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">{modalContent?.desc}</p>
      </Modal>

      <Modal isOpen={!!selectedLogoItem} onClose={() => setSelectedLogoItem(null)} title={selectedLogoItem?.symbol ? `Symbolism: ${selectedLogoItem.symbol}` : "Detail"}>
        <div className="space-y-4">
             <h4 className="text-xl font-bold text-brand-dark dark:text-brand-gold">{selectedLogoItem?.meaning}</h4>
             <hr className="border-slate-200 dark:border-white/10"/>
             <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">{selectedLogoItem?.description}</p>
        </div>
      </Modal>

      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] pointer-events-none bg-pattern"></div>

      <SectionContainer id="philosophy-inner">
        <SectionHeader title={t('sections.philosophyTitle')} subtitle={t('sections.philosophySubtitle')} icon={Brain} />

        {/* 1. Foundations Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
           {foundations.map((item: any, i: number) => (
             <div key={i} className="bg-white dark:bg-[#0a1c3d] p-8 rounded-3xl border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-14 h-14 bg-brand-gold/10 rounded-2xl flex items-center justify-center text-brand-dark dark:text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors">
                    {i === 0 ? <Lightbulb size={28} /> : i === 1 ? <Cpu size={28} /> : <Heart size={28} />}
                </div>
                <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-3">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
             </div>
           ))}
        </div>

        {/* 2. Name Meaning (Feature Block) */}
        <div className="bg-[#102b5e] rounded-[2.5rem] p-8 md:p-16 text-white shadow-2xl relative overflow-hidden mb-24">
             <div className="absolute top-0 right-0 text-[20rem] font-bold text-white/5 leading-none -mr-20 -mt-20 pointer-events-none select-none">Au</div>
             <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h3 className="text-brand-gold font-bold uppercase tracking-widest mb-4">{t('sections.meaningTitle')}</h3>
                    <h2 className="text-5xl md:text-7xl font-bold mb-8">
                        <span className="text-brand-gold">Aure</span>Lab
                    </h2>
                    <div className="h-2 w-32 bg-gradient-to-r from-brand-gold to-transparent rounded-full"></div>
                </div>
                <div className="space-y-4">
                    {nameMeanings.map((item: any, idx: number) => (
                        <div key={idx} className="flex items-center gap-6 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                            <span className="font-mono text-2xl text-brand-gold font-bold w-24 text-right">{item.term}</span>
                            <div className="w-px h-8 bg-white/20"></div>
                            <span className="text-lg text-slate-200">{item.meaning}</span>
                        </div>
                    ))}
                </div>
             </div>
        </div>

        {/* 3. Logo Meaning (Interactive Grid) */}
        <div className="mb-24">
             <div className="text-center mb-12">
                 <h3 className="text-2xl font-bold text-brand-dark dark:text-white">{t('sections.logoTitle')}</h3>
             </div>
             <div className="grid md:grid-cols-3 gap-8">
                {logoMeanings.map((item: LogoItem, idx: number) => (
                   <button 
                        key={idx} 
                        onClick={() => setSelectedLogoItem(item)}
                        className="group relative h-full bg-white dark:bg-[#0a1c3d] border border-slate-200 dark:border-white/10 rounded-[2rem] p-8 text-left hover:border-brand-gold/50 dark:hover:border-brand-gold/50 transition-all duration-300 hover:shadow-2xl overflow-hidden flex flex-col"
                   >
                       <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
                       
                       <div className="mb-8 relative">
                           <div className="w-20 h-20 rounded-2xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-brand-dark dark:text-brand-gold text-4xl font-bold shadow-inner group-hover:scale-110 transition-transform duration-500">
                               {idx === 0 ? "A" : idx === 1 ? <Sprout size={40} /> : <CircuitBoard size={40} />}
                           </div>
                       </div>
                       
                       <div className="mt-auto relative z-10">
                            <h4 className="text-2xl font-bold text-brand-dark dark:text-white mb-2 group-hover:text-brand-gold transition-colors flex items-center gap-2">
                                {item.symbol}
                                <ExternalLink size={18} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </h4>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.meaning}</p>
                       </div>
                   </button>
                ))}
             </div>
        </div>

        {/* 4. Leaves Philosophy */}
        <div className="grid md:grid-cols-3 gap-8">
            {leavesMeanings.map((leaf: any, idx: number) => (
                <button 
                    key={idx}
                    onClick={() => setModalContent({ title: leaf.title, desc: leaf.desc })}
                    className="bg-white dark:bg-[#0a1c3d] p-8 rounded-2xl border border-slate-200 dark:border-white/10 text-center hover:shadow-xl transition-all hover:-translate-y-1 group"
                >
                    <div className="w-16 h-16 mx-auto bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-dark dark:text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors">
                        <Leaf size={28} />
                    </div>
                    <h4 className="text-xl font-bold text-brand-dark dark:text-white mb-2">{leaf.title}</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">{leaf.desc}</p>
                </button>
            ))}
        </div>

      </SectionContainer>
    </div>
  );
};

// --- VISION SECTION ---
export const VisionSection = () => {
  const { t, language } = useApp();
  const missions = getConstant(MISSIONS, language);

  return (
    <div id="vision" className="relative py-32 bg-slate-50 dark:bg-brand-dark overflow-hidden min-h-screen flex items-center transition-colors duration-300">
      <div className="absolute inset-0 z-0 opacity-30">
         <Suspense fallback={null}>
            <VisionHeartScene />
         </Suspense>
      </div>

      <SectionContainer id="vision-inner" className="relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
           <div className="flex flex-col justify-center">
              <div className="mb-8">
                 <span className="bg-brand-gold/20 text-brand-gold px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider border border-brand-gold/20">{t('sections.visionTitle')}</span>
              </div>
              <blockquote className="text-3xl md:text-5xl font-serif italic text-brand-dark dark:text-white leading-tight mb-10 opacity-90 drop-shadow-sm relative z-10">
                 {t('sections.visionQuote')}
              </blockquote>
           </div>

           <div className="bg-white/90 dark:bg-[#0a1c3d]/90 bg-pattern backdrop-blur-xl border border-slate-200 dark:border-white/20 rounded-[2.5rem] p-8 md:p-12 shadow-2xl hover:border-brand-gold/30 transition-colors">
              <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-8 flex items-center gap-3 border-b border-slate-200 dark:border-white/10 pb-6">
                 <Target className="text-brand-gold" size={28} /> 
                 {t('sections.missionTitle')}
              </h3>
              <ul className="space-y-6">
                 {missions.map((mission: string, idx: number) => (
                    <li key={idx} className="flex gap-5 group items-start">
                       <div className="w-8 h-8 rounded-full border-2 border-brand-gold flex items-center justify-center text-brand-dark dark:text-brand-gold font-bold text-sm mt-0.5 shrink-0 group-hover:bg-brand-gold group-hover:text-brand-dark transition-all">
                          {idx + 1}
                       </div>
                       <p className="text-slate-700 dark:text-slate-300 group-hover:text-brand-dark dark:group-hover:text-white transition-colors text-lg leading-relaxed pt-1">{mission}</p>
                    </li>
                 ))}
              </ul>
           </div>
        </div>
      </SectionContainer>
    </div>
  );
};

// --- PRODUCTS SECTION ---
export const ProductsSection = () => {
  const { t, language } = useApp();
  const products = getConstant(PRODUCT_DIRECTIONS, language);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  
  const icons = [Code, Cpu, Brain, CircuitBoard];

  return (
    <SectionContainer id="products" className="relative">
       <Modal 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        title={selectedProduct?.title || "Product Details"}
      >
         <div className="space-y-6">
             <p className="text-xl text-brand-gold font-bold">{selectedProduct?.desc}</p>
             <div className="w-full h-px bg-slate-200 dark:bg-white/10"></div>
             <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">{selectedProduct?.details}</p>
         </div>
      </Modal>

       <div className="absolute inset-0 -z-10 opacity-40 pointer-events-none h-full w-full">
          <Suspense fallback={null}>
            <FloatingShapesScene />
          </Suspense>
       </div>

      <SectionHeader title={t('sections.productsTitle')} subtitle={t('sections.productsSubtitle')} />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {products.map((prod: ProductItem, idx: number) => {
          const Icon = icons[idx % icons.length];
          return (
          <button 
            key={idx} 
            onClick={() => setSelectedProduct(prod)}
            className="w-full text-left group relative bg-white dark:bg-[#0a1c3d]/90 bg-pattern backdrop-blur-sm rounded-[2rem] p-8 shadow-lg border border-slate-200 dark:border-white/10 hover:border-brand-gold transition-all duration-500 hover:-translate-y-2 overflow-hidden flex flex-col h-full"
          >
            <div className="w-16 h-16 bg-slate-50 dark:bg-white/5 rounded-2xl flex items-center justify-center text-brand-dark dark:text-brand-gold mb-8 group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors duration-300 border border-slate-100 dark:border-white/5">
                <Icon size={32} />
            </div>
            
            <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-4 group-hover:text-brand-gold transition-colors flex items-center justify-between w-full">
                <span className="mr-2">{prod.title}</span>
                <ExternalLink size={18} className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-gold" />
            </h3>
            
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{prod.desc}</p>
            
            <div className="mt-auto pt-6 flex items-center text-brand-gold text-sm font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                Learn More <ArrowRight size={14} className="ml-2" />
            </div>
          </button>
        )})}
      </div>
    </SectionContainer>
  );
};

// --- ROADMAP SECTION ---
export const RoadmapSection = () => {
    const { t, language } = useApp();
    const roadmapItems = getConstant(ROADMAP, language);
    const [selectedItem, setSelectedItem] = useState<RoadmapItem | null>(null);

    return (
        <div id="roadmap" className="bg-slate-50 dark:bg-[#050f1e] relative overflow-hidden transition-colors duration-300">
            <Modal isOpen={!!selectedItem} onClose={() => setSelectedItem(null)} title={selectedItem?.year + " - " + selectedItem?.title}>
                <div className="space-y-4">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase ${selectedItem?.status === 'current' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-600'}`}>
                        <div className={`w-2 h-2 rounded-full ${selectedItem?.status === 'current' ? 'bg-green-500 animate-pulse' : 'bg-slate-400'}`}></div>
                        {selectedItem?.status === 'current' ? 'Current Focus' : 'Future Milestone'}
                    </div>
                    <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">{selectedItem?.description}</p>
                </div>
            </Modal>

            <div className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-50">
                 <Suspense fallback={null}>
                     <RoadmapScene />
                 </Suspense>
            </div>

            <SectionContainer id="roadmap-inner" className="relative z-10">
                <SectionHeader title={t('nav.roadmap')} />

                <div className="relative max-w-4xl mx-auto">
                    {/* Central Line */}
                    <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px top-0 h-full w-0.5 bg-gradient-to-b from-transparent via-brand-gold/50 to-transparent"></div>
                    
                    <div className="space-y-12">
                        {roadmapItems.map((item: RoadmapItem, index: number) => (
                            <div key={index} className={`relative flex items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                                {/* Content Card */}
                                <div className={`flex-1 ml-20 md:ml-0 ${index % 2 === 0 ? 'md:pl-16 md:text-left' : 'md:pr-16 md:text-right'}`}>
                                   <button 
                                     onClick={() => setSelectedItem(item)}
                                     className="w-full bg-white dark:bg-[#0a1c3d] p-8 rounded-2xl shadow-lg hover:shadow-2xl border border-slate-200 dark:border-white/10 hover:border-brand-gold transition-all duration-300 hover:-translate-y-1 group text-left md:text-inherit relative overflow-hidden"
                                   >
                                      <span className="inline-block px-4 py-1 bg-brand-gold/10 text-brand-dark dark:text-brand-gold font-bold rounded-full text-sm mb-4 border border-brand-gold/20">
                                        {item.year}
                                      </span>
                                      <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-3 flex items-center md:justify-inherit gap-2">
                                        {item.title}
                                        <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-gold" />
                                      </h3>
                                      <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 leading-relaxed">{item.description}</p>
                                   </button>
                                </div>
                                
                                {/* Center Dot */}
                                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-10">
                                    <div className={`w-6 h-6 rounded-full border-4 border-[#050f1e] dark:border-[#050f1e] shadow-lg ${item.status === 'current' ? 'bg-brand-gold animate-pulse shadow-brand-gold/50' : 'bg-slate-400 dark:bg-slate-600'}`}></div>
                                </div>
                                
                                {/* Spacer */}
                                <div className="hidden md:block flex-1"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionContainer>
        </div>
    )
}

// --- TEAM SECTION ---
export const TeamSection = () => {
    const { t } = useApp();
    const [activeGroup, setActiveGroup] = useState(TEAM_GROUPS[0].id);
    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

    const activeMembers = TEAM_GROUPS.find(g => g.id === activeGroup)?.members || [];

    return (
        <SectionContainer id="team">
            <Modal isOpen={!!selectedMember} onClose={() => setSelectedMember(null)} title={selectedMember?.name || "Profile"}>
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="w-full md:w-1/3">
                        <div className="aspect-square rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-white/10 shadow-lg mb-6 bg-slate-100 dark:bg-white/5 relative">
                            {selectedMember?.image ? (
                                <img src={selectedMember.image} alt={selectedMember.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-brand-gold bg-brand-dark/5 dark:bg-brand-gold/10">
                                    {selectedMember?.name.substring(0, 2)}
                                </div>
                            )}
                        </div>
                        <div className="flex gap-3 justify-center">
                            {selectedMember?.linkedin && (
                                <a href={selectedMember.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-[#0077b5] text-white rounded-full hover:opacity-90 transition-opacity">
                                    <Linkedin size={20} />
                                </a>
                            )}
                            {selectedMember?.instagram && (
                                <a href={selectedMember.instagram} target="_blank" rel="noreferrer" className="p-3 bg-gradient-to-br from-purple-600 to-orange-500 text-white rounded-full hover:opacity-90 transition-opacity">
                                    <Instagram size={20} />
                                </a>
                            )}
                        </div>
                    </div>
                    <div className="w-full md:w-2/3 space-y-6">
                        <div>
                            <span className="inline-block px-3 py-1 bg-brand-gold/20 text-brand-dark dark:text-brand-gold text-xs font-bold uppercase tracking-widest rounded-md mb-2">{selectedMember?.role}</span>
                            <h2 className="text-3xl font-bold text-brand-dark dark:text-white">{selectedMember?.name}</h2>
                        </div>
                        
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="bg-slate-50 dark:bg-[#0a1c3d] p-5 rounded-xl border border-slate-200 dark:border-white/5">
                                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">
                                    <MapPin size={14} /> Origin
                                </div>
                                <p className="font-medium text-brand-dark dark:text-slate-200">{selectedMember?.origin || "-"}</p>
                            </div>
                            <div className="bg-slate-50 dark:bg-[#0a1c3d] p-5 rounded-xl border border-slate-200 dark:border-white/5">
                                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">
                                    <Star size={14} /> Motivation
                                </div>
                                <p className="font-medium text-brand-dark dark:text-slate-200">{selectedMember?.reason || "-"}</p>
                            </div>
                        </div>

                        <div>
                             <h5 className="font-bold text-brand-dark dark:text-white mb-3">Key Skills</h5>
                             <div className="flex flex-wrap gap-2">
                                 {selectedMember?.skills && selectedMember.skills.length > 0 ? (
                                     selectedMember.skills.map((skill, i) => (
                                         <span key={i} className="px-4 py-1.5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-brand-dark dark:text-slate-300 text-sm rounded-full font-medium">
                                             {skill}
                                         </span>
                                     ))
                                 ) : (
                                     <span className="text-slate-500 italic">No skills listed.</span>
                                 )}
                             </div>
                        </div>
                    </div>
                </div>
            </Modal>

             <SectionHeader title={t('nav.team')} subtitle="The diverse minds driving innovation." />
             
             {/* Team Tabs */}
             <div className="flex flex-wrap justify-center gap-3 mb-16">
                {TEAM_GROUPS.map((group) => (
                    <button
                        key={group.id}
                        onClick={() => setActiveGroup(group.id)}
                        className={`px-6 py-3 rounded-full text-sm font-bold transition-all border ${
                            activeGroup === group.id 
                            ? 'bg-brand-gold border-brand-gold text-brand-dark shadow-lg scale-105' 
                            : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10'
                        }`}
                    >
                        {group.name}
                    </button>
                ))}
             </div>

             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {activeMembers.map((member, i) => (
                    <button 
                        key={i} 
                        onClick={() => setSelectedMember(member)}
                        className="group relative text-left focus:outline-none h-full"
                    >
                        <div className="bg-white dark:bg-[#0a1c3d] border border-slate-200 dark:border-white/10 rounded-[2rem] p-8 shadow-lg hover:shadow-2xl hover:border-brand-gold/50 transition-all duration-300 hover:-translate-y-2 h-full flex flex-col items-center relative overflow-hidden">
                            
                            <div className="relative w-32 h-32 mb-6">
                                <div className="absolute inset-0 rounded-full border-2 border-brand-gold border-dashed animate-[spin_10s_linear_infinite] opacity-0 group-hover:opacity-50 transition-opacity"></div>
                                <div className="w-full h-full rounded-full overflow-hidden shadow-md relative z-10 bg-slate-100 dark:bg-white/5 flex items-center justify-center border-4 border-white dark:border-[#0a1c3d]">
                                    {member.image ? (
                                        <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    ) : (
                                        <span className="text-3xl font-bold text-brand-gold">{member.name.substring(0, 2)}</span>
                                    )}
                                </div>
                                <div className="absolute bottom-0 right-0 bg-brand-gold text-brand-dark p-2 rounded-full z-20 shadow-lg scale-0 group-hover:scale-100 transition-transform duration-300">
                                    <ArrowRight size={16} />
                                </div>
                            </div>
                            
                            <div className="text-center relative z-10 w-full">
                                <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-1 group-hover:text-brand-gold transition-colors truncate">{member.name}</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider font-bold mb-4">{member.role}</p>
                            </div>
                            
                            <div className="mt-auto flex justify-center gap-2 flex-wrap">
                                {member.skills?.slice(0, 2).map((s, idx) => (
                                    <span key={idx} className="text-[10px] px-2 py-1 bg-slate-100 dark:bg-white/5 rounded-md text-slate-600 dark:text-slate-400 font-mono uppercase border border-slate-200 dark:border-white/5">
                                        {s}
                                    </span>
                                ))}
                                {member.skills && member.skills.length > 2 && (
                                    <span className="text-[10px] px-2 py-1 bg-slate-100 dark:bg-white/5 rounded-md text-slate-600 dark:text-slate-400 font-mono uppercase border border-slate-200 dark:border-white/5">+{member.skills.length - 2}</span>
                                )}
                            </div>
                        </div>
                    </button>
                ))}
             </div>
        </SectionContainer>
    )
}

// --- INFO SECTION (UPDATED) ---
export const InfoSection = () => {
  const { t, language } = useApp();
  const note = getConstant(OPERATING_HOURS.note, language);

  return (
    <div id="info" className="py-24 bg-slate-50 dark:bg-[#050f1e] transition-colors duration-300">
       <SectionContainer id="info-inner">
          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
               {/* Hours Card */}
               <div className="bg-white dark:bg-[#0a1c3d] p-8 md:p-12 rounded-[2rem] border border-slate-200 dark:border-white/10 shadow-xl flex flex-col justify-center">
                   <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-8 flex items-center gap-3 border-b border-slate-100 dark:border-white/10 pb-6">
                      <Clock className="text-brand-gold" size={32} /> {t('sections.hoursTitle')}
                   </h3>
                   <div className="space-y-6 text-slate-700 dark:text-slate-300 text-xl">
                       <div className="flex justify-between items-center">
                           <span className="text-slate-500 dark:text-slate-400">Weekdays</span>
                           <span className="font-bold text-brand-dark dark:text-white bg-slate-100 dark:bg-white/5 px-4 py-2 rounded-xl">{OPERATING_HOURS.weekdays}</span>
                       </div>
                       <div className="flex justify-between items-center">
                           <span className="text-slate-500 dark:text-slate-400">Weekend</span>
                           <span className="font-bold text-red-500 px-4 py-2 rounded-xl bg-red-50 dark:bg-red-900/20">{OPERATING_HOURS.weekend}</span>
                       </div>
                       <p className="text-base italic opacity-70 pt-6 border-t border-slate-100 dark:border-white/5 text-center">"{note}"</p>
                   </div>
               </div>

               {/* Map Card */}
               <div className="bg-[#0a1c3d] text-white rounded-[2.5rem] overflow-hidden shadow-2xl relative min-h-[400px] border border-slate-200 dark:border-white/10">
                    <div className="absolute top-0 left-0 z-10 p-8 pointer-events-none w-full bg-gradient-to-b from-black/50 to-transparent">
                        <h3 className="text-2xl font-bold flex items-center gap-3 mb-1 text-white">
                            <MapPin className="text-brand-gold" fill="currentColor" /> {t('sections.locationTitle')}
                        </h3>
                        <p className="text-slate-200 text-sm opacity-90 ml-9">{t('sections.locationSubtitle')}</p>
                    </div>
                    <div className="absolute inset-0 w-full h-full">
                        <Suspense fallback={<div className="w-full h-full bg-[#0a1c3d] flex items-center justify-center text-brand-gold">Loading 3D Map...</div>}>
                            <LocationGlobeScene />
                        </Suspense>
                    </div>
                    {/* Legend overlay */}
                    <div className="absolute bottom-6 right-6 z-10 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-xs font-bold border border-white/10">
                        <div className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></div> HQ: Indonesia
                    </div>
               </div>
          </div>
       </SectionContainer>
    </div>
  );
}

// --- CONTACT SECTION ---
export const ContactSection = () => {
  const { t } = useApp();
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <SectionContainer id="contact" className="mb-24 relative">
      <div className="absolute inset-0 -z-10 overflow-hidden rounded-[3rem] opacity-50 dark:opacity-100">
          <Suspense fallback={null}>
              <ContactNetworkScene />
          </Suspense>
      </div>
      
      <div className="relative bg-white/40 dark:bg-black/60 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-[3rem] p-8 md:p-16 shadow-2xl overflow-hidden">
        {/* Top Bar Accent */}
        <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-brand-gold via-[#d4a017] to-brand-dark"></div>
        
        <div className="flex flex-col lg:flex-row gap-16 relative z-10 items-center">
          <div className="lg:w-1/2 space-y-10">
            <div>
                <span className="inline-block px-4 py-1 bg-brand-gold text-brand-dark font-bold rounded-full text-xs tracking-wider uppercase mb-6 animate-pulse">Open for Collaboration</span>
                <h2 className="text-5xl md:text-7xl font-bold text-brand-dark dark:text-white leading-tight drop-shadow-sm">{t('sections.contactTitle')}</h2>
            </div>
            <p className="text-slate-800 dark:text-slate-200 text-xl leading-relaxed font-medium">
              Ready to synthesize your future? Let's build inclusive, humane technology together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-white/40 dark:border-white/10 shadow-sm">
                     <div className="w-12 h-12 rounded-full bg-brand-dark text-brand-gold flex items-center justify-center">
                         <Code size={24} />
                     </div>
                     <div>
                         <h4 className="font-bold text-brand-dark dark:text-white">Development</h4>
                         <p className="text-xs text-slate-600 dark:text-slate-400">Custom Software</p>
                     </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 dark:bg-white/5 border border-white/40 dark:border-white/10 shadow-sm">
                     <div className="w-12 h-12 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center">
                         <Heart size={24} />
                     </div>
                     <div>
                         <h4 className="font-bold text-brand-dark dark:text-white">Inclusivity</h4>
                         <p className="text-xs text-slate-600 dark:text-slate-400">Accessibility Audit</p>
                     </div>
                </div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2">
              <form className="bg-white dark:bg-[#0a1c3d] p-8 md:p-10 rounded-[2rem] shadow-2xl border border-slate-200 dark:border-white/10 relative" onSubmit={handleSubmit}>
                  {formState === 'success' ? (
                    <div className="h-[400px] flex flex-col items-center justify-center text-center animate-fade-in">
                      <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-8 shadow-inner">
                          <CheckCircle size={48} />
                      </div>
                      <h3 className="text-3xl font-bold mb-4 text-brand-dark dark:text-white">Message Sent!</h3>
                      <p className="text-slate-600 dark:text-slate-400 mb-8">We'll get back to you within 24 hours.</p>
                      <Button variant="outline" onClick={() => setFormState('idle')}>Send Another</Button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="group">
                                <label htmlFor="name" className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider ml-1">Name</label>
                                <input type="text" id="name" className="w-full px-5 py-4 bg-slate-50 dark:bg-[#050f1e] border border-slate-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-brand-gold outline-none text-brand-dark dark:text-white transition-all" required placeholder="John Doe" />
                            </div>
                            <div className="group">
                                <label htmlFor="email" className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider ml-1">Email</label>
                                <input type="email" id="email" className="w-full px-5 py-4 bg-slate-50 dark:bg-[#050f1e] border border-slate-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-brand-gold outline-none text-brand-dark dark:text-white transition-all" required placeholder="john@example.com" />
                            </div>
                        </div>
                        <div className="group">
                            <label htmlFor="message" className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider ml-1">Message</label>
                            <textarea id="message" rows={4} className="w-full px-5 py-4 bg-slate-50 dark:bg-[#050f1e] border border-slate-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-brand-gold outline-none text-brand-dark dark:text-white resize-none transition-all" required placeholder="Tell us about your project..."></textarea>
                        </div>
                        <Button className="w-full py-4 text-lg shadow-xl" disabled={formState === 'submitting'}>
                            {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                        </Button>
                    </div>
                  )}
              </form>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
};
