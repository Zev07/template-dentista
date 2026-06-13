'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isMobileMenuOpen]);

  const menuItems = [
    { name: 'Início', href: '#inicio' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <>
      <header 
        className={`fixed w-full top-0 z-[60] transition-all duration-500 ${
          scrolled 
          ? 'bg-primary/90 backdrop-blur-md py-4 shadow-sm border-b border-accent/10' 
          : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <nav className="container mx-auto px-6 lg:px-24 flex items-center justify-between">
          <Link href="#inicio" className="flex items-center gap-3 z-[70]">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-secondary text-primary flex items-center justify-center font-serif text-xl md:text-2xl shadow-md">
              B
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-xl md:text-2xl font-light text-secondary leading-none tracking-tight">
                <span className="font-serif italic text-accent font-bold">Brand</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.4em] text-secondary-light font-bold mt-1">
                Premium
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            {menuItems.map((item) => (
              <Link 
                key={item.name} 
                href={item.href} 
                className="text-secondary-light hover:text-accent transition-all font-semibold text-[11px] tracking-[0.2em] uppercase relative group"
              >
                {item.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Link 
              href="#contato" 
              className="hidden lg:flex items-center gap-2 bg-secondary text-primary px-8 py-3.5 hover:bg-accent transition-colors duration-500 text-[11px] font-bold uppercase tracking-widest"
            >
              <Phone size={14} />
              Contact
            </Link>

            <button 
              className="lg:hidden w-12 h-12 flex items-center justify-end text-secondary z-[70] transition-transform active:scale-95"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[65] bg-primary flex flex-col justify-center px-8 lg:hidden"
          >
            <div className="absolute top-0 right-0 w-2/3 h-full bg-surface/50 -skew-x-12 translate-x-1/3 pointer-events-none" />

            <div className="flex flex-col space-y-10 relative z-10 mt-12">
              {menuItems.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * idx, ease: [0.22, 1, 0.36, 1], duration: 0.6 }}
                >
                  <Link 
                    href={item.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-4xl font-light text-secondary hover:text-accent transition-colors flex items-center gap-6 group"
                  >
                    <span className="text-sm font-bold text-accent/50 font-mono">0{idx + 1}</span>
                    <span className="group-hover:translate-x-4 transition-transform duration-300 uppercase tracking-tighter">
                      {item.name}
                    </span>
                  </Link>
                </motion.div>
              ))}
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, ease: [0.22, 1, 0.36, 1], duration: 0.8 }}
                className="pt-12 mt-4 border-t border-secondary/10"
              >
                <Link 
                  href="#contato" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-3 bg-secondary text-primary py-5 font-bold uppercase tracking-widest text-xs hover:bg-accent transition-colors duration-300"
                >
                  <Phone size={18} />
                  Get In Touch
                </Link>
                <p className="text-center text-secondary-light text-[10px] mt-8 tracking-[0.3em] uppercase opacity-70">
                  Anywhere • Worldwide
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}