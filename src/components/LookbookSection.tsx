import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import toteImg from '../assets/images/bag_tote_cognac_1787853687902.jpg';
import crossbodyImg from '../assets/images/bag_crossbody_emerald_1787853701063.jpg';
import bucketImg from '../assets/images/bag_bucket_terracotta_1787853727364.jpg';
import clutchImg from '../assets/images/bag_clutch_gold_1787853741962.jpg';

interface LookbookSectionProps {
  onSelectCategory: (category: string) => void;
}

const LOOKS = [
  {
    title: 'Casual Chic Urbano',
    category: 'tote',
    bagName: 'Tote Maya em Fio Cru & Alça Cognac',
    combination: 'Camisa de linho branca, calça pantalona de alfaiataria em tom areia e mocassim de couro.',
    image: toteImg,
  },
  {
    title: 'Passeio & Sunset',
    category: 'crossbody',
    bagName: 'Tiracolo Luna em Verde Esmeralda',
    combination: 'Vestido midi fluido estampado ou saia envelope com rasteirinha dourada delicada.',
    image: crossbodyImg,
  },
  {
    title: 'Boho Elegante & Fim de Semana',
    category: 'bucket',
    bagName: 'Bolsa Saco Serena Terracota',
    combination: 'Jeans reto cintura alta, kimono leve de tricô e acessórios em madeira e latão.',
    image: bucketImg,
  },
  {
    title: 'Noite, Jantares & Festas',
    category: 'clutch',
    bagName: 'Clutch Aurora Champagne Metalizada',
    combination: 'Vestido slip dress acetinado preto, salto fino e brincos com acabamento em ouro polido.',
    image: clutchImg,
  },
];

export const LookbookSection: React.FC<LookbookSectionProps> = ({ onSelectCategory }) => {
  return (
    <section className="py-16 sm:py-20 bg-[#0F0F0F] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#C5A059]/10 border border-[#C5A059]/20 px-3.5 py-1 rounded-full text-xs font-bold text-[#C5A059] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Inspirações de Estilo</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EAEAEA]">
            Como Combinar Sua Bolsa em 4 Ocasiões
          </h2>
          <p className="text-xs sm:text-sm text-white/60 mt-2 font-light max-w-xl mx-auto leading-relaxed">
            A versatilidade do artesanato de luxo: do dia de reuniões executivas aos jantares mais especiais.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LOOKS.map((look, idx) => (
            <div
              key={idx}
              className="group bg-[#151515] rounded-2xl overflow-hidden border border-white/10 shadow-md hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-4/3 overflow-hidden bg-[#111111]">
                  <img
                    src={look.image}
                    alt={look.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-xs border border-white/10 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md">
                    Look #{idx + 1}
                  </div>
                </div>

                <div className="p-5">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#C5A059] block mb-1">
                    {look.title}
                  </span>
                  <h3 className="font-serif-luxury text-lg font-bold text-[#EAEAEA] leading-snug mb-2">
                    {look.bagName}
                  </h3>
                  <p className="text-xs text-white/60 leading-relaxed">
                    <strong className="text-[#EAEAEA]">Sugestão de Look:</strong> {look.combination}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-0">
                <button
                  onClick={() => {
                    const el = document.getElementById('catalogo');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full text-xs font-bold text-[#C5A059] hover:text-[#D4B475] py-2 border-t border-white/10 flex items-center justify-between group-hover:underline cursor-pointer"
                >
                  <span>Ver Modelos Parecidos</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
