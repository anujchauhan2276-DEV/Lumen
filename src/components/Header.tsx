import React, { useEffect, useRef, useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { CategoryId, Product } from '../types/store';
import { LumenLogo } from './LumenLogo';

interface HeaderProps {
  activeCategory: CategoryId;
  searchQuery: string;
  cartCount: number;
  allProducts: Product[];
  onSelectCategory: (cat: CategoryId) => void;
  onSearchChange: (q: string) => void;
  onSelectProduct: (productId: string) => void;
  onOpenMenu: () => void;
  onOpenSignIn: () => void;
  onOpenCart: () => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  searchQuery,
  cartCount,
  allProducts,
  onSelectCategory,
  onSearchChange,
  onSelectProduct,
  onOpenMenu,
  onOpenSignIn,
  onOpenCart,
  onGoHome,
}) => {
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const trimmed = searchQuery.trim().toLowerCase();
  const matchingSuggestions =
    trimmed.length > 0
      ? allProducts
          .filter(
            (p) =>
              p.name.toLowerCase().includes(trimmed) ||
              p.brand.toLowerCase().includes(trimmed) ||
              p.categoryLabel.toLowerCase().includes(trimmed) ||
              p.subcategory.toLowerCase().includes(trimmed)
          )
          .slice(0, 7)
      : [];

  return (
    <header className="relative z-40 bg-[#FAF8F4] border-b border-[#E5DEC9]">
      {/* Primary Single-Row Royal Header */}
      <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-8 min-w-0">
        {/* Left: Menu Button + Royal Lumen Logo */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 min-w-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="w-9 h-9 sm:w-10 sm:h-10 -ml-1 sm:-ml-2 inline-flex items-center justify-center rounded-lg text-[#0E1A2B] hover:bg-[#EFE9DC] transition-colors focus-visible:outline-2 focus-visible:outline-[#0E1A2B]"
          >
            <Menu className="w-5 h-5" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={onGoHome}
            aria-label="Lumen Home"
            className="rounded focus-visible:outline-2 focus-visible:outline-[#0E1A2B]"
          >
            <LumenLogo variant="dark" size="md" />
          </button>
        </div>

        {/* Center: Search Bar */}
        <div
          ref={searchWrapperRef}
          className="relative flex-1 max-w-xl hidden sm:block"
        >
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[#7A5A1E] absolute left-3.5 pointer-events-none"
              strokeWidth={1.8}
            />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search sourdough, brie, figs, cashmere, optics, serums..."
              aria-label="Search Lumen products"
              className="w-full h-10 pl-10 pr-9 rounded-lg bg-[#F2EDE2] border border-[#E5DEC9] text-sm text-[#0E1A2B] placeholder:text-[#6B6458] focus:bg-white focus:border-[#B68D40] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 w-6 h-6 inline-flex items-center justify-center rounded text-[#6B6458] hover:text-[#0E1A2B]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {searchFocused && trimmed.length > 0 && (
            <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#E5DEC9] rounded-lg shadow-xl overflow-hidden z-50">
              {matchingSuggestions.length > 0 ? (
                <ul className="divide-y divide-[#F3EFE6]">
                  {matchingSuggestions.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProduct(product.id);
                          setSearchFocused(false);
                        }}
                        className="w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF8F4] transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#0E1A2B] truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#6B6458] truncate">
                            {product.brand} · {product.categoryLabel}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-[#0E1A2B] tabular-nums shrink-0">
                          ${product.price.toFixed(2)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-4 text-sm text-[#6B6458]">
                  No items matched &ldquo;{searchQuery}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Sign Up / Sign In & Cart */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSignIn}
            className="h-9 sm:h-10 px-2.5 sm:px-4 inline-flex items-center gap-1.5 sm:gap-2 rounded-lg border border-[#E5DEC9] bg-white text-xs sm:text-sm font-medium text-[#0E1A2B] hover:border-[#B68D40] hover:bg-[#FAF8F4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0E1A2B]"
          >
            <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7A5A1E]" strokeWidth={1.8} />
            <span className="hidden md:inline">Sign In / Sign Up</span>
            <span className="md:hidden">Sign In</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="h-9 sm:h-10 px-2.5 sm:px-4 inline-flex items-center gap-1.5 sm:gap-2 rounded-lg bg-[#0E1A2B] text-[#FAF8F4] text-xs sm:text-sm font-medium hover:bg-[#192D4A] border border-[#0E1A2B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B68D40]"
          >
            <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4B06A]" strokeWidth={1.8} />
            <span className="hidden xs:inline sm:inline">Cart</span>
            <span className="tabular-nums text-[11px] sm:text-xs font-semibold px-1.5 py-0.5 rounded bg-[#B68D40]/25 text-[#F6EBD4]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Search Row */}
      <div className="sm:hidden px-3 pb-2.5">
        <div className="relative flex items-center">
          <Search
            className="w-4 h-4 text-[#7A5A1E] absolute left-3 pointer-events-none"
            strokeWidth={1.8}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Lumen..."
            aria-label="Search Lumen products"
            className="w-full h-9 pl-9 pr-8 rounded-lg bg-[#F2EDE2] border border-[#E5DEC9] text-sm text-[#0E1A2B] placeholder:text-[#6B6458] focus:bg-white focus:border-[#B68D40] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 text-[#6B6458]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Royal Department Bar Directly Below Header */}
      <nav
        aria-label="Product categories"
        className="border-t border-[#EAE3D2] bg-[#0E1A2B] text-[#FAF8F4]"
      >
        <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 flex items-center gap-0.5 sm:gap-2 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`relative py-2.5 sm:py-3 px-2.5 sm:px-3.5 text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#D4B06A] ${
                  isActive
                    ? 'text-[#F5E7C8]'
                    : 'text-[#C8C3B8] hover:text-white'
                }`}
              >
                {category.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-3 right-3 sm:left-3.5 sm:right-3.5 bottom-0 h-[2.5px] bg-[#D4B06A]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
