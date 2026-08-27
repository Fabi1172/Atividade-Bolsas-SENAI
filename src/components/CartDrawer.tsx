import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Phone, Sparkles, ShieldCheck, Tag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = couponApplied ? subtotal * (discountPercent / 100) : 0;
  const total = Math.max(0, subtotal - discountAmount);
  const pixTotal = total * 0.95;

  const freeShippingThreshold = 450;
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'BEMVINDA10' || couponCode.trim().toUpperCase() === 'ARTESANAL10') {
      setCouponApplied(true);
      setDiscountPercent(10);
    } else {
      alert('Cupom inválido. Tente usar "BEMVINDA10" para 10% de desconto!');
    }
  };

  const whatsappOrderMessage = encodeURIComponent(
    `Olá Ateliê Tramas & Couro! Gostaria de finalizar meu pedido:\n\n` +
    cart.map((item, idx) => 
      `${idx + 1}. ${item.name} (Qtd: ${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2)}` +
      (item.isCustom && item.customDetails ? `\n   ↳ Crochê: ${item.customDetails.crochetColor} | Couro: ${item.customDetails.leatherColor} | Metais: ${item.customDetails.hardware}` + (item.customDetails.monogram ? ` | Monograma: ${item.customDetails.monogram}` : '') : '')
    ).join('\n') +
    `\n\nSubtotal: R$ ${subtotal.toFixed(2)}` +
    (couponApplied ? `\nDesconto Cupom (${discountPercent}%): -R$ ${discountAmount.toFixed(2)}` : '') +
    `\nTotal Final: R$ ${total.toFixed(2)} (ou R$ ${pixTotal.toFixed(2)} no PIX com 5% OFF)\n\n` +
    `Por favor, me informe a chave PIX e confirme o prazo de envio!`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md flex justify-end animate-fade-in">
      <div
        id="cart-drawer-container"
        className="w-full max-w-md bg-[#121212] text-[#EAEAEA] h-full shadow-2xl border-l border-white/10 flex flex-col justify-between overflow-hidden relative"
      >
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 bg-[#161616] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#C5A059]" />
            <h3 className="font-serif-luxury text-xl font-bold text-[#EAEAEA]">
              Sua Sacola de Compras
            </h3>
            <span className="text-xs bg-[#C5A059] text-black px-2 py-0.5 rounded-full font-bold">
              {cart.reduce((sum, i) => sum + i.quantity, 0)}
            </span>
          </div>

          <button
            id="btn-close-cart"
            onClick={onClose}
            className="p-2 text-white/60 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping banner */}
        <div className="bg-[#181818] px-5 py-2.5 border-b border-white/10">
          <div className="flex justify-between items-center text-[11px] font-semibold text-white/70 mb-1">
            <span>
              {remainingForFreeShipping > 0 ? (
                <>Faltam <strong className="text-[#C5A059]">R$ {remainingForFreeShipping.toFixed(2)}</strong> para <strong className="text-[#EAEAEA]">Frete Grátis</strong></>
              ) : (
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  🎉 Parabéns! Você ganhou Frete Grátis!
                </span>
              )}
            </span>
            <span className="text-[#C5A059] font-bold">{Math.round(freeShippingProgress)}%</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C5A059] transition-all duration-500 rounded-full"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-white/50 space-y-3">
              <ShoppingBag className="w-12 h-12 text-white/20 mx-auto" />
              <p className="font-serif-luxury text-xl font-bold text-[#EAEAEA]">Sua sacola está vazia</p>
              <p className="text-xs text-white/50 max-w-xs mx-auto">
                Explore nosso catálogo ou utilize o simulador para criar uma bolsa personalizada sob medida.
              </p>
              <button
                onClick={onClose}
                className="mt-2 bg-[#C5A059] text-black px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#D4B475] transition-colors cursor-pointer"
              >
                Ver Coleção
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 bg-[#161616] p-3 rounded-xl border border-white/10 items-start justify-between"
              >
                {/* Image */}
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#111111] shrink-0 border border-white/10">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h4 className="font-serif-luxury text-sm font-bold text-[#EAEAEA] truncate">
                      {item.name}
                    </h4>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-white/40 hover:text-red-400 p-1 transition-colors cursor-pointer"
                      title="Remover item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {item.isCustom && item.customDetails && (
                    <div className="text-[10px] text-white/60 space-y-0.5 mt-1 bg-[#1F1F1F] p-1.5 rounded-md border border-white/10">
                      <div>Crochê: <strong className="text-[#EAEAEA]">{item.customDetails.crochetColor}</strong></div>
                      <div>Couro: <strong className="text-[#EAEAEA]">{item.customDetails.leatherColor}</strong></div>
                      {item.customDetails.monogram && (
                        <div>Monograma: <strong className="text-[#C5A059]">{item.customDetails.monogram}</strong></div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-white/10">
                    <span className="text-xs font-bold text-[#EAEAEA]">
                      R$ {(item.price * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>

                    {/* Qty Counter */}
                    <div className="flex items-center border border-white/10 rounded-md bg-[#1F1F1F]">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-xs text-white/70 hover:bg-[#2A2A2A] cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-bold text-[#EAEAEA]">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-xs text-white/70 hover:bg-[#2A2A2A] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer with checkout actions */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-white/10 bg-[#161616] space-y-3">
            
            {/* Coupon input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Cupom (ex: BEMVINDA10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  disabled={couponApplied}
                  className="w-full pl-7 pr-3 py-1.5 text-xs bg-[#1A1A1A] border border-white/10 text-[#EAEAEA] rounded-lg focus:outline-hidden focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
                />
                <Tag className="w-3.5 h-3.5 text-white/40 absolute left-2.5 top-2.5" />
              </div>
              <button
                type="submit"
                disabled={couponApplied}
                className="px-3 py-1.5 bg-[#252525] hover:bg-[#303030] disabled:bg-emerald-900/60 disabled:text-emerald-400 text-[#EAEAEA] border border-white/10 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              >
                {couponApplied ? 'Aplicado!' : 'Aplicar'}
              </button>
            </form>

            {/* Price lines */}
            <div className="space-y-1 text-xs text-white/60 pt-1">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-semibold text-[#EAEAEA]">R$ {subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Desconto ({discountPercent}%):</span>
                  <span>- R$ {discountAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Frete:</span>
                <span className="font-bold text-emerald-400">
                  {subtotal >= freeShippingThreshold ? 'GRÁTIS' : 'Calculado no checkout'}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#EAEAEA] pt-2 border-t border-white/10">
                <span>Total:</span>
                <span>R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="text-[11px] text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-800/40 p-1.5 rounded-md text-center">
                À vista no PIX com 5% de desconto: <strong>R$ {pixTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2 pt-1">
              <a
                href={`https://wa.me/5511999999999?text=${whatsappOrderMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>Finalizar Pedido pelo WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  alert(`Obrigado pelo seu pedido! Em uma loja real, você seria redirecionado para o gateway de pagamento seguro (PIX/Cartão). Valor Total: R$ ${total.toFixed(2)}.`);
                  onClearCart();
                  onClose();
                }}
                className="w-full bg-[#C5A059] hover:bg-[#D4B475] text-black py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Pagar com Cartão em até 6x Sem Juros</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
