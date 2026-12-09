import React, { useEffect, useState } from 'react';
import { Package } from 'lucide-react';
import { Product } from '../types/store';
import { ProductArtwork } from './ProductArtwork';

interface ProductMediaProps {
  product: Product;
  className?: string;
  eager?: boolean;
}

export const ProductMedia: React.FC<ProductMediaProps> = ({
  product,
  className = '',
  eager = false,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [product.id, product.image]);

  if (product.image && !imgError) {
    return (
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (product.artworkId) {
    return (
      <ProductArtwork
        variant={product.artworkId}
        accentTone={product.accentTone}
        className={className}
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-[#EFECE6] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <Package className="w-8 h-8 text-[#7A5A1E] mb-2" strokeWidth={1.5} />
      <span className="text-xs font-medium text-[#5A554C] tracking-wide">
        {product.brand}
      </span>
      <span className="text-sm font-semibold text-[#0E1A2B] mt-1">
        {product.name}
      </span>
    </div>
  );
};
