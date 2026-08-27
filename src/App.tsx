import React, { useState, useEffect } from 'react';
import { PRODUCTS } from './data/products';
import { Product, CartItem, CustomBagConfig } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { BagCustomizer } from './components/BagCustomizer';
import { AtelierStory } from './components/AtelierStory';
import { MaterialsGuide } from './components/MaterialsGuide';
import { CareGuide } from './components/CareGuide';
import { LookbookSection } from './components/LookbookSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistModal } from './components/WishlistModal';
import { Footer } from './components/Footer';
import { Phone, CheckCircle2, Heart, ShoppingBag } from 'lucide-react';

export default function App() {
  // Persistence for cart and wishlist
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('tramas_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tramas_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tramas_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('tramas_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Toggle wishlist
  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Item removido dos favoritos');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Item salvo na sua lista de favoritos! ❤️');
        return [...prev, productId];
      }
    });
  };

  // Add standard product to cart
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id && !item.isCustom);
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        const newItem: CartItem = {
          id: `item-${Date.now()}-${product.id}`,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
          isCustom: false,
        };
        return [...prev, newItem];
      }
    });
    showToast(`"${product.name}" adicionada à sua sacola!`);
  };

  // Add custom bespoke bag to cart
  const handleAddCustomToCart = (config: CustomBagConfig) => {
    const customItem: CartItem = {
      id: `custom-${Date.now()}`,
      name: `Bolsa Sob Medida: ${config.modelName}`,
      price: config.basePrice,
      image: PRODUCTS.find((p) => p.category === config.modelId)?.image || PRODUCTS[0].image,
      quantity: 1,
      isCustom: true,
      customDetails: {
        crochetColor: config.crochetColor.name,
        leatherColor: config.leatherColor.name,
        hardware: config.hardwareFinish.name.split('(')[0],
        monogram: config.monogramText,
      },
    };

    setCart((prev) => [...prev, customItem]);
    setIsCartOpen(true);
    showToast(`Bolsa Personalizada ${config.modelName} adicionada à sacola!`);
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(id);
    } else {
      setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item)));
    }
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast('Item removido da sacola');
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleOpenCustomizerWithProduct = (product: Product) => {
    const el = document.getElementById('personalizador');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0F0F0F] text-[#EAEAEA]">
      
      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] text-[#EAEAEA] px-4 py-3 rounded-xl shadow-2xl border border-[#C5A059]/40 flex items-center gap-2.5 text-xs font-semibold animate-bounce-short">
          <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        cart={cart}
        wishlist={wishlist}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onSearchChange={setSearchQuery}
        searchQuery={searchQuery}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onExploreCatalog={() => {
            const el = document.getElementById('catalogo');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenCustomizer={() => {
            const el = document.getElementById('personalizador');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <CatalogSection
          products={PRODUCTS}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setSelectedProduct}
          onAddToCart={(prod) => handleAddToCart(prod, 1)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <BagCustomizer onAddCustomToCart={handleAddCustomToCart} />

        <AtelierStory />

        <MaterialsGuide />

        <CareGuide />

        <LookbookSection onSelectCategory={() => {}} />

        <ReviewsSection />

        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onOpenCustomizerWithProduct={handleOpenCustomizerWithProduct}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProductIds={wishlist}
        allProducts={PRODUCTS}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={(prod) => handleAddToCart(prod, 1)}
        onQuickView={setSelectedProduct}
      />

      {/* Floating WhatsApp Quick Contact Button */}
      <a
        id="btn-floating-whatsapp"
        href="https://wa.me/5511999999999?text=Olá!%20Estou%20no%20site%20e%20gostaria%20de%20tirar%20uma%20dúvida%20sobre%20as%20bolsas%20artesanais%20de%20crochê%20e%20couro."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-40 bg-[#25D366] hover:bg-[#1EBE5D] text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 group transition-all duration-300 hover:scale-105 border-2 border-white/40"
        title="Falar com a Artesã no WhatsApp"
      >
        <Phone className="w-5 h-5 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-bold pl-0 group-hover:pl-1">
          Dúvidas no WhatsApp
        </span>
      </a>

    </div>
  );
}
