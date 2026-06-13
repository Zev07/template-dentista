import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] text-[#FAFAFA] pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-accent text-[#0A0A0A] flex items-center justify-center font-bold text-xl transition-transform group-hover:rotate-12">
                B
              </div>
              <span className="text-2xl font-bold tracking-tighter text-white">
                <span className="font-light italic text-accent">Brand</span>
              </span>
            </Link>
            <p className="text-[#A1A1AA] text-sm leading-relaxed max-w-xs font-light">
              Entregando serviços premium com inovação digital e excelência profissional.
            </p>
            <div className="inline-block px-3 py-1 border border-white/10 text-[10px] tracking-[0.2em] text-[#A1A1AA] uppercase bg-white/5">
              Licença: 123.456
            </div>
          </div>

          <div className="lg:pl-10">
            <h4 className="text-accent text-[11px] font-bold uppercase tracking-[0.3em] mb-8">Navegação</h4>
            <ul className="space-y-4">
              {['Início', 'Serviços', 'Sobre', 'Contato'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '')}`} 
                    className="text-[#A1A1AA] hover:text-accent transition-colors text-sm font-medium tracking-wide flex items-center gap-2 group"
                  >
                    {/* Linha animada de hover bem sutil */}
                    <span className="w-0 h-px bg-accent transition-all duration-300 group-hover:w-3"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-accent text-[11px] font-bold uppercase tracking-[0.3em] mb-8">Contato</h4>
            <ul className="space-y-5 text-sm text-[#A1A1AA] font-light">
              <li className="flex items-start gap-4">
                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                <span>Rua Principal, 123<br/>Cidade, Estado 12345</span>
              </li>
              <li className="flex items-center gap-4 group">
                <Phone size={18} className="text-accent shrink-0" />
                <a href="https://wa.me/5511999999999" className="group-hover:text-white transition-colors italic tracking-widest">
                  +55 11 99999-9999
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-accent shrink-0" />
                <span className="opacity-80">contato@brand.com</span>
              </li>
            </ul>
          </div>

          <div className="lg:text-right">
            <h4 className="text-accent text-[11px] font-bold uppercase tracking-[0.3em] mb-8 lg:justify-end flex">Redes Sociais</h4>
            <div className="flex gap-4 lg:justify-end mb-8">
              <a href="#" className="w-12 h-12 rounded-none bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-accent hover:border-accent hover:text-[#0A0A0A] transition-all duration-500">
                <Instagram size={20} />
              </a>
            </div>
            <p className="text-[11px] text-[#A1A1AA] uppercase tracking-[0.2em]">
              Seg — Sex: 09h às 18h
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] text-[#A1A1AA] uppercase tracking-[0.2em]">
            &copy; {currentYear} Dr. Michel • Todos os direitos reservados
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            <Link href="#" className="hover:text-white transition-colors">LGPD</Link>
            <Link href="#" className="hover:text-white transition-colors">Termos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}