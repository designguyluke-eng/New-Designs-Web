import React, { useState } from 'react';
import { Section, SectionHeader, Badge } from '../components/UI';
import { PROJECTS } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web', 'Branding', 'Animation', 'Print', 'Marketing'];

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="pt-20">
      <Section>
        <SectionHeader
          title="Our Work"
          subtitle="Explore a selection of our recent projects. We take pride in delivering excellence across every pixel."
          badge="Portfolio"
        />

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat 
                  ? 'bg-white text-black shadow-lg shadow-white/20' 
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4">
                <div className="absolute inset-0 bg-indigo-900/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <ArrowUpRight className="w-5 h-5 text-black" />
                    </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                   <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                   <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{project.category}</span>
                </div>
                <p className="text-slate-400 text-sm line-clamp-1">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};
