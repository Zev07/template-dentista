'use client';

import { motion } from 'framer-motion';
import { Baby, Smile, Sparkles, Syringe } from 'lucide-react';

export default function Services() {
  const services = [
    { title: "Serviço Premium", icon: <Smile strokeWidth={1} size={38} />, desc: "Solução de alta qualidade com atenção aos detalhes." },
    { title: "Inovação", icon: <Sparkles strokeWidth={1} size={38} />, desc: "Tecnologia de ponta para melhor desempenho." },
    { title: "Suporte Dedicado", icon: <Baby strokeWidth={1} size={38} />, desc: "Equipe especializada pronta para ajudar." },
    { title: "Excelência", icon: <Syringe strokeWidth={1} size={38} />, desc: "Padrão elevado em tudo que fazemos." }
  ];

  return (
    <section id="servicos" className="py-24 bg-primary relative">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="max-w-3xl mb-16">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-light text-secondary tracking-tighter"
          >
            Nossos <span className="italic font-serif text-accent">Serviços</span>
          </motion.h2>
          <div className="h-px w-24 bg-accent mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-px bg-secondary-light/10 border border-secondary-light/10">
          {services.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group p-10 md:p-16 bg-primary hover:bg-secondary transition-all duration-700"
            >
              <div className="text-accent mb-8 transform transition-transform group-hover:scale-110 duration-700">
                {item.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-secondary group-hover:text-primary mb-4 transition-colors tracking-tight uppercase">
                {item.title}
              </h3>
              <p className="text-secondary-light/70 group-hover:text-primary/70 font-light leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}