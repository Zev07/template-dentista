'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', service: '' });
  const [honeypot, setHoneypot] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot) {
      console.warn('Request blocked by security filter.');
      return;
    }

    const phone = "5511999999999";
    const nomeLimpo = formData.name.trim();
    const servico = formData.service || 'get in touch';
    const text = `Hello!\n\nMy name is *${nomeLimpo}* and I'd like to learn more about:\n_${servico}_\n\nCan we schedule a time to talk?`;
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="py-24 md:py-32 bg-surface relative overflow-hidden border-t border-secondary-light/5">
      
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-light/30 -skew-x-12 translate-x-20 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Lado Esquerdo: Copy e Confiança */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-10"
          >
            <div>
              <span className="text-accent text-[11px] font-bold uppercase tracking-[0.3em] mb-4 block">
                Get in Touch
              </span>
              <h2 className="text-4xl md:text-6xl font-light tracking-tighter text-secondary leading-tight">
                Ready to Get <br />
                <span className="text-accent italic font-serif">Started?</span>
              </h2>
            </div>
            
            <p className="text-lg md:text-xl text-secondary-light/80 font-light leading-relaxed max-w-md">
              Fill out the form below and our team will contact you shortly via WhatsApp.
            </p>

            {/* Selo de Segurança LGPD */}
            <div className="flex items-start gap-5 p-6 md:p-8 bg-primary border-l-2 border-accent shadow-xl">
              <ShieldCheck className="text-accent shrink-0 mt-1" size={28} strokeWidth={1.5} />
              <div>
                <h4 className="font-bold text-[11px] uppercase tracking-[0.2em] text-secondary mb-2">
                  Your Privacy Protected
                </h4>
                <p className="text-sm text-secondary-light/70 font-light leading-relaxed">
                  Secure environment. Your information is treated with absolute confidentiality and not shared with third parties.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="bg-primary p-8 md:p-14 shadow-2xl border border-secondary-light/10 relative"
          >
            <form onSubmit={handleSubmit} className="space-y-10">
              
              <div className="absolute w-0 h-0 opacity-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="bot-field">Do not fill if human:</label>
                <input 
                  type="text" id="bot-field" name="bot-field" tabIndex={-1} autoComplete="off"
                  value={honeypot} onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div className="space-y-3 group relative">
                <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary-light/60 group-focus-within:text-accent transition-colors">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-transparent border-b border-secondary-light/20 focus:border-accent pb-3 text-secondary text-lg font-light outline-none transition-all placeholder:text-secondary-light/30"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              {/* Service Selection */}
              <div className="space-y-3 group relative">
                <label htmlFor="service" className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary-light/60 group-focus-within:text-accent transition-colors">
                  Interest Area
                </label>
                <div className="relative">
                  <select
                    id="service"
                    required
                    className="w-full bg-transparent border-b border-secondary-light/20 focus:border-accent pb-3 text-secondary text-lg font-light outline-none transition-all appearance-none cursor-pointer"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="" disabled className="bg-primary text-secondary-light">Select your interest...</option>
                    <option value="Service One" className="bg-primary">Service One</option>
                    <option value="Service Two" className="bg-primary">Service Two</option>
                    <option value="Service Three" className="bg-primary">Service Three</option>
                    <option value="Service Four" className="bg-primary">Service Four</option>
                    <option value="General Inquiry" className="bg-primary">General Inquiry</option>
                  </select>
                  <ChevronDown className="absolute right-0 top-1 text-secondary-light/50 pointer-events-none group-focus-within:text-accent transition-colors" size={20} />
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full flex items-center justify-between bg-secondary text-primary px-8 py-5 mt-4 hover:bg-accent hover:text-secondary transition-all duration-500 shadow-xl group"
              >
                <span className="font-bold tracking-[0.2em] uppercase text-[11px]">
                  Send Message
                </span>
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
              
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}