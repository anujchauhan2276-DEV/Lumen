import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, Product } from '../types/store';
import { ProductMedia } from './ProductMedia';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onClearCart: () => void;
  onSelectProduct: (productId: string) => void;
}

const FREE_SHIPPING_THRESHOLD = 150;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onSelectProduct,
}) => {
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const lineItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is CartItem & { product: Product } => entry !== null);

  const subtotal = lineItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shippingCost =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 12;
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );

  const handleCheckout = () => {
    const orderNum = `LMN-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderPlacedId(orderNum);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div
        className="fixed inset-0 bg-[#08101C]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md bg-[#FAF8F4] h-full shadow-2xl flex flex-col border-l border-[#E5DEC9]">
        <div className="px-6 py-5 border-b border-[#E5DEC9] bg-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#7A5A1E]" strokeWidth={1.8} />
            <h2 className="font-display text-2xl font-semibold text-[#0E1A2B]">
              Your Cart
            </h2>
            <span className="text-xs text-[#6B6458] tabular-nums">
              ({lineItems.reduce((acc, i) => acc + i.quantity, 0)} items)
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setOrderPlacedId(null);
              onClose();
            }}
            aria-label="Close cart"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#5A554C] hover:bg-[#F2EDE2] hover:text-[#0E1A2B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderPlacedId ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <CheckCircle2
                className="w-11 h-11 text-[#7A5A1E] mb-3"
                strokeWidth={1.6}
              />
              <h3 className="font-display text-2xl font-semibold text-[#0E1A2B]">
                Order Confirmed
              </h3>
              <p className="mt-2 text-sm text-[#5A554C] leading-relaxed">
                Reference{' '}
                <span className="font-semibold text-[#0E1A2B] tabular-nums">
                  {orderPlacedId}
                </span>{' '}
                has been recorded for this portfolio session. Thank you for browsing Lumen.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderPlacedId(null);
                  onClose();
                }}
                className="mt-6 px-5 py-2.5 rounded-lg bg-[#0E1A2B] text-[#FAF8F4] text-sm font-medium hover:bg-[#192D4A] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : lineItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <ShoppingBag
                className="w-10 h-10 text-[#B68D40] mb-3"
                strokeWidth={1.4}
              />
              <p className="text-base font-medium text-[#0E1A2B]">
                Your session cart is empty
              </p>
              <p className="mt-1 text-sm text-[#5A554C]">
                Items added to your cart stay remembered across this browser session.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="p-3.5 rounded-lg bg-white border border-[#E5DEC9] text-xs text-[#3A352E]">
                {remainingForFreeShipping > 0 ? (
                  <span>
                    Add{' '}
                    <strong className="tabular-nums text-[#0E1A2B]">
                      ${remainingForFreeShipping.toFixed(2)}
                    </strong>{' '}
                    more for complimentary shipping.
                  </span>
                ) : (
                  <span className="font-medium text-[#0E1A2B]">
                    Your order qualifies for complimentary ground shipping.
                  </span>
                )}
                <div className="mt-2 h-1.5 w-full bg-[#EFE9DC] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#B68D40] transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        (subtotal / FREE_SHIPPING_THRESHOLD) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-[#E5DEC9]">
                {lineItems.map(({ product, variant, quantity }) => (
                  <li
                    key={`${product.id}-${variant}`}
                    className="py-4 flex gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProduct(product.id);
                        onClose();
                      }}
                      className="w-20 h-20 rounded-lg overflow-hidden bg-[#EFECE6] border border-[#E5DEC9] shrink-0"
                    >
                      <ProductMedia product={product} />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectProduct(product.id);
                              onClose();
                            }}
                            className="text-sm font-semibold text-[#0E1A2B] hover:text-[#7A5A1E] text-left truncate"
                          >
                            {product.name}
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${product.name}`}
                            onClick={() => onRemoveItem(product.id, variant)}
                            className="text-[#6B6458] hover:text-[#0E1A2B] p-0.5 shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#6B6458] mt-0.5 truncate">
                          {variant}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D9CEB8] bg-white rounded-md">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              onUpdateQuantity(product.id, variant, -1)
                            }
                            className="w-7 h-7 inline-flex items-center justify-center text-[#0E1A2B] hover:bg-[#F2EDE2]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              onUpdateQuantity(product.id, variant, 1)
                            }
                            className="w-7 h-7 inline-flex items-center justify-center text-[#0E1A2B] hover:bg-[#F2EDE2]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#0E1A2B] tabular-nums">
                          ${(product.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {lineItems.length > 0 && !orderPlacedId && (
          <div className="px-6 py-5 border-t border-[#E5DEC9] bg-white space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5A554C]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#0E1A2B]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-[#5A554C]">
                <span>Shipping</span>
                <span className="tabular-nums text-[#0E1A2B]">
                  {shippingCost === 0 ? 'Complimentary' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E5DEC9] font-semibold text-[#0E1A2B]">
                <span>Estimated Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full h-12 rounded-lg bg-[#0E1A2B] hover:bg-[#192D4A] text-[#FAF8F4] text-sm font-semibold transition-colors"
            >
              Complete Demo Order · ${total.toFixed(2)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
