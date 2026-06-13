'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  const luxEase = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center bg-primary-light overflow-hidden">
      <div className="w-full h-full grid lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-16 lg:py-20 lg:px-24 xl:px-32 order-1 relative z-10 pt-24 lg:pt-0">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: luxEase }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="h-px w-8 bg-accent"></span>
            <span className="text-accent font-semibold tracking-widest text-xs uppercase">
              Serviço Premium
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: luxEase }}
            className="text-5xl md:text-6xl lg:text-[4.5rem] font-bold text-secondary leading-[1.05] tracking-tight mb-8"
          >
            Transformando Sua <br />
            <span className="font-light italic text-secondary-light">Experiência</span> <br />
            em Realidade.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: luxEase }}
            className="text-lg text-secondary-light mb-12 max-w-lg leading-relaxed border-l-2 border-accent pl-6"
          >
            Uma experiência singular. Combinamos qualidade, inovação e um ambiente desenhado para seu absoluto conforto.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: luxEase }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <Link 
              href="#contato" 
              className="group flex items-center justify-center gap-3 bg-secondary text-primary px-10 py-5 rounded-none hover:bg-accent transition-all duration-500 w-full sm:w-auto shadow-lg hover:shadow-xl"
            >
              <span className="font-semibold tracking-wide uppercase text-sm">Começar Agora</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            
            <Link 
              href="#servicos"
              className="text-secondary font-medium uppercase tracking-wide text-sm hover:text-accent transition-colors underline-offset-8 decoration-accent/30 hover:underline"
            >
              Nossos Serviços
            </Link>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[60vh] lg:h-full order-2 overflow-hidden bg-surface mt-10 lg:mt-0"
        >
          <div className="absolute inset-0 bg-secondary/5 z-10 mix-blend-multiply pointer-events-none"></div>
          
          <Image
            src="/hero-image.jpg"
            alt="Imagem Destaque"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>

      </div>
    </section>
  );
}