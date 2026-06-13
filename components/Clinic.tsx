'use client';

import { motion } from 'framer-motion';
import { Car, Clock, MapPin, Navigation } from 'lucide-react';

export default function Clinic() {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-primary-light relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-24">
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative h-[500px] md:h-[600px] w-full"
          >
            <div className="absolute top-0 left-0 w-[80%] h-[75%] rounded-none overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1000&auto=format&fit=crop" 
                alt="Main Space" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-secondary/10 mix-blend-multiply pointer-events-none"></div>
            </div>

            <div className="absolute bottom-0 right-0 w-[55%] h-[55%] border-8 border-primary-light bg-surface shadow-2xl overflow-hidden z-10">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop" 
                alt="Premium Features" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 w-24 h-24 border border-accent/30 rounded-full z-0 pointer-events-none"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="space-y-10"
          >
            <div>
              <span className="text-accent text-[11px] font-bold uppercase tracking-[0.3em] mb-4 block">
                Your Experience
              </span>
              <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-secondary leading-tight">
                Technology, comfort and <br />
                <span className="text-accent italic font-serif">Excellence</span>
              </h2>
            </div>
            
            <p className="text-secondary-light/80 font-light leading-relaxed">
              Every detail has been carefully designed to deliver an exceptional experience. From the moment you arrive through the completion of your service, you'll enjoy a welcoming atmosphere, refined ambiance, and cutting-edge technology.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 pt-6 border-t border-secondary-light/10">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-secondary">
                  <MapPin size={20} className="text-accent" strokeWidth={1.5} />
                  <h4 className="font-bold text-[11px] uppercase tracking-[0.2em]">Location</h4>
                </div>
                <p className="text-sm text-secondary-light/80 font-light leading-relaxed pl-8">
                  123 Main Street<br />
                  City, State 12345<br />
                  ZIP: 12345
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-secondary">
                  <Clock size={20} className="text-accent" strokeWidth={1.5} />
                  <h4 className="font-bold text-[11px] uppercase tracking-[0.2em]">Hours</h4>
                </div>
                <p className="text-sm text-secondary-light/80 font-light leading-relaxed pl-8">
                  Monday to Friday: 9AM - 6PM<br />
                  Saturday: By Appointment<br />
                  Sunday: Closed
                </p>
              </div>

              <div className="space-y-3 sm:col-span-2">
                <div className="flex items-center gap-3 text-secondary">
                  <Car size={20} className="text-accent" strokeWidth={1.5} />
                  <h4 className="font-bold text-[11px] uppercase tracking-[0.2em]">Amenities</h4>
                </div>
                <p className="text-sm text-secondary-light/80 font-light leading-relaxed pl-8">
                  On-site parking available with convenient valet service for your comfort.
                </p>
              </div>

            </div>

            <div className="pt-4">
              <a 
                href="https://maps.google.com/?q=123+Main+Street+City+State" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-transparent border border-secondary/20 text-secondary px-8 py-4 hover:border-accent hover:bg-accent hover:text-primary transition-all duration-500 group"
              >
                <Navigation size={16} className="group-hover:-translate-y-1 transition-transform" />
                <span className="font-bold tracking-[0.2em] uppercase text-[10px]">
                  Get Directions
                </span>
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}