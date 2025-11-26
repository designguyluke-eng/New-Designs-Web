import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';
import { Button, Section, Card, SectionHeader, Badge } from '../components/UI';
import { ICONS, SERVICES, PROJECTS } from '../constants';

export const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />
          <div className="absolute -bottom-32 left-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-slate-300">Available for new projects</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-tight mb-8 tracking-tight">
            Where Design <br/>
            <span className="text-gradient">Meets Creativity</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            We are Design Minted. A hyperrealistic digital agency blending innovative aesthetics with optimal usability to build instant trust.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="w-full sm:w-auto">Start Your Project <ArrowRight className="w-5 h-5" /></Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">View Portfolio</Button>
            </Link>
          </div>

          {/* Abstract Dashboard/Visual Placeholder */}
          <div className="mt-20 relative mx-auto max-w-5xl">
            <div className="glass-panel rounded-t-2xl border-b-0 p-2 md:p-4">
               <img 
                src="https://picsum.photos/id/12/1200/600" 
                alt="Hero Visual" 
                className="rounded-lg shadow-2xl opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <Section>
        <SectionHeader 
          title="Crafting Digital Excellence" 
          subtitle="We bring a multidisciplinary approach to every project, ensuring your brand stands out in a crowded digital landscape."
          badge="Our Expertise"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.slice(0, 3).map((service) => (
            <Card key={service.id} className="group">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                {ICONS[service.icon]}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-slate-400 mb-6 text-sm">{service.description}</p>
              <Link to="/services" className="text-indigo-400 text-sm font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* Selected Work */}
      <Section className="bg-slate-900/50">
        <div className="flex justify-between items-end mb-16">
          <SectionHeader 
            title="Selected Works" 
            subtitle="A curation of our finest digital experiences."
            badge="Portfolio"
          />
          <Link to="/portfolio" className="hidden md:block">
            <Button variant="secondary">View All Works</Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.slice(0, 4).map((project, index) => (
            <div key={project.id} className={`group relative overflow-hidden rounded-2xl ${index === 0 || index === 3 ? 'md:col-span-2 aspect-[21/9]' : 'aspect-square'}`}>
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-indigo-400 text-sm font-bold tracking-wider mb-2">{project.category}</span>
                <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-300 line-clamp-1">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
           <Link to="/portfolio">
            <Button variant="secondary" className="w-full">View All Works</Button>
          </Link>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
             <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur-2xl opacity-20" />
             <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
               <img src="https://picsum.photos/id/3/800/800" alt="Office" className="w-full" />
             </div>
             {/* Float Stat */}
             <div className="absolute -bottom-8 -right-8 bg-slate-950 p-6 rounded-xl border border-white/10 shadow-2xl max-w-xs">
                <div className="flex items-center gap-4 mb-2">
                   <div className="text-yellow-400 flex">
                     {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
                   </div>
                   <span className="text-white font-bold">4.9/5</span>
                </div>
                <p className="text-slate-400 text-sm">Rated by 100+ happy clients worldwide.</p>
             </div>
          </div>
          
          <div>
            <Badge>Why Us</Badge>
            <h2 className="text-4xl font-display font-bold text-white mb-6">
              We Don't Just Design.<br/>We Define.
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              At Design Minted, we combine data-driven strategy with world-class aesthetics. We don't settle for "good enough". We aim for extraordinary.
            </p>
            
            <ul className="space-y-4 mb-10">
              {['Award-Winning Design Team', 'Data-Driven Strategies', 'Agile Development Process', '24/7 Dedicated Support'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white">
                  <CheckCircle className="w-5 h-5 text-indigo-500" />
                  {item}
                </li>
              ))}
            </ul>
            
            <Link to="/about">
              <Button variant="outline">Learn About Our Process</Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="!py-0">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-900 to-purple-900 px-6 py-20 text-center">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Ready to create something legendary?</h2>
            <p className="text-indigo-200 text-lg mb-8">Join the ranks of market leaders who trust Design Minted with their digital presence.</p>
            <Link to="/contact">
              <Button size="lg" className="shadow-lg shadow-indigo-900/50">Schedule a Call</Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
};
