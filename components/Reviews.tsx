'use client';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

interface ReviewData {
  name: string;
  photo: string;
  text: string;
  rating: number;
}

export default function Reviews({ initialReviews }: { initialReviews?: ReviewData[] }) {
  const luxEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  const placeholderReviews = [
    {
      name: "Client One",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
      text: "Exceptional service and outstanding quality. The team exceeded my expectations and delivered results beyond what I hoped for.",
      rating: 5
    },
    {
      name: "Client Two",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&auto=format&fit=crop",
      text: "Professional and attentive. Every detail was carefully explained and executed. I highly recommend without hesitation.",
      rating: 5
    },
    {
      name: "Client Three",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop",
      text: "Excellence from start to finish. The environment is welcoming, the team is highly skilled, and the results speak for themselves.",
      rating: 5
    }
  ];

  const activeReviews = initialReviews && initialReviews.length > 0 ? initialReviews : placeholderReviews;
  const topThreeReviews = activeReviews.slice(0, 3);

  // Função para gerar um avatar chique caso a foto quebre
  const getFallbackAvatar = (name: string) => {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=F5F2EB&color=A3804C&font-size=0.4&bold=true`;
  };

  return (
    <section id="reviews" className="py-24 lg:py-32 bg-surface text-secondary border-t border-secondary-light/10 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-24">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: luxEase }}
          className="text-center mb-20"
        >
          <span className="text-accent text-[11px] font-bold uppercase tracking-[0.3em] mb-4 block">
            Depoimentos
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6">
            Experiências que <br className="md:hidden"/> <span className="text-accent italic font-serif">Transformam</span>
          </h2>
          <p className="text-secondary-light max-w-2xl mx-auto font-light leading-relaxed">
            Veja o que nossos clientes satisfeitos dizem sobre nosso serviço excepcional e compromisso com qualidade.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {topThreeReviews.map((review, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: luxEase }}
              className="bg-primary p-8 rounded-2xl shadow-sm border border-secondary/5 relative group hover:shadow-md transition-shadow duration-500 flex flex-col h-full"
            >
              <span className="text-8xl text-surface absolute top-2 right-6 font-serif leading-none z-0 group-hover:text-accent/5 transition-colors duration-500">
                "
              </span>
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-surface flex-shrink-0 shadow-inner bg-surface">
                  <img 
                    src={review.photo || getFallbackAvatar(review.name)} 
                    alt={`Photo of ${review.name}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = getFallbackAvatar(review.name);
                    }}
                  />
                </div>
                
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider text-secondary mb-1">
                    {review.name}
                  </h4>
                  <div className="flex gap-0.5 text-accent">
                    {[...Array(review.rating || 5)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-secondary-light leading-relaxed relative z-10 font-light flex-grow">
                "{review.text}"
              </p>
              
              <div className="mt-6 pt-6 border-t border-surface relative z-10">
                <span className="text-[11px] font-semibold tracking-wider uppercase text-secondary-light/60 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500/80"></span>
                  Cliente Verificado
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6, ease: luxEase }}
          className="text-center"
        >
          <a 
            href="https://maps.google.com/?cid=ID_DO_LUGAR_DELE" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-secondary hover:text-accent transition-colors underline-offset-8 decoration-accent/30 hover:underline"
          >
            Ler todas as avaliações no Google
          </a>
        </motion.div>

      </div>
    </section>
  );
}