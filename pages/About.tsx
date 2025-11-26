import React from 'react';
import { Section, SectionHeader, Card, Badge } from '../components/UI';
import { TEAM, ICONS } from '../constants';

export const About: React.FC = () => {
  return (
    <div className="pt-20">
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
                <Badge>Our Mission</Badge>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                    Redefining Digital <br/> Possibilities
                </h2>
                <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                    Design Minted was founded on a simple premise: technology should be beautiful. We are a collective of dreamers, doers, and designers who believe that great design is not just about how things look, but how they work.
                </p>
                <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                    Our process is deeply collaborative. We don't work for you; we work with you. By immersing ourselves in your brand, we uncover the unique story that needs to be told.
                </p>
            </div>
             <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-3xl rounded-full" />
                <img 
                    src="https://picsum.photos/id/445/800/800" 
                    alt="Team collaboration" 
                    className="relative rounded-2xl border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
             </div>
        </div>
      </Section>

      <Section className="bg-slate-900/50">
        <SectionHeader center title="The Minds Behind The Magic" subtitle="Meet the leadership team driving innovation at Design Minted." badge="Our Team" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member) => (
                <div key={member.id} className="group">
                    <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4">
                         <img 
                            src={member.imageUrl} 
                            alt={member.name} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                             <p className="text-slate-300 text-xs">{member.bio}</p>
                        </div>
                    </div>
                    <h3 className="text-xl font-bold text-white">{member.name}</h3>
                    <p className="text-indigo-400 text-sm">{member.role}</p>
                </div>
            ))}
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
                { label: 'Projects Completed', value: '250+', icon: 'briefcase' },
                { label: 'Awards Won', value: '18', icon: 'award' },
                { label: 'Team Members', value: '45', icon: 'users' },
                { label: 'Global Clients', value: '120+', icon: 'globe' },
            ].map((stat, i) => (
                <Card key={i} className="text-center py-10">
                    <div className="w-12 h-12 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-4">
                         {ICONS[stat.icon]}
                    </div>
                    <h4 className="text-4xl font-bold text-white mb-2">{stat.value}</h4>
                    <p className="text-slate-500 text-sm">{stat.label}</p>
                </Card>
            ))}
        </div>
      </Section>
    </div>
  );
};
