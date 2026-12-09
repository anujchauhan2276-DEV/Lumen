import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { POLICY_DOCUMENTS } from '../data/policies';
import { PolicySlug } from '../types/store';

interface PolicyPageProps {
  slug: PolicySlug;
  onBack: () => void;
  onSelectPolicy: (slug: PolicySlug) => void;
}

const POLICY_NAV: { slug: PolicySlug; label: string }[] = [
  { slug: 'about', label: 'About Us' },
  { slug: 'faq', label: 'FAQ' },
  { slug: 'returns', label: 'Cancellation & Return Policy' },
  { slug: 'terms', label: 'Terms & Conditions' },
  { slug: 'privacy', label: 'Privacy Policy' },
  { slug: 'ewaste', label: 'E-waste Policy' },
];

export const PolicyPage: React.FC<PolicyPageProps> = ({
  slug,
  onBack,
  onSelectPolicy,
}) => {
  const doc = POLICY_DOCUMENTS[slug];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5A554C] hover:text-[#0E1A2B] transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
        <span>Return to Storefront</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <aside className="lg:col-span-3 space-y-4">
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-4">
            <p className="px-3 py-1.5 text-xs font-semibold text-[#7A5A1E]">
              Customer Service
            </p>
            <ul className="mt-1 space-y-1">
              {POLICY_NAV.map((item) => {
                const active = item.slug === slug;
                return (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => onSelectPolicy(item.slug)}
                      className={`w-full px-3 py-2.5 rounded-lg text-left text-sm transition-colors ${
                        active
                          ? 'bg-[#0E1A2B] text-[#FAF8F4] font-medium'
                          : 'text-[#3A352E] hover:bg-[#F2EDE2]'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="bg-[#0E1A2B] text-[#FAF8F4] border border-[#D4B06A]/45 rounded-xl p-5 space-y-3">
            <p className="text-xs font-semibold text-[#E8C988]">
              Direct Concierge Desk
            </p>
            <p className="text-xs text-[#C8C3B8] leading-relaxed">
              Monday – Saturday · 9:00 AM – 6:00 PM
            </p>
            <div className="pt-1 space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#D4B06A]" />
                <span className="tabular-nums">WhatsApp: xxxxxxxxxxx</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D4B06A]" />
                <span className="tabular-nums">Phone: xxxxxxxxxxx</span>
              </div>
            </div>
          </div>
        </aside>

        <article className="lg:col-span-9 bg-white border border-[#E5DEC9] rounded-xl p-6 sm:p-10">
          <p className="text-xs font-medium text-[#7A5A1E]">{doc.updatedAt}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1A2B] mt-2 text-balance">
            {doc.title}
          </h1>
          <p className="mt-3 text-base text-[#5A554C] max-w-2xl leading-relaxed">
            {doc.subtitle}
          </p>

          <div className="mt-8 pt-8 border-t border-[#E5DEC9] space-y-8">
            {slug === 'about' && (
              <div className="bg-[#FAF8F4] border border-[#E5DEC9] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 shadow-sm">
                <div className="relative shrink-0 w-36 h-48 sm:w-44 sm:h-56 rounded-xl overflow-hidden border-2 border-[#D4B06A]/60 shadow-md bg-stone-100">
                  <img
                    src="/assets/images/anuj_chauhan.jpeg"
                    alt="Anuj Chauhan"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-xl" />
                </div>
                <div className="space-y-3 text-center sm:text-left">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#0E1A2B] text-[#D4B06A] text-xs font-semibold tracking-wider uppercase">
                    Software Architect & Creator
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B]">
                    Anuj Chauhan
                  </h2>
                  <p className="text-sm sm:text-base text-[#3A352E] leading-relaxed max-w-xl">
                    This is anuj chauhan... a young 19 year old boy passionate about softwares. anuj builds web apps, mobile apps & even desktop apps.
                  </p>
                  <div className="pt-1 flex flex-wrap justify-center sm:justify-start gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-white border border-[#E5DEC9] text-xs font-medium text-[#5A554C]">Web Apps</span>
                    <span className="px-2.5 py-1 rounded-md bg-white border border-[#E5DEC9] text-xs font-medium text-[#5A554C]">Mobile Apps</span>
                    <span className="px-2.5 py-1 rounded-md bg-white border border-[#E5DEC9] text-xs font-medium text-[#5A554C]">Desktop Apps</span>
                  </div>
                </div>
              </div>
            )}

            {doc.sections.map((section) => {
              if (slug === 'about' && section.heading.includes('Meet the Creator')) return null;
              return (
                <div key={section.heading} className="max-w-3xl">
                  <h2 className="font-sans text-base font-semibold text-[#0E1A2B]">
                    {section.heading}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#3A352E] leading-relaxed">
                    {section.body}
                  </p>
                </div>
              );
            })}
          </div>

          {doc.faqs && doc.faqs.length > 0 && (
            <div className="mt-10 pt-8 border-t border-[#E5DEC9] space-y-3 max-w-3xl">
              <h2 className="font-sans text-base font-semibold text-[#0E1A2B] mb-4">
                Common Questions
              </h2>
              {doc.faqs.map((faq, idx) => {
                const open = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="border border-[#E5DEC9] rounded-lg overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(open ? null : idx)}
                      aria-expanded={open}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left bg-[#FAF8F4] hover:bg-[#F2EDE2] transition-colors"
                    >
                      <span className="text-sm font-semibold text-[#0E1A2B]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#7A5A1E] shrink-0 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-5 py-4 text-sm text-[#3A352E] leading-relaxed bg-white border-t border-[#E5DEC9]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </article>
      </div>
    </section>
  );
};
