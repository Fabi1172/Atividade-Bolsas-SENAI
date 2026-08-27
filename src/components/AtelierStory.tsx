import React, { useState } from 'react';
import { CRAFTING_STEPS } from '../data/materials';
import processImg from '../assets/images/atelier_crafting_process_1787853712363.jpg';
import { Sparkles, Heart, Clock, Award, CheckCircle } from 'lucide-react';

export const AtelierStory: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="processo" className="py-16 sm:py-24 bg-[#0F0F0F] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#C5A059]/10 border border-[#C5A059]/20 text-[#C5A059] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Saber Manual & Tradição
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EAEAEA] leading-tight">
              Onde o tempo desacelera e ganha a forma de uma obra de arte.
            </h2>

            <p className="text-sm sm:text-base text-white/60 font-light leading-relaxed">
              No ateliê <strong className="text-[#EAEAEA]">Tramas & Couro</strong>, acreditamos no luxo do tempo e no valor intrínseco do que é feito à mão. Cada bolsa não é apenas um acessório utilitário: é o resultado de dias de concentração milimétrica, onde agulhas de crochê e ferramentas de marcenaria em couro se encontram em perfeita harmonia.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#151515] rounded-xl border border-white/10 shadow-md">
                <span className="font-serif-luxury text-2xl font-bold text-[#C5A059] block">+30 Horas</span>
                <span className="text-xs text-white/50">De tecimento e costura manual por peça</span>
              </div>
              <div className="p-4 bg-[#151515] rounded-xl border border-white/10 shadow-md">
                <span className="font-serif-luxury text-2xl font-bold text-[#EAEAEA] block">100% Autoral</span>
                <span className="text-xs text-white/50">Modelagens exclusivas criadas no Brasil</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src={processImg}
                alt="Mãos de artesã costurando couro e crochê no ateliê"
                className="w-full h-auto object-cover aspect-4/3 sm:aspect-5/4"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059]">Acabamento Manual</span>
                <p className="text-xs sm:text-sm font-medium mt-0.5 text-white/90">Pesponto selado com linha encerada e reforço estrutural de fundo duplo</p>
              </div>
            </div>
          </div>

        </div>

        {/* 4-Step Interactive Process Cards */}
        <div className="pt-8 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider block mb-1">Passo a Passo</span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#EAEAEA]">
              O Processo de Confecção no Ateliê
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CRAFTING_STEPS.map((step, idx) => (
              <div
                key={step.step}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  activeStep === idx
                    ? 'bg-[#1A1A1A] border-[#C5A059] shadow-xl ring-1 ring-[#C5A059] scale-102'
                    : 'bg-[#151515] border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <span className="font-brand text-2xl font-bold text-[#C5A059] block mb-2">{step.step}</span>
                  <h4 className="font-serif-luxury text-lg font-bold text-[#EAEAEA] mb-2">{step.title}</h4>
                  <p className="text-xs text-white/50 leading-relaxed">{step.description}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-[#C5A059] font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Controle Rigoroso de Qualidade</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Crochet + Leather comparison */}
        <div className="mt-16 bg-[#141414] text-white p-8 sm:p-12 rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto space-y-6 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">A Harmonia dos Contrastes</span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl font-bold text-[#EAEAEA]">
              Por que a combinação de Crochê e Couro é imbatível?
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-left">
              <div className="space-y-2 bg-[#1C1C1C] p-4 rounded-xl border border-white/10">
                <h4 className="text-sm font-bold text-[#C5A059]">1. Rigidez & Fluidez</h4>
                <p className="text-xs text-white/60 leading-relaxed">
                  O couro dá sustentação nas alças e na base que não deforma, enquanto a trama de crochê traz aconchego tátil e leveza ao carregar.
                </p>
              </div>

              <div className="space-y-2 bg-[#1C1C1C] p-4 rounded-xl border border-white/10">
                <h4 className="text-sm font-bold text-[#C5A059]">2. Durabilidade de Décadas</h4>
                <p className="text-xs text-white/60 leading-relaxed">
                  O fio náutico não desgasta nem desfia com facilidade, e o couro nobre ganha uma pátina natural magnífica conforme os anos passam.
                </p>
              </div>

              <div className="space-y-2 bg-[#1C1C1C] p-4 rounded-xl border border-white/10">
                <h4 className="text-sm font-bold text-[#C5A059]">3. Singularidade Absoluta</h4>
                <p className="text-xs text-white/60 leading-relaxed">
                  Nenhuma máquina industrial consegue reproduzir a textura e o relevo de pontos feitos à mão por artesãs experientes.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
