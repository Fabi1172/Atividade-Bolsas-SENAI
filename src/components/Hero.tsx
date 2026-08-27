import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Award, HeartHandshake, Compass } from 'lucide-react';
import heroImg from '../assets/images/hero_bag_artisan_1787853675404.jpg';

interface HeroProps {
  onExploreCatalog: () => void;
  onOpenCustomizer: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCatalog, onOpenCustomizer }) => {
  return (
    <section className="relative overflow-hidden pt-6 pb-16 lg:py-20 bg-gradient-to-b from-[#0F0F0F] via-[#141414] to-[#0F0F0F]">
      {/* Decorative dark glow elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copywriting & Actions */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#C5A059]/10 border border-[#C5A059]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#C5A059]">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Coleção Alta Costura Artesanal • 2026</span>
            </div>

            <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl text-[#EAEAEA] font-medium leading-[1.12] tracking-tight">
              A elegância orgânica do <span className="italic font-normal text-[#C5A059]">crochê</span> com a nobreza do <span className="font-semibold underline decoration-[#C5A059]/50 decoration-2 underline-offset-8">couro legítimo</span>.
            </h1>

            <p className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              Bolsas esculpidas à mão ponto a ponto com fios náuticos estruturados de alta tenacidade e acabamentos em couro bovino premium. Peças eternas criadas para mulheres que apreciam a sofisticação da arte manual.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="btn-hero-catalog"
                onClick={onExploreCatalog}
                className="w-full sm:w-auto bg-[#C5A059] hover:bg-[#D4B475] text-black px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Explorar Coleção</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="btn-hero-customizer"
                onClick={onOpenCustomizer}
                className="w-full sm:w-auto bg-[#1A1A1A] hover:bg-[#222222] text-[#EAEAEA] border border-white/15 hover:border-[#C5A059] px-7 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xs flex items-center justify-center gap-2 text-[#C5A059] cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                <span>Personalizar Minha Bolsa</span>
              </button>
            </div>

            {/* Trust Badges Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 text-left">
              <div className="flex items-start gap-2.5">
                <HeartHandshake className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#EAEAEA]">100% Feito à Mão</h4>
                  <p className="text-[11px] text-white/50">Pontos precisos e exclusivos</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Award className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#EAEAEA]">Couro Legítimo</h4>
                  <p className="text-[11px] text-white/50">Curtumes nobres certificados</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 col-span-2 sm:col-span-1">
                <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#EAEAEA]">Verniz Cataforético</h4>
                  <p className="text-[11px] text-white/50">Metais que não oxidam</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero High Impact Imagery */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer frame glow */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#151515]">
                <img
                  src={heroImg}
                  alt="Bolsa artesanal em crochê com acabamentos em couro legítimo conhaque"
                  className="w-full h-auto object-cover aspect-4/3 sm:aspect-5/4 lg:aspect-4/3 hover:scale-103 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Floating Tag Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#111111]/90 backdrop-blur-md p-3.5 rounded-xl text-white flex items-center justify-between border border-white/10 shadow-lg">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#C5A059] font-semibold block">Destaque do Ateliê</span>
                    <h3 className="font-serif-luxury text-base font-semibold text-[#EAEAEA]">Edição Heritage Couro & Fio Náutico</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-light text-white/50">A partir de</span>
                    <span className="block text-sm font-bold text-[#C5A059]">R$ 490</span>
                  </div>
                </div>
              </div>

              {/* Decorative Pill Floating Top Right */}
              <div className="absolute -top-3 -right-3 bg-[#1A1A1A]/95 backdrop-blur-xs border border-white/10 shadow-lg rounded-full py-1.5 px-3.5 flex items-center gap-1.5 text-xs font-bold text-[#C5A059]">
                <Compass className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Design Autoral Brasileiro</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
