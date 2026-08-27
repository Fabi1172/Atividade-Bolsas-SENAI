import React, { useState } from 'react';
import { Sparkles, Phone, Mail, MapPin, Instagram, Heart, ArrowUp, Send, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0B0B] text-white/70 pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter & Manifesto Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="cursor-pointer" onClick={scrollToTop}>
              <span className="font-brand text-2xl tracking-widest text-[#EAEAEA] font-bold block">
                TRAMAS <span className="text-[#C5A059]">&</span> COURO
              </span>
              <span className="text-[10px] tracking-[0.25em] uppercase text-white/50 font-medium">
                Ateliê de Bolsas Artesanais
              </span>
            </div>

            <p className="text-xs text-white/60 leading-relaxed max-w-sm">
              Criamos bolsas de alta costura que unem o afeto do crochê estruturado à robustez do couro genuíno. Cada ponto carrega história, dignidade e respeito pelo design autoral brasileiro.
            </p>

            <div className="flex items-center gap-3 pt-2 text-xs text-white/80">
              <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                100% Manual no Brasil
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-luxury text-base font-bold text-[#EAEAEA] uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs text-white/60">
              <li>
                <a href="#catalogo" className="hover:text-[#C5A059] transition-colors">Coleção Completa</a>
              </li>
              <li>
                <a href="#personalizador" className="hover:text-[#C5A059] transition-colors">Simulador de Bolsas Sob Medida</a>
              </li>
              <li>
                <a href="#processo" className="hover:text-[#C5A059] transition-colors">O Processo Artesanal</a>
              </li>
              <li>
                <a href="#materiais" className="hover:text-[#C5A059] transition-colors">Guia de Fios e Couros</a>
              </li>
              <li>
                <a href="#cuidados" className="hover:text-[#C5A059] transition-colors">Guia de Limpeza e Conservação</a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#C5A059] transition-colors">Avaliações das Clientes</a>
              </li>
            </ul>
          </div>

          {/* Newsletter / VIP Club */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif-luxury text-base font-bold text-[#EAEAEA] uppercase tracking-wider">
              Clube Exclusivo do Ateliê
            </h4>
            <p className="text-xs text-white/60 leading-relaxed">
              Receba em primeira mão lançamentos de coleções cápsula e cupons secretos para encomendas personalizadas.
            </p>

            {subscribed ? (
              <div className="bg-[#1A1A1A] border border-[#C5A059]/40 text-[#C5A059] p-3 rounded-xl text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-[#C5A059]" />
                <span>Obrigada! Você receberá nossas novidades em breve.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Seu melhor e-mail..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-3.5 py-2 text-xs bg-[#151515] border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-hidden focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
                />
                <button
                  type="submit"
                  className="bg-[#C5A059] hover:bg-[#D4B475] text-black px-4 py-2 rounded-xl text-xs font-bold transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Assinar</span>
                </button>
              </form>
            )}

            {/* Direct Contact info */}
            <div className="pt-3 space-y-1.5 text-xs text-white/60">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>WhatsApp: (11) 99999-9999</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>contato@tramasecouro.com.br</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Ateliê em São Paulo • Envio Nacional</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© 2026 Tramas & Couro Ateliê. Todos os direitos reservados. Feito com amor e arte manual.</p>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[11px] text-white/60">
              Desenvolvido com <Heart className="w-3 h-3 text-[#C5A059] fill-current" /> no Brasil
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-white transition-colors cursor-pointer border border-white/10"
              title="Voltar ao topo"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
