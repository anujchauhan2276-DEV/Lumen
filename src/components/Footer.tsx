import React from 'react';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { CATEGORIES, PRODUCT_CATEGORIES } from '../data/catalog';
import { CategoryId, PolicySlug } from '../types/store';
import { LumenLogo } from './LumenLogo';

interface FooterProps {
  onSelectCategory: (cat: CategoryId) => void;
  onSelectPolicy: (slug: PolicySlug) => void;
}

const CUSTOMER_SERVICE_ITEMS: {
  slug: PolicySlug;
  label: string;
  hint: string;
}[] = [
  { slug: 'about', label: 'About Us', hint: 'Our philosophy & curation' },
  { slug: 'faq', label: 'FAQ', hint: 'Shipping, cart & orders' },
  {
    slug: 'returns',
    label: 'Cancellation & Return Policy',
    hint: '30-day seamless returns',
  },
  {
    slug: 'terms',
    label: 'Terms & Conditions',
    hint: 'Storefront guidelines',
  },
  { slug: 'privacy', label: 'Privacy Policy', hint: 'Local session storage' },
  {
    slug: 'ewaste',
    label: 'E-waste Policy',
    hint: 'Hardware recycling program',
  },
];

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onSelectPolicy,
}) => {
  return (
    <footer className="bg-[#0E1A2B] text-[#FAF8F4] border-t-2 border-[#B68D40]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Left Column: Royal Lumen Logo, WhatsApp, Call Us, Real App Store & Google Play Buttons */}
          <div className="md:col-span-4 space-y-6">
            <LumenLogo variant="light" size="lg" />

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MessageCircle
                  className="w-4 h-4 text-[#D4B06A] mt-0.5 shrink-0"
                  strokeWidth={1.7}
                />
                <div>
                  <p className="text-xs text-[#C8C3B8]">WhatsApp</p>
                  <p className="font-medium text-white tabular-nums tracking-wide">
                    xxxxxxxxxxx
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="w-4 h-4 text-[#D4B06A] mt-0.5 shrink-0"
                  strokeWidth={1.7}
                />
                <div>
                  <p className="text-xs text-[#C8C3B8]">Call Us</p>
                  <p className="font-medium text-white tabular-nums tracking-wide">
                    xxxxxxxxxxx
                  </p>
                </div>
              </div>
            </div>

            {/* Download Apps — Authentic Clickable Store Badges (no external navigation) */}
            <div className="pt-2">
              <p className="text-xs font-medium text-[#C8C3B8] mb-3">
                Download Apps
              </p>
              <div className="flex flex-wrap gap-3">
                {/* Apple App Store Badge Button */}
                <button
                  type="button"
                  aria-label="Download on the App Store"
                  className="h-12 px-4 rounded-xl bg-[#070D17] border border-[#D4B06A]/50 hover:border-[#E8C988] hover:bg-[#132238] active:scale-[0.98] transition-all inline-flex items-center gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E8C988] shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 fill-[#FAF8F4] shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3Z" />
                  </svg>
                  <span className="flex flex-col leading-none">
                    <span className="text-[10px] font-normal text-[#C8C3B8] tracking-wide">
                      Download on the
                    </span>
                    <span className="text-[15px] font-semibold text-white tracking-tight mt-0.5">
                      App Store
                    </span>
                  </span>
                </button>

                {/* Google Play Badge Button */}
                <button
                  type="button"
                  aria-label="Get it on Google Play"
                  className="h-12 px-4 rounded-xl bg-[#070D17] border border-[#D4B06A]/50 hover:border-[#E8C988] hover:bg-[#132238] active:scale-[0.98] transition-all inline-flex items-center gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E8C988] shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.46-1.2V3.014c0-.46.17-.89.46-1.2Z"
                      fill="#4FC3F7"
                    />
                    <path
                      d="M17.203 8.59L13.793 12l3.41 3.41 3.854-2.19a1.4 1.4 0 0 0 0-2.44l-3.854-2.19Z"
                      fill="#FFD54F"
                    />
                    <path
                      d="M3.61 22.186L13.793 12l3.41 3.41-11.98 6.81a1.65 1.65 0 0 1-1.613-.034Z"
                      fill="#EF5350"
                    />
                    <path
                      d="M3.61 1.814a1.65 1.65 0 0 1 1.613-.034l11.98 6.81L13.793 12 3.61 1.814Z"
                      fill="#66BB6A"
                    />
                  </svg>
                  <span className="flex flex-col leading-none">
                    <span className="text-[10px] font-normal text-[#C8C3B8] tracking-wider uppercase">
                      Get it on
                    </span>
                    <span className="text-[15px] font-semibold text-white tracking-tight mt-0.5">
                      Google Play
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Center Column: Most Popular Categories */}
          <div className="md:col-span-4 md:justify-self-center">
            <h2 className="font-sans text-sm font-semibold text-[#E8C988] pb-3 border-b border-[#D4B06A]/25 mb-4">
              Most Popular Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((catId) => {
                const cat = CATEGORIES.find((c) => c.id === catId)!;
                return (
                  <li key={catId}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(catId)}
                      className="text-[#DAD4C8] hover:text-[#E8C988] hover:translate-x-0.5 transition-all text-left inline-flex items-center gap-1.5"
                    >
                      <span>{cat.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Column: Improved Customer Service Links */}
          <div className="md:col-span-4 md:justify-self-end w-full md:max-w-xs">
            <h2 className="font-sans text-sm font-semibold text-[#E8C988] pb-3 border-b border-[#D4B06A]/25 mb-3">
              Customer Service
            </h2>
            <ul className="divide-y divide-white/10">
              {CUSTOMER_SERVICE_ITEMS.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectPolicy(item.slug)}
                    className="group w-full py-2.5 flex items-center justify-between gap-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#E8C988] rounded"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#FAF8F4] group-hover:text-[#E8C988] transition-colors truncate">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#9E978B] truncate">
                        {item.hint}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#D4B06A]/70 group-hover:text-[#E8C988] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                      strokeWidth={1.8}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-[#D4B06A]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C8C3B8]">
          <p>All rights reserved 2026 Lumen.</p>
          <p>
            Groceries · Dairy &amp; Bakery · Snacks &amp; Food · Vegetables &amp; Fruits · Fashion · Tech · Home &amp; Kitchen · Beauty
          </p>
        </div>
      </div>
    </footer>
  );
};
