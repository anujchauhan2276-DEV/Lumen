/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CategorySection } from './components/CategorySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import {
  CuratedHousesStrip,
  DepartmentMedallions,
  DepartmentSplitShowcase,
  PriceTierQuadrantRow,
  QuadrantShowcaseRow,
  RoyalDarkQuadrantRow,
  SeasonalFramedQuadrantCarousel,
  StyleCollageAlbums,
  VerticalStoryCarousel,
} from './components/LandingEditorialBlocks';
import { MenuDrawer } from './components/MenuDrawer';
import { PolicyPage } from './components/PolicyPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { SignInModal } from './components/SignInModal';
import { TrendingShowcase } from './components/TrendingShowcase';
import { HERO_SLIDES, PRODUCTS } from './data/catalog';
import {
  CartItem,
  CategoryId,
  PolicySlug,
  Product,
  ProductCategoryId,
  ProductReview,
} from './types/store';

const SESSION_CART_KEY = 'lumen_session_cart_v1';
const SESSION_REVIEWS_KEY = 'lumen_session_reviews_v1';

type ViewState =
  | { type: 'category'; category: CategoryId }
  | { type: 'product'; productId: string; returnCategory: CategoryId }
  | { type: 'policy'; slug: PolicySlug; returnCategory: CategoryId };

