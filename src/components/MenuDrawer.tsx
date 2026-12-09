import React from 'react';
import { ChevronRight, User, X } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { CategoryId, PolicySlug } from '../types/store';
import { LumenLogo } from './LumenLogo';

interface MenuDrawerProps {
  isOpen: boolean;
  activeCategory: CategoryId;
  onClose: () => void;
  onSelectCategory: (cat: CategoryId) => void;
  onSelectPolicy: (slug: PolicySlug) => void;
  onOpenSignIn: () => void;
}

const CUSTOMER_SERVICE_LINKS: { slug: PolicySlug; label: string }[] = [
  { slug: 'about', label: 'About Us' },
  { slug: 'faq', label: 'FAQ' },
  { slug: 'returns', label: 'Cancellation & Return Policy' },
  { slug: 'terms', label: 'Terms & Conditions' },
  { slug: 'privacy', label: 'Privacy Policy' },
  { slug: 'ewaste', label: 'E-waste Policy' },
];

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  isOpen,
  activeCategory,
  onClose,
  onSelectCategory,
  onSelectPolicy,
  onOpenSignIn,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start"
      role="dialog"
      aria-modal="true"
      aria-label="Lumen Navigation Menu"
    >
      <div
        className="fixed inset-0 bg-[#08101C]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-xs bg-[#FAF8F4] h-full shadow-2xl border-r border-[#E5DEC9] flex flex-col">
        <div className="px-6 py-5 border-b border-[#E5DEC9] flex items-center justify-between bg-white">
          <LumenLogo variant="dark" size="md" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#5A554C] hover:bg-[#F2EDE2] hover:text-[#0E1A2B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          <div>
            <p className="text-xs font-semibold text-[#7A5A1E] mb-3">
              Departments
            </p>
            <ul className="space-y-1">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category.id;
                return (
                  <li key={category.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCategory(category.id);
                        onClose();
                      }}
                      className={`w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-sm transition-colors ${
                        active
                          ? 'bg-[#0E1A2B] text-[#FAF8F4] font-medium'
                          : 'text-[#0E1A2B] hover:bg-[#EFE9DC]'
                      }`}
                    >
                      <span>{category.label}</span>
                      <ChevronRight
                        className={`w-4 h-4 ${
                          active ? 'text-[#D4B06A]' : 'text-[#7A5A1E]'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pt-6 border-t border-[#E5DEC9]">
            <p className="text-xs font-semibold text-[#7A5A1E] mb-3">
              Customer Service
            </p>
            <ul className="space-y-1">
              {CUSTOMER_SERVICE_LINKS.map((link) => (
                <li key={link.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectPolicy(link.slug);
                      onClose();
                    }}
                    className="w-full px-3 py-2 rounded-lg text-left text-sm text-[#3A352E] hover:bg-[#EFE9DC] hover:text-[#0E1A2B] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#E5DEC9] bg-white">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSignIn();
            }}
            className="w-full h-10 px-4 rounded-lg border border-[#D9CEB8] bg-[#FAF8F4] text-sm font-medium text-[#0E1A2B] hover:border-[#B68D40] inline-flex items-center justify-center gap-2 transition-colors"
          >
            <User className="w-4 h-4 text-[#7A5A1E]" />
            <span>Sign In / Sign Up</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
