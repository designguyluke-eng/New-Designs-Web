import React from 'react';
import { Section, SectionHeader, Card, Button } from '../components/UI';
import { ICONS, SERVICES } from '../constants';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services: React.FC = () => {
  return (
    <div className="pt-20">
      <Section>
        <SectionHeader
          center
          title="Our Expertise"
          subtitle="Comprehensive design and development solutions tailored to your unique business needs."
          badge="Services"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <Card key={service.id} className="flex flex-col h-full hover:bg-white/[0.02]">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 text-indigo-400 border border-indigo-500/20">
                {ICONS[service.icon]}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-slate-400 mb-8 flex-grow">{service.description}</p>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-indigo-400" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="mt-auto">
                <Button variant="outline" size="sm" className="w-full">Get Started</Button>
              </Link>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
};
