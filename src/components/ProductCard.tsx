import React from 'react';
import { Heart, Eye, ShoppingBag, Sparkles, Check, Clock } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}) => {
  return (
    <div
      id={`product-card-${product.id}`}
      className="group bg-[#151515] rounded-xl overflow-hidden border border-white/10 hover:border-[#C5A059]/50 transition-all duration-300 hover:shadow-2xl flex flex-col justify-between"
    >
      {/* Image Container */}
      <div className="relative aspect-4/3 overflow-hidden bg-[#111111] cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestSeller && (
            <span className="bg-[#C5A059] text-black text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Mais Vendida
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#222222] text-[#EAEAEA] border border-white/10 text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
              Lançamento
            </span>
          )}
          {!product.inStock && (
            <span className="bg-[#1F1F1F] text-white/70 border border-white/10 text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#C5A059]" />
              Sob Encomenda
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          id={`btn-wishlist-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-200 shadow-sm ${
            isWishlisted
              ? 'bg-[#C5A059] text-black'
              : 'bg-[#151515]/80 text-white/70 hover:bg-[#151515] hover:text-[#C5A059]'
          }`}
          aria-label={isWishlisted ? 'Remover dos favoritos' : 'Favoritar produto'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Floating Action Overlay */}
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-4">
          <button
            id={`btn-quickview-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-full bg-[#0F0F0F]/90 hover:bg-[#C5A059] text-white hover:text-black py-2 rounded-lg text-xs font-semibold backdrop-blur-xs flex items-center justify-center gap-1.5 transition-all shadow-md border border-white/10 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Ver Detalhes & Medidas</span>
          </button>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Swatches & Material info */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5" title={`Crochê: ${product.crochetColorName} | Couro: ${product.leatherColorName}`}>
              <div
                className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-inner"
                style={{ backgroundColor: product.crochetColorHex }}
              />
              <span className="text-[11px] text-white/40 font-medium">+</span>
              <div
                className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-inner"
                style={{ backgroundColor: product.leatherColorHex }}
              />
              <span className="text-[11px] text-white/60 ml-1 truncate max-w-[120px]">
                {product.leatherColorName}
              </span>
            </div>

            <span className="text-[10px] font-medium text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/20 px-2 py-0.5 rounded-sm uppercase tracking-wider">
              {product.yarnType.split(' ')[0]} {product.yarnType.split(' ')[1]}
            </span>
          </div>

          {/* Title & Subtitle */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-serif-luxury text-xl font-bold text-[#EAEAEA] hover:text-[#C5A059] transition-colors cursor-pointer leading-tight mb-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-white/50 line-clamp-2 leading-relaxed mb-3">
            {product.subtitle}
          </p>

          {/* Dimensions specs */}
          <div className="text-[11px] text-white/40 flex items-center gap-3 py-1.5 border-y border-white/10 mb-3">
            <span>Dimensões: <strong className="text-white/80">{product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth} cm</strong></span>
            <span>•</span>
            <span>Peso: <strong className="text-white/80">{product.weight}</strong></span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="pt-2 flex items-center justify-between gap-2">
          <div>
            <div className="text-base sm:text-lg font-bold text-[#EAEAEA]">
              R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <div className="text-[10px] text-white/40 font-medium">
              {product.installments}
            </div>
          </div>

          <button
            id={`btn-add-cart-${product.id}`}
            onClick={() => onAddToCart(product)}
            className="bg-[#C5A059] hover:bg-[#D4B475] text-black p-2.5 sm:px-3.5 sm:py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 shadow-xs cursor-pointer"
            title="Adicionar à Sacola"
          >
            <ShoppingBag className="w-4 h-4 text-black" />
            <span className="hidden sm:inline">Adicionar</span>
          </button>
        </div>
      </div>
    </div>
  );
};
