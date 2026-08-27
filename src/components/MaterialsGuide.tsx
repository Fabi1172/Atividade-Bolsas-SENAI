import React, { useState } from 'react';
import { YARN_MATERIALS, LEATHER_MATERIALS } from '../data/materials';
import { Sparkles, Shield, Check, Info, Droplets, Sun, Feather } from 'lucide-react';

export const MaterialsGuide: React.FC = () => {
  const [tab, setTab] = useState<'yarns' | 'leathers'>('yarns');

  return (
    <section id="materiais" className="py-16 sm:py-20 bg-[#0F0F0F] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#C5A059]/10 border border-[#C5A059]/20 px-3.5 py-1 rounded-full text-xs font-bold text-[#C5A059] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Transparência & Origem dos Materiais</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EAEAEA]">
            Guia de Fios Nobres & Couro Legítimo
          </h2>
          <p className="text-xs sm:text-sm text-white/60 mt-2 font-light max-w-xl mx-auto leading-relaxed">
            Conheça as propriedades técnicas e sensoriais de cada matéria-prima selecionada para a confecção das nossas bolsas.
          </p>

          {/* Tab Switcher */}
          <div className="inline-flex p-1.5 bg-[#151515] rounded-full mt-6 border border-white/10">
            <button
              onClick={() => setTab('yarns')}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                tab === 'yarns'
                  ? 'bg-[#C5A059] text-black shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Fios e Cordões de Crochê
            </button>
            <button
              onClick={() => setTab('leathers')}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                tab === 'leathers'
                  ? 'bg-[#C5A059] text-black shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Couros Bovinos Legítimos
            </button>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {(tab === 'yarns' ? YARN_MATERIALS : LEATHER_MATERIALS).map((item) => (
            <div
              key={item.id}
              className="bg-[#151515] rounded-2xl p-6 sm:p-7 border border-white/10 shadow-md hover:border-white/20 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="inline-block bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md mb-3">
                  {item.badge}
                </span>

                <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#EAEAEA] mb-1">
                  {item.title}
                </h3>

                <p className="text-xs font-semibold text-white/50 mb-3">{item.subtitle}</p>

                <p className="text-xs text-white/60 leading-relaxed mb-4">{item.description}</p>

                {/* Advantages */}
                <div className="space-y-1.5 pt-3 border-t border-white/10">
                  <span className="text-[11px] font-bold text-[#EAEAEA] block mb-1">Diferenciais em Uso:</span>
                  {item.advantages.map((adv, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-white/70">
                      <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                      <span className="text-[11px]">{adv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Care Tip */}
              <div className="mt-6 pt-3 bg-[#1A1A1A] p-3 rounded-xl border border-white/10 text-[11px] text-white/70">
                <strong className="text-[#C5A059] block mb-0.5">Dica de Conservação:</strong>
                {item.careTip}
              </div>
            </div>
          ))}
        </div>

        {/* Metals Spotlight Box */}
        <div className="mt-12 bg-[#151515] rounded-2xl p-6 sm:p-8 border border-white/10 shadow-md flex flex-col sm:flex-row items-center gap-6">
          <div className="w-14 h-14 rounded-full bg-[#1E1E1E] border-2 border-[#C5A059] flex items-center justify-center text-[#C5A059] shrink-0">
            <Shield className="w-7 h-7" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h4 className="font-serif-luxury text-xl font-bold text-[#EAEAEA]">
              Ferragens com Banho Ouro & Verniz Cataforético
            </h4>
            <p className="text-xs text-white/60 mt-1 leading-relaxed">
              Todas as nossas argolas, mosquetões, fechos e rebites passam por processo de imersão eletrolítica com camada final de verniz protetor italiano. Isso garante que os metais não descasquem nem fiquem esverdeados, mesmo em cidades de praia com alto teor de umidade e maresia.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
