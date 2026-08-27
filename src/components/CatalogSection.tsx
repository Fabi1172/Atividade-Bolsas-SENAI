import React, { useState, useMemo } from 'react';
import { Product, BagCategory } from '../types';
import { ProductCard } from './ProductCard';
import { Sparkles, SlidersHorizontal, Search, RotateCcw } from 'lucide-react';

interface CatalogSectionProps {
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const CATEGORIES: { id: BagCategory; label: string }[] = [
  { id: 'all', label: 'Todas as Bolsas' },
  { id: 'tote', label: 'Totes & Ombro' },
  { id: 'crossbody', label: 'Tiracolo & Crossbody' },
  { id: 'bucket', label: 'Saco / Bucket' },
  { id: 'clutch', label: 'Clutches & Noite' },
];

const LEATHER_FILTERS = [
  { id: 'all', label: 'Todos os Couros' },
  { id: 'cognac', label: 'Caramelo Cognac', color: '#9E5B32' },
  { id: 'cafe', label: 'Marrom Café', color: '#4A2E1B' },
  { id: 'preto', label: 'Preto Nobre', color: '#1C1917' },
  { id: 'terracota', label: 'Terracota', color: '#B26B38' },
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  wishlist,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  searchQuery,
  onSearchChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<BagCategory>('all');
  const [selectedLeather, setSelectedLeather] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory !== 'all' && p.category !== selectedCategory) {
          return false;
        }
        // Leather filter
        if (selectedLeather !== 'all') {
          const leatherLower = p.leatherColorName.toLowerCase();
          if (selectedLeather === 'cognac' && !leatherLower.includes('cognac') && !leatherLower.includes('caramelo') && !leatherLower.includes('conhaque')) return false;
          if (selectedLeather === 'cafe' && !leatherLower.includes('café') && !leatherLower.includes('marrom') && !leatherLower.includes('brown')) return false;
          if (selectedLeather === 'preto' && !leatherLower.includes('preto') && !leatherLower.includes('ônix')) return false;
          if (selectedLeather === 'terracota' && !leatherLower.includes('terracota') && !leatherLower.includes('honey')) return false;
        }
        // Search filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchSub = p.subtitle.toLowerCase().includes(q);
          const matchYarn = p.yarnType.toLowerCase().includes(q);
          const matchCrochet = p.crochetColorName.toLowerCase().includes(q);
          const matchLeather = p.leatherColorName.toLowerCase().includes(q);
          return matchName || matchSub || matchYarn || matchCrochet || matchLeather;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        // featured default
        if (a.isBestSeller && !b.isBestSeller) return -1;
        if (!a.isBestSeller && b.isBestSeller) return 1;
        return 0;
      });
  }, [products, selectedCategory, selectedLeather, sortBy, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedLeather('all');
    onSearchChange('');
    setSortBy('featured');
  };

  return (
    <section id="catalogo" className="py-16 sm:py-20 bg-[#0F0F0F] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-white/10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C5A059] font-bold block mb-1">
              Coleção Ateliê 2026
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EAEAEA]">
              Bolsas de Crochê & Couro
            </h2>
            <p className="text-xs sm:text-sm text-white/60 mt-1.5 font-light">
              Trama firme em ponto baixo centrado e acabamentos em couro bovino genuíno.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="sort-catalog-select" className="text-xs text-white/60 font-medium hidden sm:inline">
              Ordenar:
            </label>
            <select
              id="sort-catalog-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs bg-[#161616] border border-white/10 rounded-lg px-3 py-2 text-[#EAEAEA] focus:outline-hidden focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
            >
              <option value="featured">Destaques & Mais Vendidas</option>
              <option value="price-asc">Menor Preço</option>
              <option value="price-desc">Maior Preço</option>
            </select>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="space-y-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                id={`filter-cat-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#C5A059] text-black shadow-md font-bold'
                    : 'bg-[#1A1A1A] text-white/70 hover:bg-[#252525] hover:text-white border border-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sub Filters: Leather colors & active state */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-white/60 font-medium flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C5A059]" />
                Tom do Couro:
              </span>
              {LEATHER_FILTERS.map((lf) => (
                <button
                  key={lf.id}
                  onClick={() => setSelectedLeather(lf.id)}
                  className={`px-2.5 py-1 rounded-md border flex items-center gap-1.5 transition-all cursor-pointer ${
                    selectedLeather === lf.id
                      ? 'border-[#C5A059] bg-[#C5A059]/15 text-[#C5A059] font-bold'
                      : 'border-white/10 bg-[#161616] text-white/70 hover:border-white/20'
                  }`}
                >
                  {lf.color && (
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lf.color }} />
                  )}
                  <span>{lf.label}</span>
                </button>
              ))}
            </div>

            {/* Results count & reset */}
            <div className="flex items-center gap-3">
              <span className="text-white/50">
                Exibindo <strong className="text-white/90">{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'modelo' : 'modelos'}
              </span>
              {(selectedCategory !== 'all' || selectedLeather !== 'all' || searchQuery) && (
                <button
                  onClick={handleResetFilters}
                  className="text-[#C5A059] hover:underline flex items-center gap-1 text-[11px] font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Limpar Filtros
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#161616] rounded-2xl border border-dashed border-white/10">
            <Search className="w-10 h-10 text-white/30 mx-auto mb-3" />
            <h3 className="font-serif-luxury text-xl font-bold text-[#EAEAEA]">
              Nenhuma bolsa encontrada para este filtro
            </h3>
            <p className="text-xs text-white/50 mt-1 max-w-md mx-auto">
              Tente redefinir a busca ou explore nosso simulador para criar uma combinação de cores exclusiva.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 bg-[#C5A059] text-black text-xs font-semibold rounded-lg hover:bg-[#D4B475] transition-colors"
            >
              Ver Todas as Bolsas
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
