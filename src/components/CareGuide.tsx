import React from 'react';
import { Droplets, Sparkles, SunDim, Package, AlertTriangle, ShieldCheck } from 'lucide-react';

export const CareGuide: React.FC = () => {
  return (
    <section id="cuidados" className="py-16 sm:py-20 bg-[#0F0F0F] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#C5A059]/10 border border-[#C5A059]/20 text-[#C5A059] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Guia de Durabilidade</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EAEAEA]">
            Como Cuidar da Sua Bolsa de Crochê e Couro
          </h2>
          <p className="text-xs sm:text-sm text-white/60 mt-2 font-light max-w-xl mx-auto leading-relaxed">
            Pequenos gestos de carinho preservam a beleza original da sua peça artesanal por gerações.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1 */}
          <div className="bg-[#151515] p-6 rounded-2xl border border-white/10 shadow-md flex flex-col justify-between hover:border-white/20 transition-all">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#1E1E1E] text-[#C5A059] border border-white/10 flex items-center justify-center mb-4">
                <Droplets className="w-5 h-5" />
              </div>
              <h3 className="font-serif-luxury text-lg font-bold text-[#EAEAEA] mb-2">1. Limpeza da Trama</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Utilize um pano de microfibra ou esponja macia levemente umedecida em água com sabão de coco ou detergente neutro. Remova suavemente manchas superficiais sem esfregar com força.
              </p>
            </div>
            <span className="text-[10px] text-[#C5A059] font-semibold mt-4 block">Nunca mergulhe na água</span>
          </div>

          {/* Card 2 */}
          <div className="bg-[#151515] p-6 rounded-2xl border border-white/10 shadow-md flex flex-col justify-between hover:border-white/20 transition-all">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#1E1E1E] text-[#C5A059] border border-white/10 flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif-luxury text-lg font-bold text-[#EAEAEA] mb-2">2. Hidratação do Couro</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                O couro legítimo respira e precisa de nutrição. A cada 4 a 6 meses, aplique com flanela seca uma gota de creme hidratante neutro ou cera de carnaúba nas alças e na base.
              </p>
            </div>
            <span className="text-[10px] text-[#C5A059] font-semibold mt-4 block">Mantém o brilho & elasticidade</span>
          </div>

          {/* Card 3 */}
          <div className="bg-[#151515] p-6 rounded-2xl border border-white/10 shadow-md flex flex-col justify-between hover:border-white/20 transition-all">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#1E1E1E] text-[#C5A059] border border-white/10 flex items-center justify-center mb-4">
                <SunDim className="w-5 h-5" />
              </div>
              <h3 className="font-serif-luxury text-lg font-bold text-[#EAEAEA] mb-2">3. Secagem à Sombra</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Caso pegue chuva leve, seque imediatamente as partes de couro com pano seco e deixe a bolsa secar naturalmente em local fresco e arejado. Nunca use secador nem exponha ao sol direto.
              </p>
            </div>
            <span className="text-[10px] text-[#C5A059] font-semibold mt-4 block">Protege a cor e textura</span>
          </div>

          {/* Card 4 */}
          <div className="bg-[#151515] p-6 rounded-2xl border border-white/10 shadow-md flex flex-col justify-between hover:border-white/20 transition-all">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#1E1E1E] text-[#C5A059] border border-white/10 flex items-center justify-center mb-4">
                <Package className="w-5 h-5" />
              </div>
              <h3 className="font-serif-luxury text-lg font-bold text-[#EAEAEA] mb-2">4. Armazenamento Correto</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Guarde sua bolsa sempre no saquinho de algodão cru que acompanha a peça. Coloque enchimento de papel de seda no interior para que o shape original se mantenha impecável.
              </p>
            </div>
            <span className="text-[10px] text-[#C5A059] font-semibold mt-4 block">Evita vincos indesejados</span>
          </div>

        </div>

        {/* Warning Banner */}
        <div className="mt-8 bg-[#1A1A1A] p-4 rounded-xl border border-white/10 flex items-center gap-3 text-xs text-white/80">
          <AlertTriangle className="w-5 h-5 text-[#C5A059] shrink-0" />
          <span>
            <strong className="text-[#C5A059]">Atenção:</strong> Nunca lave sua bolsa de crochê e couro em máquina de lavar roupas nem utilize produtos abrasivos, álcool em gel puro ou alvejantes à base de cloro.
          </span>
        </div>

      </div>
    </section>
  );
};
