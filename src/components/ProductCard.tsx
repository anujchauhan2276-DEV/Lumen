import React from 'react';
import { Plus, Star } from 'lucide-react';
import { Product } from '../types/store';
import { ProductMedia } from './ProductMedia';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onQuickAdd,
}) => {
  return (
    <article className="group bg-white border border-[#E5DEC9] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B68D40] hover:shadow-lg">
      {/* Studio Media Frame */}
      <button
        type="button"
        onClick={() => onSelectProduct(product.id)}
        className="relative aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#0E1A2B]"
      >
        <ProductMedia
          product={product}
          className="transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </button>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#6B6458]">
            <span className="truncate">
              {product.brand} · {product.subcategory}
            </span>
            {product.note && (
              <span className="text-[#7A5A1E] font-semibold shrink-0">
                {product.note}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product.id)}
            className="mt-1.5 text-left block w-full focus-visible:outline-2 focus-visible:outline-[#0E1A2B] rounded"
          >
            <h3 className="text-base font-semibold text-[#0E1A2B] group-hover:text-[#7A5A1E] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </button>

          <p className="mt-1.5 text-sm text-[#5A554C] line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Baseline-aligned Price & Quick Add */}
        <div className="pt-3 border-t border-[#F0EAE0] flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-[#0E1A2B] tabular-nums">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#8A8275] line-through tabular-nums">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="ml-1 inline-flex items-center gap-1 text-xs text-[#5A554C] tabular-nums">
              <Star
                className="w-3.5 h-3.5 fill-[#B68D40] text-[#B68D40]"
                aria-hidden="true"
              />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            aria-label={`Add ${product.name} to cart`}
            className="h-9 px-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[#D9CEB8] bg-[#FAF8F4] text-xs font-semibold text-[#0E1A2B] hover:bg-[#0E1A2B] hover:text-[#FAF8F4] hover:border-[#0E1A2B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0E1A2B]"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
};
