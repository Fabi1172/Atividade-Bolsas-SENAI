import React, { useState } from 'react';
import { FAQS } from '../data/reviews';
import { ChevronDown, Sparkles, HelpCircle, Phone } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#0F0F0F] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#C5A059]/10 border border-[#C5A059]/20 px-3.5 py-1 rounded-full text-xs font-bold text-[#C5A059] mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Tire Suas Dúvidas</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#EAEAEA]">
            Perguntas Frequentes sobre Nossas Bolsas
          </h2>
          <p className="text-xs sm:text-sm text-white/60 mt-2 font-light">
            Tudo o que você precisa saber sobre prazos, manutenção, materiais e encomendas.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#151515] rounded-2xl border border-white/10 overflow-hidden shadow-md transition-all"
              >
                <button
                  id={`faq-btn-${idx}`}
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-serif-luxury text-base sm:text-lg font-bold text-[#EAEAEA] hover:text-[#C5A059] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C5A059] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/10 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Need more help */}
        <div className="mt-10 bg-[#151515] p-6 rounded-2xl border border-white/10 text-center sm:flex sm:items-center sm:justify-between gap-4 shadow-md">
          <div className="text-left mb-4 sm:mb-0">
            <h4 className="font-serif-luxury text-lg font-bold text-[#EAEAEA]">Ainda tem alguma dúvida especial?</h4>
            <p className="text-xs text-white/60">Fale diretamente com nossa artesã fundadora pelo WhatsApp.</p>
          </div>
          <a
            href="https://wa.me/5511999999999?text=Olá!%20Tenho%20uma%20dúvida%20específica%20sobre%20as%20bolsas%20de%20crochê%20e%20couro."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-colors shadow-sm cursor-pointer"
          >
            <Phone className="w-4 h-4" />
            Conversar no WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
};
