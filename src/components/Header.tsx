import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, Sparkles, Phone, ShieldCheck, Truck } from 'lucide-react';
import { CartItem, Product } from '../types';

interface HeaderProps {
  cart: CartItem[];
  wishlist: string[];
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onSearchChange: (query: string) => void;
  searchQuery: string;
}

export const Header: React.FC<HeaderProps> = ({
  cart,
  wishlist,
  onOpenCart,
  onOpenWishlist,
  onSearchChange,
  searchQuery,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0F0F0F]/95 backdrop-blur-md border-b border-white/5 transition-all shadow-lg">
      {/* Top Banner */}
      <div className="bg-[#0B0B0B] text-white/80 text-xs py-2 px-4 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center justify-center gap-4 mx-auto sm:mx-0">
            <span className="flex items-center gap-1.5 font-medium text-white/90">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              Peças 100% Manuais em Fio Náutico & Couro Legítimo
            </span>
            <span className="hidden md:inline text-white/20">|</span>
            <span className="hidden md:flex items-center gap-1.5 text-white/60">
              <Truck className="w-3.5 h-3.5 text-[#C5A059]" />
              Frete Grátis acima de R$ 450
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-white/60 text-[11px]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              Garantia de Qualidade Artesanal
            </span>
            <a
              href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20tirar%20uma%20dúvida%20sobre%20as%20bolsas%20de%20crochê%20e%20couro."
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1 text-[#C5A059] font-semibold"
            >
              <Phone className="w-3 h-3" />
              Atendimento WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              id="btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white/70 hover:text-[#C5A059] transition-colors"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Brand Logo */}
          <div className="flex flex-col items-center sm:items-start cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="font-brand text-2xl sm:text-3xl tracking-widest text-[#EAEAEA] font-bold">
              TRAMAS <span className="text-[#C5A059]">&</span> COURO
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-medium -mt-1 opacity-80">
              Ateliê de Bolsas Artesanais
            </span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-xs uppercase tracking-widest font-medium">
            <button
              onClick={() => scrollToSection('catalogo')}
              className="text-white/70 hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              Coleção
            </button>
            <button
              onClick={() => scrollToSection('personalizador')}
              className="text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/30 hover:bg-[#C5A059]/20 px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Bespoke Sob Medida
            </button>
            <button
              onClick={() => scrollToSection('processo')}
              className="text-white/70 hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              O Ateliê
            </button>
            <button
              onClick={() => scrollToSection('materiais')}
              className="text-white/70 hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              Materiais
            </button>
            <button
              onClick={() => scrollToSection('cuidados')}
              className="text-white/70 hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              Cuidados
            </button>
            <button
              onClick={() => scrollToSection('depoimentos')}
              className="text-white/70 hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              Depoimentos
            </button>
          </nav>

          {/* Actions (Search, Wishlist, Cart) */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Input desktop */}
            <div className="relative hidden md:block">
              <input
                id="search-input-desktop"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar modelo, couro, cor..."
                className="w-44 lg:w-56 pl-8 pr-4 py-1.5 text-xs bg-[#161616] border border-white/10 rounded-full focus:outline-hidden focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-[#EAEAEA] transition-all placeholder:text-white/40"
              />
              <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-2.5 pointer-events-none" />
            </div>

            {/* Mobile Search Toggle */}
            <button
              id="btn-search-mobile-toggle"
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden p-2 text-white/70 hover:text-[#C5A059]"
              aria-label="Buscar"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Button */}
            <button
              id="btn-wishlist-header"
              onClick={onOpenWishlist}
              className="p-2 text-white/70 hover:text-[#C5A059] border border-white/10 rounded-full hover:border-[#C5A059] transition-all relative"
              aria-label="Favoritos"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C5A059] text-black text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              id="btn-cart-header"
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-[#C5A059] text-black hover:bg-[#D4B475] px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md group cursor-pointer"
              aria-label="Sacola de Compras"
            >
              <ShoppingBag className="w-4 h-4 text-black transition-colors" />
              <span className="hidden sm:inline">Sacola</span>
              <span className="bg-black/20 text-black px-1.5 py-0.5 rounded-full text-[10px] font-extrabold">
                {totalCartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Expandable */}
        {searchOpen && (
          <div className="py-2.5 md:hidden border-t border-white/5">
            <div className="relative">
              <input
                id="search-input-mobile"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar bolsas, fios, couros..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-[#161616] border border-white/10 rounded-lg focus:outline-hidden focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-[#EAEAEA]"
                autoFocus
              />
              <Search className="w-4 h-4 text-white/40 absolute left-3 top-3 pointer-events-none" />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#111111] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 animate-fade-in">
          <button
            onClick={() => scrollToSection('catalogo')}
            className="block w-full text-left py-2 text-sm font-medium text-[#EAEAEA] border-b border-white/5"
          >
            Coleção Completa
          </button>
          <button
            onClick={() => scrollToSection('personalizador')}
            className="block w-full text-left py-2 text-sm font-semibold text-[#C5A059] border-b border-white/5 flex items-center justify-between"
          >
            <span>Simulador Sob Medida</span>
            <span className="text-xs bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] px-2 py-0.5 rounded-full">Exclusivo</span>
          </button>
          <button
            onClick={() => scrollToSection('processo')}
            className="block w-full text-left py-2 text-sm font-medium text-[#EAEAEA] border-b border-white/5"
          >
            O Ateliê & Processo
          </button>
          <button
            onClick={() => scrollToSection('materiais')}
            className="block w-full text-left py-2 text-sm font-medium text-[#EAEAEA] border-b border-white/5"
          >
            Guia de Fios e Couros
          </button>
          <button
            onClick={() => scrollToSection('cuidados')}
            className="block w-full text-left py-2 text-sm font-medium text-[#EAEAEA] border-b border-white/5"
          >
            Cuidados & Conservação
          </button>
          <button
            onClick={() => scrollToSection('depoimentos')}
            className="block w-full text-left py-2 text-sm font-medium text-[#EAEAEA]"
          >
            Depoimentos
          </button>
          <div className="pt-3">
            <a
              href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20fazer%20uma%20encomenda%20personalizada."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#C5A059] text-black py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider"
            >
              <Phone className="w-4 h-4" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
