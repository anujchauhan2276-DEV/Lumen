import React from 'react';
import { User, X } from 'lucide-react';

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Sign In Coming Soon"
    >
      <div
        className="fixed inset-0 bg-[#08101C]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md bg-[#FAF8F4] border border-[#D4B06A] rounded-xl p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#5A554C] hover:bg-[#EFE9DC] hover:text-[#0E1A2B]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-11 h-11 rounded-lg bg-[#0E1A2B] flex items-center justify-center text-[#D4B06A] mb-4">
          <User className="w-5 h-5" strokeWidth={1.8} />
        </div>

        <p className="text-xs font-semibold text-[#7A5A1E] tracking-wide">
          Lumen Royal Accounts
        </p>
        <h2 className="font-display text-3xl font-semibold text-[#0E1A2B] mt-1">
          Coming Soon
        </h2>
        <p className="mt-3 text-sm text-[#5A554C] leading-relaxed">
          Member Sign In and Sign Up accounts—including saved wishlists and order
          tracking—are coming soon. In the meantime, you can browse every department
          and keep items saved in your session cart.
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-5 rounded-lg bg-[#0E1A2B] hover:bg-[#192D4A] text-[#FAF8F4] text-sm font-medium transition-colors"
          >
            Continue Browsing
          </button>
        </div>
      </div>
    </div>
  );
};
