import React from 'react';
import { Section, SectionHeader, Card, Button, Badge } from '../components/UI';
import { PLANS } from '../constants';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Pricing: React.FC = () => {
  return (
    <div className="pt-20">
      <Section>
        <SectionHeader 
          center 
          title="Simple, Transparent Pricing" 
          subtitle="Choose the perfect plan for your business needs. No hidden fees."
          badge="Pricing"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PLANS.map((plan) => (
            <div key={plan.name} className={`relative flex flex-col p-8 rounded-3xl border transition-transform duration-300 ${plan.isPopular ? 'bg-white/5 border-indigo-500/50 scale-105 z-10 shadow-2xl shadow-indigo-900/20' : 'bg-transparent border-white/10 hover:border-white/20'}`}>
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                   <span className="bg-indigo-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">Most Popular</span>
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-lg font-medium text-slate-300 mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-slate-500">/project</span>}
                </div>
                <p className="text-sm text-slate-400 mt-4 h-10">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                     <Check className="w-5 h-5 text-indigo-500 shrink-0" />
                     {feature}
                  </li>
                ))}
              </ul>

              <Link to="/contact">
                <Button 
                    variant={plan.isPopular ? 'primary' : 'secondary'} 
                    className="w-full"
                >
                    Choose {plan.name}
                </Button>
              </Link>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center max-w-2xl mx-auto">
             <h3 className="text-xl font-bold text-white mb-4">Need something specific?</h3>
             <p className="text-slate-400 mb-8">
                We understand that every project is unique. If you need a custom solution or have specific requirements not covered above, let's talk.
             </p>
             <Link to="/contact">
                <Button variant="outline">Contact Sales</Button>
             </Link>
        </div>
      </Section>
    </div>
  );
};
