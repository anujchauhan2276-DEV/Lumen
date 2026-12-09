import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Plus, Star } from 'lucide-react';
import { CATEGORIES, PRODUCT_CATEGORIES } from '../data/catalog';
import { CategoryId, Product, ProductCategoryId } from '../types/store';
import { ProductCard } from './ProductCard';
import { ProductMedia } from './ProductMedia';

interface TrendingShowcaseProps {
  products: Product[];
  searchQuery: string;
  onSelectCategory: (cat: CategoryId) => void;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onClearSearch: () => void;
}

interface TrendingDepartmentRowProps {
  categoryId: ProductCategoryId;
  rowIndex: number;
  items: Product[];
  onSelectCategory: (cat: CategoryId) => void;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

const TrendingDepartmentRow: React.FC<TrendingDepartmentRowProps> = ({
  categoryId,
  rowIndex,
  items,
  onSelectCategory,
  onSelectProduct,
  onQuickAdd,
}) => {
  const meta = CATEGORIES.find((c) => c.id === categoryId)!;
  const [page, setPage] = useState<0 | 1>(0);

  const visibleItems = page === 0 ? items.slice(0, 3) : items.slice(3, 6);
  const handlePrev = () => setPage((p) => (p === 0 ? 1 : 0));
  const handleNext = () => setPage((p) => (p === 1 ? 0 : 1));

  // Alternate 3 visual layouts across the 8 trending departments to prevent box repetition
  const layoutVariant = rowIndex % 3;

  const headerControls = (darkMode = false) => (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-3 border-b ${
        darkMode ? 'border-[#D4B06A]/35' : 'border-[#E5DEC9]'
      }`}
    >
      <div>
        <h3
          className={`font-display text-2xl sm:text-3xl font-semibold ${
            darkMode ? 'text-[#FAF8F4]' : 'text-[#0E1A2B]'
          }`}
        >
          {meta.label}
        </h3>
        <p
          className={`text-sm mt-0.5 ${
            darkMode ? 'text-[#C8C3B8]' : 'text-[#5A554C]'
          }`}
        >
          {meta.tagline}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 min-w-0">
        <div
          className={`inline-flex items-center gap-2 rounded-lg px-2 py-1 border ${
            darkMode
              ? 'bg-[#15243B] border-[#D4B06A]/45'
              : 'bg-white border-[#E5DEC9]'
          }`}
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Previous 3 trending items in ${meta.label}`}
            className={`w-8 h-8 rounded inline-flex items-center justify-center transition-colors ${
              darkMode
                ? 'text-[#FAF8F4] hover:bg-[#1E3352]'
                : 'text-[#0E1A2B] hover:bg-[#F2EDE2]'
            }`}
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2} />
          </button>
          <span
            className={`text-xs font-semibold tabular-nums px-1 ${
              darkMode ? 'text-[#E8C988]' : 'text-[#0E1A2B]'
            }`}
          >
            {page === 0 ? '1–3' : '4–6'} of {items.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next 3 trending items in ${meta.label}`}
            className={`w-8 h-8 rounded inline-flex items-center justify-center transition-colors ${
              darkMode
                ? 'text-[#FAF8F4] hover:bg-[#1E3352]'
                : 'text-[#0E1A2B] hover:bg-[#F2EDE2]'
            }`}
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelectCategory(categoryId)}
          className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 rounded ${
            darkMode
              ? 'text-[#E8C988] hover:text-white'
              : 'text-[#0E1A2B] hover:text-[#7A5A1E]'
          }`}
        >
          <span>Explore All (21)</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  );

  // Variant 1: Asymmetric 1 Large Spotlight + 2 Stacked Horizontal Cards
  if (layoutVariant === 1 && visibleItems.length >= 3) {
    const [lead, second, third] = visibleItems;
    return (
      <div className="space-y-6">
        {headerControls(false)}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <article className="lg:col-span-6 bg-white border border-[#E5DEC9] rounded-xl overflow-hidden flex flex-col justify-between group hover:border-[#B68D40] transition-colors min-w-0">
            <button
              type="button"
              onClick={() => onSelectProduct(lead.id)}
              className="aspect-[16/10] w-full bg-[#EFECE6] overflow-hidden"
            >
              <ProductMedia
                product={lead}
                className="transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 min-w-0">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#7A5A1E] truncate">
                  {lead.brand} · {lead.subcategory}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectProduct(lead.id)}
                  className="text-left block mt-1 w-full"
                >
                  <h4 className="font-display text-xl sm:text-2xl font-semibold text-[#0E1A2B] group-hover:text-[#7A5A1E] line-clamp-2">
                    {lead.name}
                  </h4>
                </button>
                <p className="mt-1 text-xs sm:text-sm text-[#5A554C] line-clamp-2">
                  {lead.shortDescription}
                </p>
              </div>
              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                <span className="text-base sm:text-lg font-semibold text-[#0E1A2B] tabular-nums">
                  ${lead.price.toFixed(2)}
                </span>
                <button
                  type="button"
                  onClick={() => onQuickAdd(lead)}
                  className="h-9 px-4 rounded-lg bg-[#0E1A2B] text-[#FAF8F4] text-xs font-semibold hover:bg-[#192D4A] inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </article>

          <div className="lg:col-span-6 grid grid-rows-2 gap-4 sm:gap-6 min-w-0">
            {[second, third].map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden grid grid-cols-12 group hover:border-[#B68D40] transition-colors min-w-0"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(item.id)}
                  className="col-span-5 bg-[#EFECE6] overflow-hidden min-w-0"
                >
                  <ProductMedia
                    product={item}
                    className="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="col-span-7 min-w-0 p-3.5 sm:p-5 flex flex-col justify-between gap-2.5 sm:gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6B6458]">
                      <span className="truncate">
                        {item.brand} · {item.subcategory}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#0E1A2B] tabular-nums shrink-0">
                        <Star className="w-3 h-3 fill-[#B68D40] text-[#B68D40]" />
                        {item.rating.toFixed(1)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.id)}
                      className="text-left block mt-1"
                    >
                      <h4 className="text-base font-semibold text-[#0E1A2B] group-hover:text-[#7A5A1E] line-clamp-1">
                        {item.name}
                      </h4>
                    </button>
                    <p className="mt-1 text-xs sm:text-sm text-[#5A554C] line-clamp-2">
                      {item.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 border-t border-[#F0EAE0]">
                    <span className="text-base font-semibold text-[#0E1A2B] tabular-nums">
                      ${item.price.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      className="h-9 px-3.5 rounded-lg border border-[#D9CEB8] bg-[#FAF8F4] text-xs font-semibold text-[#0E1A2B] hover:bg-[#0E1A2B] hover:text-[#FAF8F4] transition-colors inline-flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Variant 2: Royal Midnight Navy Framed Shelf
  if (layoutVariant === 2) {
    return (
      <div className="bg-[#0E1A2B] border border-[#D4B06A]/45 rounded-2xl p-4 sm:p-8 space-y-5 sm:space-y-6">
        {headerControls(true)}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {visibleItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </div>
    );
  }

  // Variant 0: Classic Clean Ivory Trio
  return (
    <div className="space-y-6">
      {headerControls(false)}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {visibleItems.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelectProduct={onSelectProduct}
            onQuickAdd={onQuickAdd}
          />
        ))}
      </div>
    </div>
  );
};

export const TrendingShowcase: React.FC<TrendingShowcaseProps> = ({
  products,
  searchQuery,
  onSelectCategory,
  onSelectProduct,
  onQuickAdd,
  onClearSearch,
}) => {
  const trimmed = searchQuery.trim().toLowerCase();

  if (trimmed.length > 0) {
    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.categoryLabel.toLowerCase().includes(trimmed) ||
        p.subcategory.toLowerCase().includes(trimmed) ||
        p.shortDescription.toLowerCase().includes(trimmed)
    );

    return (
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E5DEC9]">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B]">
              Search Results for &ldquo;{searchQuery}&rdquo;
            </h2>
            <p className="mt-1 text-sm text-[#5A554C] tabular-nums">
              {filtered.length} {filtered.length === 1 ? 'item' : 'items'} found across Lumen
            </p>
          </div>
          <button
            type="button"
            onClick={onClearSearch}
            className="px-4 py-2 text-sm font-medium text-[#0E1A2B] border border-[#E5DEC9] rounded-lg bg-white hover:bg-[#F2EDE2] transition-colors"
          >
            Clear Search
          </button>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 bg-white border border-[#E5DEC9] rounded-xl p-12 text-center">
            <p className="text-base font-medium text-[#0E1A2B]">
              No products matched your query.
            </p>
            <p className="mt-1 text-sm text-[#5A554C]">
              Try searching for brie, sourdough, figs, cashmere, headphones, or amber serum.
            </p>
          </div>
        )}
      </section>
    );
  }

  return (
    <section
      aria-label="Trending products across all departments"
      className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 pt-2 sm:pt-4 pb-12 sm:pb-16 space-y-10 sm:space-y-16"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#B68D40]/40">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#7A5A1E]">
            Royal Curated Selection
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1A2B] mt-1 text-balance">
            Trending Highlights Across All 8 Departments
          </h2>
        </div>
        <p className="text-sm text-[#5A554C] max-w-md">
          Each department features six trending selections displayed three at a time—use the directional arrows to reveal the next three, or explore all 21 items per department.
        </p>
      </div>

      {PRODUCT_CATEGORIES.map((categoryId, idx) => {
        const trendingInCategory = products
          .filter((p) => p.category === categoryId && p.trending)
          .slice(0, 6);

        return (
          <TrendingDepartmentRow
            key={categoryId}
            categoryId={categoryId}
            rowIndex={idx}
            items={trendingInCategory}
            onSelectCategory={onSelectCategory}
            onSelectProduct={onSelectProduct}
            onQuickAdd={onQuickAdd}
          />
        );
      })}
    </section>
  );
};
