import React, { useState } from 'react';
import { Section, SectionHeader, Card, Button, Badge } from '../components/UI';
import { Mail, MapPin, Phone } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for reaching out! We will get back to you shortly.');
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-20">
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <Badge>Contact Us</Badge>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Let's Build Something Brilliant</h1>
            <p className="text-lg text-slate-400 mb-10">
              Ready to start your next project? We're currently accepting new partnerships for Q4.
            </p>

            <div className="space-y-8">
               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-indigo-400 shrink-0">
                      <Mail />
                  </div>
                  <div>
                      <h4 className="text-white font-bold mb-1">Email Us</h4>
                      <p className="text-slate-400">hello@designminted.com</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-indigo-400 shrink-0">
                      <Phone />
                  </div>
                  <div>
                      <h4 className="text-white font-bold mb-1">Call Us</h4>
                      <p className="text-slate-400">+1 (555) 123-4567</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-indigo-400 shrink-0">
                      <MapPin />
                  </div>
                  <div>
                      <h4 className="text-white font-bold mb-1">Visit Us</h4>
                      <p className="text-slate-400">123 Creative Avenue, Design District<br/>New York, NY 10013</p>
                  </div>
               </div>
            </div>

            <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="aspect-[16/9] w-full bg-slate-800 rounded-lg overflow-hidden relative">
                    {/* Fake Map */}
                    <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/-74.0060,40.7128,13,0/600x400')] bg-cover bg-center grayscale opacity-60"></div>
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                         <MapPin className="text-indigo-500 w-8 h-8 fill-indigo-500/20" />
                     </div>
                </div>
            </div>
          </div>

          <Card className="h-fit">
            <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Name</label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Email</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="john@company.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Service Interested In</label>
                  <select 
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors appearance-none"
                  >
                      <option value="" disabled selected>Select a service</option>
                      <option value="Branding">Branding</option>
                      <option value="Web Design">Web Design</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Other">Other</option>
                  </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Project Details</label>
                <textarea
                  required
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="Tell us about your project goals, timeline, and budget..."
                />
              </div>

              <Button type="submit" className="w-full">Send Inquiry</Button>
              <p className="text-xs text-slate-500 text-center mt-4">
                By submitting this form, you agree to our privacy policy. We respect your data.
              </p>
            </form>
          </Card>
        </div>
      </Section>
    </div>
  );
};
