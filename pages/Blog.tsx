import React from 'react';
import { Section, SectionHeader, Card, Badge } from '../components/UI';
import { BLOG_POSTS } from '../constants';

export const Blog: React.FC = () => {
  return (
    <div className="pt-20">
      <Section>
        <SectionHeader 
          title="Insights & News" 
          subtitle="Thoughts on design, technology, and the future of digital experiences."
          badge="Blog"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
                <Card key={post.id} className="p-0 overflow-hidden group border-0 bg-transparent">
                     <div className="relative aspect-video overflow-hidden rounded-xl mb-6">
                        <img 
                            src={post.imageUrl} 
                            alt={post.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                         <div className="absolute top-4 left-4">
                            <span className="bg-black/50 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full border border-white/10">{post.category}</span>
                        </div>
                     </div>
                     <div className="px-2">
                        <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                            <span>{post.date}</span>
                            <span>•</span>
                            <span>{post.author}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">{post.title}</h3>
                        <p className="text-slate-400 text-sm mb-4">{post.excerpt}</p>
                        <a href="#" className="text-indigo-400 text-sm font-semibold hover:text-white transition-colors">Read Article &rarr;</a>
                     </div>
                </Card>
            ))}
        </div>
      </Section>
    </div>
  );
};
