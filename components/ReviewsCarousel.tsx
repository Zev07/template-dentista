'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Review {
  id: number;
  name: string;
  shortText: string;
}

export default function ReviewsCarousel() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch('/api/reviews');
        if (res.ok) {
          const data = await res.json();
          setReviews(data);
        }
      } catch (error) {
        console.error('Error fetching reviews:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const nextReview = () => setCurrentIndex((prev) => (prev + 1) % reviews.length);
  const prevReview = () => setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  if (isLoading) return (
    <div className="py-24 flex justify-center items-center bg-primary-light/10">
      <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="py-20 md:py-28 bg-surface relative overflow-hidden border-t border-secondary-light/5">
      {/* Background Decorativo */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-accent rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-accent rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-24 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <motion.span 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-3 block"
          >
            Depoimentos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-light text-secondary tracking-tight leading-tight"
          >
            A confiança de quem <br className="hidden md:block" /> 
            <span className="italic font-serif">trabalha conosco</span>
          </motion.h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="bg-primary/40 backdrop-blur-sm border border-secondary-light/10 rounded-2xl p-8 md:p-20 shadow-2xl relative">
            <Quote className="absolute top-6 left-6 md:top-10 md:left-10 text-accent opacity-20" size={40} />

            <div className="min-h-[280px] md:min-h-[220px] flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.05, y: -10 }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  className="text-center w-full"
                >
                  <div className="flex justify-center gap-1.5 mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="text-accent fill-accent shadow-accent/50" />
                    ))}
                  </div>
                  
                  <p className="text-lg md:text-2xl text-secondary-light font-light leading-relaxed md:leading-loose mb-10 max-w-3xl mx-auto italic px-2">
                    "{reviews[currentIndex].shortText}"
                  </p>
                  
                  {/* Assinatura */}
                  <div className="flex flex-col items-center">
                    <div className="h-px w-12 bg-accent/30 mb-6" />
                    <h4 className="font-bold text-sm md:text-base uppercase tracking-[0.2em] text-secondary">
                      {reviews[currentIndex].name}
                    </h4>
                    <span className="text-[10px] md:text-xs text-accent font-medium mt-2 tracking-widest uppercase">
                      Avaliação via Google Maps
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controles de Navegação - Adaptados para Mobile */}
            <div className="flex justify-center md:block mt-8 md:mt-0">
              <button 
                onClick={prevReview}
                className="md:absolute md:top-1/2 md:-left-8 md:-translate-y-1/2 mx-2 w-12 h-12 rounded-full bg-surface border border-secondary-light/10 flex items-center justify-center text-secondary hover:bg-accent hover:text-primary transition-all duration-500 shadow-xl pointer-events-auto group"
              >
                <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <button 
                onClick={nextReview}
                className="md:absolute md:top-1/2 md:-right-8 md:-translate-y-1/2 mx-2 w-12 h-12 rounded-full bg-surface border border-secondary-light/10 flex items-center justify-center text-secondary hover:bg-accent hover:text-primary transition-all duration-500 shadow-xl pointer-events-auto group"
              >
                <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Indicadores de posição (Dots) */}
          <div className="flex justify-center gap-3 mt-10">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1 transition-all duration-500 rounded-full ${
                  idx === currentIndex ? 'w-8 bg-accent' : 'w-2 bg-secondary-light/20'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}