function loadSessionCart(): CartItem[] {
  try {
    const raw = sessionStorage.getItem(SESSION_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadSessionReviews(): Record<string, ProductReview[]> {
  try {
    const raw = sessionStorage.getItem(SESSION_REVIEWS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [view, setView] = useState<ViewState>({
    type: 'category',
    category: 'trending',
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>(loadSessionCart);
  const [sessionReviews, setSessionReviews] = useState<
    Record<string, ProductReview[]>
  >(loadSessionReviews);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [toastProduct, setToastProduct] = useState<string | null>(null);

  // Sync cart to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [cart]);

  // Sync session reviews to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(
        SESSION_REVIEWS_KEY,
        JSON.stringify(sessionReviews)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [sessionReviews]);

  // Close overlays with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        setIsCartOpen(false);
        setIsSignInOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Handle browser/phone Back button cleanly: send user to Home Page when leaving product/policy view
  useEffect(() => {
    const onPopState = () => {
      setSearchQuery('');
      setView({ type: 'category', category: 'trending' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const activeCategory: CategoryId =
    view.type === 'category' ? view.category : view.returnCategory;

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: CategoryId) => {
    setView({ type: 'category', category });
    scrollTop();
  };

  const handleSelectProduct = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const returnCat =
      view.type === 'category'
        ? view.category
        : product?.category ?? 'trending';
    try {
      window.history.pushState({ lumenView: 'product', productId }, '');
    } catch {
      // Ignore history push errors in restricted frames
    }
    setView({ type: 'product', productId, returnCategory: returnCat });
    scrollTop();
  };

  const handleSelectPolicy = (slug: PolicySlug) => {
    setView({
      type: 'policy',
      slug,
      returnCategory: activeCategory,
    });
    scrollTop();
  };

  const handleAddToCart = (
    product: Product,
    variant: string,
    quantity: number
  ) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.variant === variant
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId: product.id, variant, quantity }];
    });
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart(product, product.defaultVariant, 1);
    setToastProduct(product.name);
    setTimeout(() => {
      setToastProduct((current) =>
        current === product.name ? null : current
      );
    }, 2600);
  };

  const handleUpdateQuantity = (
    productId: string,
    variant: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variant: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variant === variant)
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleAddReview = (productId: string, review: ProductReview) => {
    setSessionReviews((prev) => ({
      ...prev,
      [productId]: [review, ...(prev[productId] ?? [])],
    }));
  };

  const activeProduct =
    view.type === 'product'
      ? PRODUCTS.find((p) => p.id === view.productId)
      : undefined;

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#FAF8F4] text-[#0E1A2B]">
      {view.type !== 'product' && (
        <Header
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          cartCount={cartCount}
          allProducts={PRODUCTS}
          onSelectCategory={handleSelectCategory}
          onSearchChange={(q) => {
            setSearchQuery(q);
            if (view.type !== 'category') {
              setView({ type: 'category', category: 'trending' });
            }
          }}
          onSelectProduct={handleSelectProduct}
          onOpenMenu={() => setIsMenuOpen(true)}
          onOpenSignIn={() => setIsSignInOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
          onGoHome={() => {
            setSearchQuery('');
            handleSelectCategory('trending');
          }}
        />
      )}

      <main className="flex-1 min-w-0">
        {view.type === 'category' && view.category === 'trending' && (
          <>
            {searchQuery.trim().length === 0 && (
              <>
                <HeroCarousel
                  slides={HERO_SLIDES}
                  onNavigateCategory={handleSelectCategory}
                />
                <CuratedHousesStrip />
                <VerticalStoryCarousel onSelectCategory={handleSelectCategory} />
                <QuadrantShowcaseRow
                  products={PRODUCTS}
                  onSelectCategory={handleSelectCategory}
                  onSelectProduct={handleSelectProduct}
                />
                <SeasonalFramedQuadrantCarousel
                  products={PRODUCTS}
                  onSelectCategory={handleSelectCategory}
                  onSelectProduct={handleSelectProduct}
                />
                <DepartmentMedallions onSelectCategory={handleSelectCategory} />
                <RoyalDarkQuadrantRow
                  products={PRODUCTS}
                  onSelectCategory={handleSelectCategory}
                  onSelectProduct={handleSelectProduct}
                />
              </>
            )}
            <TrendingShowcase
              products={PRODUCTS}
              searchQuery={searchQuery}
              onSelectCategory={handleSelectCategory}
              onSelectProduct={handleSelectProduct}
              onQuickAdd={handleQuickAdd}
              onClearSearch={() => setSearchQuery('')}
            />
            {searchQuery.trim().length === 0 && (
              <>
                <PriceTierQuadrantRow
                  products={PRODUCTS}
                  onSelectCategory={handleSelectCategory}
                  onSelectProduct={handleSelectProduct}
                />
                <DepartmentSplitShowcase
                  categoryId="home-kitchen"
                  title="Home, Dining & Crystal"
                  subtitle="Fluted Bohemian glass carafes, gold-rimmed bone china, and PID espresso instruments."
                  image="/src/assets/images/hero_royal_home_1796786338122.jpg"
                  alt="Royal dining table with crystal carafe and gold-rimmed porcelain"
                  products={PRODUCTS}
                  onSelectCategory={handleSelectCategory}
                  onSelectProduct={handleSelectProduct}
                />
                <DepartmentSplitShowcase
                  categoryId="tech"
                  title="Acoustics & Precision Optics"
                  subtitle="Beryllium wireless headphones, CNC mechanical keyboards, and prime rangefinders."
                  image="/src/assets/images/hero_lumen_tech_1796785323709.jpg"
                  alt="Anodized silver headphones, matte camera, and aluminum tablet"
                  products={PRODUCTS}
                  onSelectCategory={handleSelectCategory}
                  onSelectProduct={handleSelectProduct}
                />
                <StyleCollageAlbums onSelectCategory={handleSelectCategory} />
              </>
            )}
          </>
        )}

        {view.type === 'category' && view.category !== 'trending' && (
          <CategorySection
            categoryId={view.category as ProductCategoryId}
            products={PRODUCTS}
            searchQuery={searchQuery}
            onBackToTrending={() => handleSelectCategory('trending')}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {view.type === 'product' && activeProduct && (
          <ProductDetailPage
            key={activeProduct.id}
            product={activeProduct}
            cartCount={cartCount}
            extraReviews={sessionReviews[activeProduct.id] ?? []}
            onBack={() => {
              setSearchQuery('');
              handleSelectCategory('trending');
            }}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setIsCartOpen(true)}
            onAddReview={handleAddReview}
          />
        )}

        {view.type === 'policy' && (
          <PolicyPage
            slug={view.slug}
            onBack={() => handleSelectCategory(view.returnCategory)}
            onSelectPolicy={handleSelectPolicy}
          />
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onSelectPolicy={handleSelectPolicy}
      />

      {/* Drawers & Modals */}
      <MenuDrawer
        isOpen={isMenuOpen}
        activeCategory={activeCategory}
        onClose={() => setIsMenuOpen(false)}
        onSelectCategory={handleSelectCategory}
        onSelectPolicy={handleSelectPolicy}
        onOpenSignIn={() => setIsSignInOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        products={PRODUCTS}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onSelectProduct={handleSelectProduct}
      />

      <SignInModal
        isOpen={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
      />

      {/* Quick-Add Confirmation Toast */}
      {toastProduct && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 z-40 bg-[#0E1A2B] text-[#FAF8F4] px-4 py-3 rounded-xl shadow-xl border border-[#D4B06A]/60 flex items-center justify-between sm:justify-start gap-3 text-sm"
        >
          <Check className="w-4 h-4 text-[#D4B06A] shrink-0" strokeWidth={2.2} />
          <span className="truncate max-w-[200px] sm:max-w-xs">
            Added <strong>{toastProduct}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setToastProduct(null);
              setIsCartOpen(true);
            }}
            className="text-xs font-semibold underline underline-offset-2 text-[#E8C988] hover:text-white shrink-0"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
