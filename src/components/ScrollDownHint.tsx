import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface ScrollDownHintProps {
  targetId?: string;
}

export const ScrollDownHint: React.FC<ScrollDownHintProps> = ({
  targetId,
}) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 36) {
        setVisible(false);
      } else {
        setVisible(true);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  const handleClick = () => {
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollBy({ top: Math.round(window.innerHeight * 0.65), behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scroll down to explore items"
      className="hidden md:inline-flex absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-1 px-3 py-1.5 rounded-full bg-[#0E1A2B]/80 border border-[#D4B06A]/60 text-[#F6EBD4] hover:bg-[#0E1A2B] transition-opacity duration-300 shadow-md focus-visible:outline-2 focus-visible:outline-white"
    >
      <span className="text-[10px] font-medium tracking-wider uppercase">
        Scroll
      </span>
      <ChevronDown className="w-4 h-4 text-[#D4B06A] animate-float-down" strokeWidth={2.2} />
    </button>
  );
};
