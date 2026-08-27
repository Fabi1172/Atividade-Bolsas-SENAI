import React, { useState } from 'react';
import { X, Heart, ShoppingBag, Truck, ShieldCheck, Sparkles, CheckCircle2, ChevronRight, Phone, Ruler, Layers, Sparkle } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onOpenCustomizerWithProduct?: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isOpen,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onOpenCustomizerWithProduct,
}) => {
  if (!isOpen || !product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cep, setCep] = useState('');
  const [freteResult, setFreteResult] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'capacity' | 'care'>('details');

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  const handleCalculateFrete = (e: React.FormEvent) => {
    e.preventDefault();
    if (cep.replace(/\D/g, '').length === 8) {
      if (product.price >= 450) {
        setFreteResult('Frete Grátis via Sedex Expresso (3 a 5 dias úteis)');
      } else {
        setFreteResult('Sedex R$ 24,90 (3 a 5 dias úteis) | PAC R$ 16,50 (6 a 9 dias)');
      }
    } else {
      setFreteResult('Por favor, digite um CEP válido com 8 dígitos.');
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse na ${product.name} (R$ ${product.price.toFixed(2)}). Gostaria de tirar dúvidas sobre o modelo e pronta entrega.`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-fade-in">
      <div
        id="product-modal-container"
        className="relative bg-[#121212] rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-white/10 flex flex-col lg:flex-row max-h-[92vh]"
      >
        {/* Close Button */}
        <button
          id="btn-close-product-modal"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 p-2 bg-[#1E1E1E] hover:bg-[#2A2A2A] text-white/70 hover:text-white rounded-full shadow-md transition-colors cursor-pointer border border-white/10"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Gallery */}
        <div className="lg:w-1/2 bg-[#161616] p-4 sm:p-6 flex flex-col justify-between overflow-y-auto border-b lg:border-b-0 lg:border-r border-white/10">
          {/* Main Image */}
          <div className="relative rounded-xl overflow-hidden aspect-4/3 sm:aspect-square bg-[#111111] border border-white/10 mb-4">
            <img
              src={gallery[activeImageIndex] || product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => onToggleWishlist(product.id)}
              className={`absolute top-3 right-3 p-2.5 rounded-full shadow-md backdrop-blur-md transition-all cursor-pointer ${
                isWishlisted ? 'bg-[#C5A059] text-black' : 'bg-[#1E1E1E]/80 text-white/80 hover:bg-[#1E1E1E]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          {gallery.length > 1 && (
            <div className="flex gap-2 justify-center">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'border-[#C5A059] scale-105 shadow-xs' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} foto ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}

          {/* Trust box */}
          <div className="mt-4 bg-[#1E1E1E] p-3 rounded-lg border border-white/10 text-[11px] text-white/70 flex items-center justify-around gap-2">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              Embalagem Presente
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              1 Ano de Garantia
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-[#C5A059]" />
              Envio Seguro
            </span>
          </div>
        </div>

        {/* Right Column: Product Information & Purchase Flow */}
        <div className="lg:w-1/2 p-5 sm:p-7 overflow-y-auto flex flex-col justify-between bg-[#121212]">
          <div className="space-y-4">
            
            {/* Header info */}
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] uppercase tracking-wider font-bold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/30 px-2.5 py-0.5 rounded-full">
                  {product.category.toUpperCase()} • FEITO À MÃO
                </span>
                {product.inStock ? (
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Pronta Entrega
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-amber-400 bg-amber-950/40 border border-amber-800/40 px-2 py-0.5 rounded-full">
                    Confecção: {product.craftingTimeDays} dias úteis
                  </span>
                )}
              </div>

              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#EAEAEA] leading-tight">
                {product.name}
              </h2>
              <p className="text-xs text-white/50 mt-0.5">{product.subtitle}</p>
            </div>

            {/* Price section */}
            <div className="bg-[#1A1A1A] p-3.5 rounded-xl border border-white/10">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#EAEAEA]">
                  R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-xs text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded-md">
                  5% OFF no PIX (R$ {(product.price * 0.95).toFixed(2)})
                </span>
              </div>
              <p className="text-xs text-white/50 mt-1 font-medium">{product.installments}</p>
            </div>

            {/* Navigation tabs */}
            <div className="flex border-b border-white/10 text-xs gap-4 font-medium">
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-2 transition-colors border-b-2 cursor-pointer ${
                  activeTab === 'details' ? 'border-[#C5A059] text-[#C5A059] font-bold' : 'border-transparent text-white/60 hover:text-white'
                }`}
              >
                Conceito & Detalhes
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2 transition-colors border-b-2 cursor-pointer ${
                  activeTab === 'specs' ? 'border-[#C5A059] text-[#C5A059] font-bold' : 'border-transparent text-white/60 hover:text-white'
                }`}
              >
                Medidas & Materiais
              </button>
              <button
                onClick={() => setActiveTab('capacity')}
                className={`pb-2 transition-colors border-b-2 cursor-pointer ${
                  activeTab === 'capacity' ? 'border-[#C5A059] text-[#C5A059] font-bold' : 'border-transparent text-white/60 hover:text-white'
                }`}
              >
                O Que Cabe Dentro
              </button>
              <button
                onClick={() => setActiveTab('care')}
                className={`pb-2 transition-colors border-b-2 cursor-pointer ${
                  activeTab === 'care' ? 'border-[#C5A059] text-[#C5A059] font-bold' : 'border-transparent text-white/60 hover:text-white'
                }`}
              >
                Como Limpar
              </button>
            </div>

            {/* Tab contents */}
            <div className="text-xs text-white/70 min-h-[110px]">
              {activeTab === 'details' && (
                <div className="space-y-2">
                  <p className="leading-relaxed text-white/80">{product.description}</p>
                  <ul className="space-y-1.5 pt-1">
                    {product.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[11px] text-white/70">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'specs' && (
                <div className="grid grid-cols-2 gap-2.5 text-[11px]">
                  <div className="bg-[#1A1A1A] p-2.5 rounded-md border border-white/10">
                    <span className="text-white/50 block font-medium">Dimensões (L × A × P):</span>
                    <span className="font-bold text-[#EAEAEA]">{product.dimensions.width}cm × {product.dimensions.height}cm × {product.dimensions.depth}cm</span>
                  </div>
                  <div className="bg-[#1A1A1A] p-2.5 rounded-md border border-white/10">
                    <span className="text-white/50 block font-medium">Peso Estimado:</span>
                    <span className="font-bold text-[#EAEAEA]">{product.weight}</span>
                  </div>
                  <div className="bg-[#1A1A1A] p-2.5 rounded-md border border-white/10">
                    <span className="text-white/50 block font-medium">Fio da Trama:</span>
                    <span className="font-bold text-[#EAEAEA]">{product.yarnType} ({product.crochetColorName})</span>
                  </div>
                  <div className="bg-[#1A1A1A] p-2.5 rounded-md border border-white/10">
                    <span className="text-white/50 block font-medium">Couro de Acabamento:</span>
                    <span className="font-bold text-[#EAEAEA]">{product.leatherType} ({product.leatherColorName})</span>
                  </div>
                  <div className="col-span-2 bg-[#1A1A1A] p-2.5 rounded-md border border-white/10">
                    <span className="text-white/50 block font-medium">Alça e Forro:</span>
                    <span className="font-bold text-[#EAEAEA]">{product.strapType} | {product.lining}</span>
                  </div>
                </div>
              )}

              {activeTab === 'capacity' && (
                <div className="space-y-2 bg-[#1A1A1A] p-3 rounded-lg border border-white/10">
                  <span className="font-bold text-[#EAEAEA] block">Capacidade sugerida para este modelo:</span>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-white/70">
                    <span className="flex items-center gap-1.5">✓ Celular (todos os tamanhos)</span>
                    <span className="flex items-center gap-1.5">✓ Carteira média ou porta-cartões</span>
                    <span className="flex items-center gap-1.5">✓ Chaves com chaveiro volumoso</span>
                    <span className="flex items-center gap-1.5">✓ Óculos de sol com estojo</span>
                    <span className="flex items-center gap-1.5">✓ Batom e pó compacto</span>
                    <span className="flex items-center gap-1.5">✓ Carregador portátil / AirPods</span>
                  </div>
                </div>
              )}

              {activeTab === 'care' && (
                <div className="space-y-1.5 bg-[#1A1A1A] p-3 rounded-lg text-[11px] text-white/70 border border-white/10">
                  <p>• <strong className="text-[#EAEAEA]">Crochê:</strong> Limpe com esponja levemente umedecida em água fria e sabão neutro.</p>
                  <p>• <strong className="text-[#EAEAEA]">Couro:</strong> Não molhe. Hidrate com uma gota de hidratante neutro a cada 6 meses.</p>
                  <p>• <strong className="text-[#EAEAEA]">Guardar:</strong> Utilize o saquinho em algodão cru que acompanha a peça, em local arejado e na sombra.</p>
                </div>
              )}
            </div>

            {/* CEP Calculator */}
            <form onSubmit={handleCalculateFrete} className="pt-2 border-t border-white/10">
              <label htmlFor="cep-modal-input" className="block text-[11px] font-semibold text-white/70 mb-1">
                Calcular Prazo e Frete de Entrega:
              </label>
              <div className="flex gap-2">
                <input
                  id="cep-modal-input"
                  type="text"
                  placeholder="00000-000"
                  maxLength={9}
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  className="w-32 px-3 py-1.5 text-xs bg-[#1A1A1A] border border-white/10 text-[#EAEAEA] rounded-lg focus:outline-hidden focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#222222] hover:bg-[#2C2C2C] text-[#EAEAEA] border border-white/10 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                >
                  Calcular
                </button>
              </div>
              {freteResult && (
                <p className="text-[11px] font-medium text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 p-1.5 rounded-md mt-2">
                  {freteResult}
                </p>
              )}
            </form>

          </div>

          {/* Action Footer */}
          <div className="pt-5 border-t border-white/10 space-y-2.5">
            <div className="flex items-center gap-3">
              {/* Quantity selector */}
              <div className="flex items-center border border-white/10 rounded-lg bg-[#1A1A1A]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-2.5 py-2 text-sm font-bold text-white/70 hover:bg-[#252525] rounded-l-lg cursor-pointer"
                >
                  -
                </button>
                <span className="px-3 text-xs font-bold text-[#EAEAEA]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-2.5 py-2 text-sm font-bold text-white/70 hover:bg-[#252525] rounded-r-lg cursor-pointer"
                >
                  +
                </button>
              </div>

              {/* Add to bag button */}
              <button
                id="btn-modal-add-cart"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="flex-1 bg-[#C5A059] hover:bg-[#D4B475] text-black py-3 px-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-black" />
                <span>Adicionar à Sacola • R$ {(product.price * quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/5511999999999?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#25D366] hover:bg-[#1EBE5D] text-white py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Comprar pelo WhatsApp</span>
              </a>

              {onOpenCustomizerWithProduct && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenCustomizerWithProduct(product);
                  }}
                  className="text-xs font-semibold text-[#C5A059] hover:text-[#D4B475] underline underline-offset-4 px-2 py-1 cursor-pointer"
                >
                  Personalizar Cores
                </button>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
