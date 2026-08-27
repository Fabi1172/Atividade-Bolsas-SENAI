import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProductIds: string[];
  allProducts: Product[];
  onRemoveFromWishlist: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlistProductIds,
  allProducts,
  onRemoveFromWishlist,
  onAddToCart,
  onQuickView,
}) => {
  if (!isOpen) return null;

  const wishlistedProducts = allProducts.filter((p) => wishlistProductIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div
        id="wishlist-modal-container"
        className="bg-[#121212] text-[#EAEAEA] rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-2xl flex flex-col justify-between border border-white/10"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 bg-[#161616] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#C5A059] fill-current" />
            <h3 className="font-serif-luxury text-xl font-bold text-[#EAEAEA]">
              Seus Modelos Favoritos
            </h3>
            <span className="text-xs bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30 px-2 py-0.5 rounded-full font-bold">
              {wishlistedProducts.length}
            </span>
          </div>

          <button
            id="btn-close-wishlist"
            onClick={onClose}
            className="p-2 text-white/60 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {wishlistedProducts.length === 0 ? (
            <div className="text-center py-12 text-white/50 space-y-2">
              <Heart className="w-10 h-10 text-white/20 mx-auto" />
              <p className="font-serif-luxury text-lg font-bold text-[#EAEAEA]">Sua lista de desejos está vazia</p>
              <p className="text-xs text-white/50">
                Clique no ícone de coração nos produtos do catálogo para salvar suas bolsas favoritas.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {wishlistedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-[#161616] p-3 rounded-xl border border-white/10 flex gap-3 items-center justify-between"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-16 h-16 rounded-lg object-cover bg-[#111111] shrink-0 cursor-pointer border border-white/10"
                    onClick={() => {
                      onClose();
                      onQuickView(prod);
                    }}
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0">
                    <h4
                      className="font-serif-luxury text-sm font-bold text-[#EAEAEA] truncate cursor-pointer hover:text-[#C5A059]"
                      onClick={() => {
                        onClose();
                        onQuickView(prod);
                      }}
                    >
                      {prod.name}
                    </h4>
                    <span className="text-xs font-bold text-[#EAEAEA] block">
                      R$ {prod.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                    <button
                      onClick={() => {
                        onAddToCart(prod);
                        onRemoveFromWishlist(prod.id);
                      }}
                      className="text-[11px] font-semibold text-[#C5A059] hover:text-[#D4B475] flex items-center gap-1 mt-1 cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3" /> Mover para Sacola
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveFromWishlist(prod.id)}
                    className="p-1.5 text-white/40 hover:text-red-400 transition-colors cursor-pointer"
                    title="Remover"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-[#161616] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#C5A059] text-black text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-[#D4B475] transition-colors cursor-pointer"
          >
            Continuar Navegando
          </button>
        </div>
      </div>
    </div>
  );
};
