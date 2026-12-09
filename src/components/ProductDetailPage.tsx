import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { Product, ProductReview } from '../types/store';
import { ProductMedia } from './ProductMedia';

interface ProductDetailPageProps {
  product: Product;
  cartCount?: number;
  extraReviews: ProductReview[];
  onBack: () => void;
  onAddToCart: (product: Product, variant: string, quantity: number) => void;
  onOpenCart: () => void;
  onAddReview: (productId: string, review: ProductReview) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  cartCount = 0,
  extraReviews,
  onBack,
  onAddToCart,
  onOpenCart,
  onAddReview,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<string>(
    product.defaultVariant
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedVariant(product.defaultVariant);
    setQuantity(1);
  }, [product.id, product.defaultVariant]);

  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : product.image
        ? [product.image]
        : [];
  const activeImageSrc = galleryImages[activeImageIdx] ?? product.image;
  const activeProductView: Product =
    activeImageSrc && activeImageSrc !== product.image
      ? { ...product, image: activeImageSrc }
      : product;

  const [authorName, setAuthorName] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const combinedReviews = [...extraReviews, ...product.reviews];
  const averageRating =
    combinedReviews.length > 0
      ? combinedReviews.reduce((acc, r) => acc + r.rating, 0) /
        combinedReviews.length
      : product.rating;
  const totalReviewCount = product.reviewCount + extraReviews.length;

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !reviewComment.trim()) return;

    const newReview: ProductReview = {
      id: `session-rev-${Date.now()}`,
      author: authorName.trim(),
      date: 'December 2026',
      rating: reviewRating,
      title: reviewTitle.trim() || 'Verified Customer Review',
      comment: reviewComment.trim(),
      verified: true,
    };

    onAddReview(product.id, newReview);
    setAuthorName('');
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  return (
    <div className="max-w-[1380px] mx-auto w-full px-3.5 sm:px-6 lg:px-8 py-3 sm:py-6 pb-14 overflow-x-clip">
      {/* Minimal Headerless Action Bar — Back to Home & Cart */}
      <div className="flex items-center justify-between gap-2 pb-2.5 sm:pb-4 border-b border-[#E5DEC9]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5DEC9] bg-white hover:border-[#B68D40] text-xs sm:text-sm font-medium text-[#0E1A2B] hover:text-[#7A5A1E] transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
          <span>Back to Home</span>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Shopping cart with ${cartCount} items`}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0E1A2B] text-[#FAF8F4] hover:bg-[#192D4A] text-xs sm:text-sm font-medium transition-colors shrink-0"
        >
          <ShoppingBag className="w-4 h-4 text-[#D4B06A]" strokeWidth={1.8} />
          <span>Cart</span>
          <span className="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded bg-[#B68D40] text-[#0E1A2B] text-[11px] font-bold tabular-nums">
            {cartCount}
          </span>
        </button>
      </div>

      {/* Contiguous Two-Column PDP Layout — Compacted for One-Look View */}
      <div className="mt-3 sm:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7 min-w-0 lg:sticky lg:top-6 space-y-2 sm:space-y-3">
          <div className="aspect-[16/10] sm:aspect-[4/3] w-full bg-[#EFECE6] rounded-xl overflow-hidden border border-[#E5DEC9]">
            <ProductMedia product={activeProductView} eager />
          </div>

          {galleryImages.length > 1 && (
            <div
              className="grid grid-cols-4 gap-1.5 sm:gap-3"
              aria-label="Product gallery views"
            >
              {galleryImages.map((imgSrc, idx) => {
                const isSelected = idx === activeImageIdx;
                const viewLabels = [
                  'Studio View',
                  'Detail Angle',
                  'Material Macro',
                  'In Context',
                ];
                return (
                  <button
                    key={`${product.id}-gal-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`group text-left rounded-lg overflow-hidden border transition-all bg-white min-w-0 ${
                      isSelected
                        ? 'border-[#0E1A2B] ring-2 ring-[#B68D40]'
                        : 'border-[#E5DEC9] hover:border-[#B68D40]'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden">
                      <img
                        src={imgSrc}
                        alt={`${product.name} — ${viewLabels[idx] ?? `View ${idx + 1}`}`}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p
                      className={`hidden sm:block px-2 py-1.5 text-[11px] truncate ${
                        isSelected
                          ? 'font-semibold text-[#0E1A2B]'
                          : 'text-[#6B6458]'
                      }`}
                    >
                      {viewLabels[idx] ?? `View ${idx + 1}`}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 min-w-0 space-y-3 sm:space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs font-medium text-[#6B6458]">
              <span>{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{product.subcategory}</span>
              {product.note && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#7A5A1E] font-semibold">{product.note}</span>
                </>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0E1A2B] mt-1 leading-tight text-balance">
              {product.name}
            </h1>

            <div className="mt-2.5 sm:mt-3.5 flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-4 border-b border-[#E5DEC9]">
              <div className="flex items-baseline gap-2">
                <span className="text-xl sm:text-2xl font-semibold text-[#0E1A2B] tabular-nums">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs sm:text-sm text-[#8A8275] line-through tabular-nums">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <a
                href="#product-reviews"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#0E1A2B] hover:text-[#7A5A1E]"
              >
                <Star className="w-4 h-4 fill-[#B68D40] text-[#B68D40]" />
                <span className="font-semibold tabular-nums">
                  {averageRating.toFixed(1)}
                </span>
                <span className="text-[#5A554C] tabular-nums">
                  ({totalReviewCount} reviews)
                </span>
              </a>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#3A352E] leading-relaxed line-clamp-3 sm:line-clamp-none">
            {product.description}
          </p>

          <div className="space-y-1.5 sm:space-y-2">
            <span className="block text-xs font-semibold text-[#0E1A2B]">
              Option:{' '}
              <span className="font-normal text-[#5A554C]">{selectedVariant}</span>
            </span>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {product.variants.map((variant) => {
                const active = selectedVariant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#0E1A2B] text-[#FAF8F4]'
                        : 'bg-white border border-[#E5DEC9] text-[#0E1A2B] hover:border-[#B68D40]'
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-1 flex flex-row gap-2 sm:gap-3">
            <div className="inline-flex items-center justify-between border border-[#E5DEC9] bg-white rounded-lg h-10 sm:h-11 px-1.5 sm:px-2 w-28 sm:w-36 shrink-0">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-7 h-7 sm:w-8 sm:h-8 inline-flex items-center justify-center rounded hover:bg-[#F2EDE2] text-[#0E1A2B]"
              >
                <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
              <span className="text-sm font-semibold tabular-nums text-[#0E1A2B]">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-7 h-7 sm:w-8 sm:h-8 inline-flex items-center justify-center rounded hover:bg-[#F2EDE2] text-[#0E1A2B]"
              >
                <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 min-w-0 h-10 sm:h-11 px-4 sm:px-6 rounded-lg bg-[#0E1A2B] hover:bg-[#192D4A] text-[#FAF8F4] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4 text-[#D4B06A]" strokeWidth={2.2} />
                  <span>Added to Cart</span>
                </>
              ) : (
                <span className="truncate">
                  Add to Cart · ${(product.price * quantity).toFixed(2)}
                </span>
              )}
            </button>
          </div>

          {addedFeedback && (
            <div className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-white border border-[#B68D40] text-xs sm:text-sm">
              <span className="text-[#0E1A2B]">
                Saved in your session cart.
              </span>
              <button
                type="button"
                onClick={onOpenCart}
                className="font-semibold text-[#7A5A1E] hover:underline shrink-0"
              >
                View Cart
              </button>
            </div>
          )}

          <div className="flex flex-wrap sm:grid sm:grid-cols-3 gap-x-4 gap-y-2 pt-3 border-t border-[#E5DEC9] text-[11px] sm:text-xs text-[#5A554C]">
            <div className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7A5A1E] shrink-0" strokeWidth={1.7} />
              <span>Free shipping $150+</span>
            </div>
            <div className="flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7A5A1E] shrink-0" strokeWidth={1.7} />
              <span>30-day returns</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7A5A1E] shrink-0" strokeWidth={1.7} />
              <span>In stock &amp; ready</span>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E5DEC9]">
            <h2 className="font-sans text-xs sm:text-sm font-semibold text-[#0E1A2B] mb-2">
              Specifications
            </h2>
            <dl className="divide-y divide-[#EFE9DC] border-y border-[#EFE9DC]">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-2 flex items-center justify-between gap-4 text-xs sm:text-sm"
                >
                  <dt className="text-[#5A554C]">{spec.label}</dt>
                  <dd className="font-medium text-[#0E1A2B] text-right tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section
        id="product-reviews"
        className="mt-10 sm:mt-16 pt-8 sm:pt-12 border-t border-[#E5DEC9] grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10"
      >
        <div className="lg:col-span-4 min-w-0 space-y-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B]">
              Customer Reviews
            </h2>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-semibold text-[#0E1A2B] tabular-nums">
                {averageRating.toFixed(1)}
              </span>
              <div className="text-sm text-[#5A554C]">
                <div className="flex items-center gap-0.5 mb-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= Math.round(averageRating)
                          ? 'fill-[#B68D40] text-[#B68D40]'
                          : 'text-[#D9CEB8]'
                      }`}
                    />
                  ))}
                </div>
                <span className="tabular-nums">
                  Based on {totalReviewCount} ratings
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmitReview}
            className="bg-white border border-[#E5DEC9] rounded-xl p-4 sm:p-5 space-y-4"
          >
            <h3 className="font-sans text-sm font-semibold text-[#0E1A2B]">
              Leave a Review
            </h3>

            <div>
              <label
                htmlFor="review-author"
                className="block text-xs font-medium text-[#5A554C] mb-1"
              >
                Your Name
              </label>
              <input
                id="review-author"
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Jordan Taylor"
                className="w-full h-9 px-3 rounded-lg border border-[#E5DEC9] text-sm focus:outline-none focus:border-[#B68D40]"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[#5A554C] mb-1">
                Rating
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    aria-label={`Rate ${val} out of 5`}
                    onClick={() => setReviewRating(val)}
                    className="p-1"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        val <= reviewRating
                          ? 'fill-[#B68D40] text-[#B68D40]'
                          : 'text-[#D9CEB8]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="review-title"
                className="block text-xs font-medium text-[#5A554C] mb-1"
              >
                Headline
              </label>
              <input
                id="review-title"
                type="text"
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                placeholder="Brief summary"
                className="w-full h-9 px-3 rounded-lg border border-[#E5DEC9] text-sm focus:outline-none focus:border-[#B68D40]"
              />
            </div>

            <div>
              <label
                htmlFor="review-comment"
                className="block text-xs font-medium text-[#5A554C] mb-1"
              >
                Review
              </label>
              <textarea
                id="review-comment"
                required
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share how this item performs in daily use..."
                className="w-full p-3 rounded-lg border border-[#E5DEC9] text-sm focus:outline-none focus:border-[#B68D40]"
              />
            </div>

            <button
              type="submit"
              className="w-full h-10 rounded-lg bg-[#0E1A2B] hover:bg-[#192D4A] text-[#FAF8F4] text-sm font-medium transition-colors"
            >
              Submit Review
            </button>

            {reviewSubmitted && (
              <p className="text-xs font-medium text-[#7A5A1E]">
                Thank you—your review is saved for this session.
              </p>
            )}
          </form>
        </div>

        <div className="lg:col-span-8 min-w-0 divide-y divide-[#E5DEC9]">
          {combinedReviews.map((review) => (
            <article key={review.id} className="py-6 first:pt-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= review.rating
                            ? 'fill-[#B68D40] text-[#B68D40]'
                            : 'text-[#D9CEB8]'
                        }`}
                      />
                    ))}
                  </div>
                  <h3 className="text-sm font-semibold text-[#0E1A2B]">
                    {review.title}
                  </h3>
                </div>
                <span className="text-xs text-[#6B6458]">{review.date}</span>
              </div>

              <p className="mt-2.5 text-sm text-[#3A352E] leading-relaxed">
                {review.comment}
              </p>

              <p className="mt-3 text-xs text-[#6B6458]">
                {review.author}
                {review.verified ? ' · Verified Buyer' : ''}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
