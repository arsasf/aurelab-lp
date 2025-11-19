
import React, { useEffect, useState } from 'react';
import { SectionContainer, SectionHeader } from '../sections/Sections';
import { BLOG_POSTS } from '../../constants';
import { useApp } from '../../contexts/AppContext';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { BlogPost, Language } from '../../../types';

// Scroll to top wrapper
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return <>{children}</>;
}

export const BlogNewsPage: React.FC = () => {
  const { t, language } = useApp();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Select posts based on language, fallback to English if not found
  const currentPosts = BLOG_POSTS[language] || BLOG_POSTS[Language.EN];

  return (
    <PageWrapper>
      <div className="min-h-screen bg-brand-light dark:bg-brand-dark pt-28 pb-20">
         <SectionContainer id="blog-page">
            <SectionHeader title={t('nav.blog')} subtitle={t('pages.blog.subtitle')} />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
               {currentPosts.map((post) => (
                  <article 
                    key={post.id} 
                    onClick={() => setSelectedPost(post)}
                    className="bg-white dark:bg-[#0a1c3d] rounded-[2rem] overflow-hidden shadow-lg border border-slate-200 dark:border-white/10 hover:border-brand-gold/50 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full cursor-pointer group"
                  >
                     <div className="h-48 overflow-hidden relative">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute top-4 left-4 bg-brand-gold text-brand-dark px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                          {post.category}
                        </div>
                     </div>
                     <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-4">
                           <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                           <span className="flex items-center gap-1"><Tag size={14} /> {post.author}</span>
                        </div>
                        <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-3 group-hover:text-brand-gold transition-colors">{post.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">{post.excerpt}</p>
                        <div className="text-brand-gold font-bold uppercase text-sm flex items-center gap-2 group-hover:gap-3 transition-all mt-auto">
                           {t('common.readArticle')} <ArrowRight size={16} />
                        </div>
                     </div>
                  </article>
               ))}
            </div>
         </SectionContainer>

         {/* Blog Post Modal */}
         {selectedPost && (
           <Modal 
             isOpen={!!selectedPost} 
             onClose={() => setSelectedPost(null)} 
             title={selectedPost.category}
           >
              <div className="space-y-6">
                 <div className="rounded-2xl overflow-hidden w-full h-64 md:h-80 mb-6 relative">
                     <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                     <div className="absolute bottom-6 left-6 text-white">
                        <div className="flex items-center gap-4 text-sm font-medium mb-2 opacity-90">
                            <span className="flex items-center gap-1"><Calendar size={14} /> {selectedPost.date}</span>
                            <span className="flex items-center gap-1"><Tag size={14} /> {selectedPost.author}</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white">{selectedPost.title}</h2>
                     </div>
                 </div>
                 
                 <div 
                    className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed text-lg"
                    dangerouslySetInnerHTML={{ __html: selectedPost.content }}
                 />
                 
                 <hr className="border-slate-200 dark:border-white/10 my-8" />
                 
                 <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-brand-gold/20 text-brand-gold flex items-center justify-center font-bold text-lg">
                            {selectedPost.author.charAt(0)}
                        </div>
                        <div>
                            <span className="block text-brand-dark dark:text-white font-bold">{t('common.writtenBy')} {selectedPost.author}</span>
                            <span className="text-xs">Research & Development Team</span>
                        </div>
                    </div>
                    <button onClick={() => setSelectedPost(null)} className="text-brand-gold font-bold hover:underline">
                        {t('common.close')}
                    </button>
                 </div>
              </div>
           </Modal>
         )}

      </div>
    </PageWrapper>
  );
};
