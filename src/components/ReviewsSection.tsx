import React from 'react';
import { REVIEWS } from '../data/reviews';
import { Star, CheckCircle, Quote, Sparkles } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="depoimentos" className="py-16 sm:py-24 bg-[#0F0F0F] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-[#C5A059]/10 border border-[#C5A059]/20 text-[#C5A059] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Depoimentos Reais</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EAEAEA]">
            A Experiência de Quem Usa Tramas & Couro
          </h2>
          <p className="text-xs sm:text-sm text-white/60 mt-2 font-light max-w-xl mx-auto leading-relaxed">
            Mais de 450 bolsas entregues com avaliação média 4.9/5 estrelas por clientes em todo o Brasil.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#151515] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-md hover:border-white/20 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Rating & Bag model */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1 text-[#C5A059]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#C5A059] bg-[#1E1E1E] border border-white/10 px-2.5 py-0.5 rounded-full">
                    {rev.bagModel}
                  </span>
                </div>

                {/* Comment quote */}
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed italic mb-6">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#EAEAEA] flex items-center gap-1.5">
                    {rev.author}
                    {rev.verifiedPurchase && (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" title="Compra Verificada" />
                    )}
                  </h4>
                  <span className="text-[11px] text-white/50">{rev.city}</span>
                </div>
                <span className="text-[10px] text-white/40">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
