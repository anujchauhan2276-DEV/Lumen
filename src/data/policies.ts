import { PolicySlug } from '../types/store';

export interface PolicyFaqItem {
  question: string;
  answer: string;
}

export interface PolicySection {
  heading: string;
  body: string;
}

export interface PolicyDocument {
  slug: PolicySlug;
  title: string;
  subtitle: string;
  updatedAt: string;
  sections: PolicySection[];
  faqs?: PolicyFaqItem[];
}

export const POLICY_DOCUMENTS: Record<PolicySlug, PolicyDocument> = {
  about: {
    slug: 'about',
    title: 'About Us',
    subtitle:
      'Lumen is a multi-category general store built around quieter, longer-lasting everyday essentials.',
    updatedAt: 'Updated December 2026',
    sections: [
      {
        heading: 'Meet the Creator · Anuj Chauhan',
        body: 'This is anuj chauhan... a young 19 year old boy passionate about softwares. anuj builds web apps, mobile apps & even desktop apps.',
      },
      {
        heading: 'Our Philosophy',
        body: 'Modern retail often mistakes volume for choice. Lumen curates a disciplined selection across Groceries, Fashion, Tech, Home & Kitchen, and Beauty—prioritizing transparent materials, repairable construction, and honest unit pricing.',
      },
      {
        heading: 'Direct Producer Partnerships',
        body: 'From single-estate olive groves in Sicily to independent acoustic engineers and textile ateliers, every item in our catalog is vetted for material provenance, packaging durability, and everyday utility.',
      },
      {
        heading: 'Portfolio Showcase Note',
        body: 'Lumen operates here as a complete client-side e-commerce storefront demonstration. Cart items and session reviews are preserved locally in your browser session.',
      },
    ],
  },
  terms: {
    slug: 'terms',
    title: 'Terms & Conditions',
    subtitle:
      'Guidelines governing browsing, pricing clarity, and order fulfillment across the Lumen storefront.',
    updatedAt: 'Effective January 2026',
    sections: [
      {
        heading: '1. Storefront Usage',
        body: 'By accessing Lumen, you agree to use the catalog, search tools, and interactive cart solely for lawful browsing and personal order simulation.',
      },
      {
        heading: '2. Product Availability & Pricing',
        body: 'All prices are listed in USD inclusive of standard packaging. Limited-harvest grocery items and small-batch apothecary releases may vary in availability based on seasonal production.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'The Lumen wordmark, visual layout, editorial copy, and curated photography are the property of Lumen Storefront Studio and may not be redistributed commercially without written consent.',
      },
    ],
  },
  faq: {
    slug: 'faq',
    title: 'Frequently Asked Questions',
    subtitle:
      'Answers on shipping timelines, session cart persistence, product care, and customer support.',
    updatedAt: 'Updated December 2026',
    sections: [
      {
        heading: 'Support Hours',
        body: 'Our specialist desk is available Monday through Saturday from 9:00 AM to 6:00 PM via WhatsApp or telephone.',
      },
    ],
    faqs: [
      {
        question: 'How does my shopping cart stay saved?',
        answer:
          'Lumen stores your cart items, selected variants, quantities, and session reviews using browser sessionStorage. Your selections remain intact as you browse categories, read policies, or refresh the tab during your session.',
      },
      {
        question: 'Do orders qualify for complimentary shipping?',
        answer:
          'Orders of $150 or more qualify for complimentary standard ground shipping. Orders under $150 ship for a flat $12 fee.',
      },
      {
        question: 'Are perishable groceries shipped separately?',
        answer:
          'Shelf-stable pantry items such as sealed coffee tins, extra virgin olive oil, honey, and ceremonial matcha are packed in recyclable molded pulp sleeves and ship alongside home goods.',
      },
      {
        question: 'When will Lumen member accounts launch?',
        answer:
          'Sign Up and Sign In accounts—including saved wishlists and cross-device order history—are marked Coming Soon in this portfolio release.',
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    subtitle:
      'Minimal data collection by design—your browsing session stays inside your browser.',
    updatedAt: 'Effective January 2026',
    sections: [
      {
        heading: 'Local Session Storage Only',
        body: 'Lumen does not transmit your cart contents, search queries, or product reviews to external tracking servers. All interactive shopping state is stored strictly in your browser sessionStorage.',
      },
      {
        heading: 'Cookies & Analytics',
        body: 'We do not deploy third-party advertising pixels or cross-site behavioral trackers.',
      },
      {
        heading: 'Contact Inquiries',
        body: 'If you reach out via our WhatsApp or telephone support channels, contact details are used exclusively to resolve your product or order inquiry.',
      },
    ],
  },
  ewaste: {
    slug: 'ewaste',
    title: 'E-waste Policy',
    subtitle:
      'Responsible lifecycle stewardship for all Lumen Tech instruments and small kitchen appliances.',
    updatedAt: 'Effective January 2026',
    sections: [
      {
        heading: 'Modular & Repairable Design',
        body: 'Lumen prioritizes hardware with replaceable earpads, standard USB-C charging, hot-swappable mechanical switches, and durable anodized aluminum enclosures that outlast glued consumer electronics.',
      },
      {
        heading: 'Certified Take-Back Program',
        body: 'Customers may return end-of-life Lumen audio devices, keyboards, cameras, or electric kettles for certified material recovery of aluminum, copper, and lithium cells—keeping heavy metals out of municipal landfills.',
      },
      {
        heading: 'Battery Safety',
        body: 'Never dispose of lithium-ion powered instruments in household waste bins. Tape terminals before shipping or dropping items at a certified municipal e-waste facility.',
      },
    ],
  },
  returns: {
    slug: 'returns',
    title: 'Cancellation & Return Policy',
    subtitle:
      'Straightforward 30-day returns on unused Fashion, Tech, and Home goods.',
    updatedAt: 'Effective January 2026',
    sections: [
      {
        heading: 'Order Cancellations',
        body: 'Orders may be cancelled without fee anytime before dispatch confirmation. Contact our support desk with your order reference number.',
      },
      {
        heading: '30-Day Return Window',
        body: 'Fashion, Tech, and Home & Kitchen items may be returned in unworn, original condition with packaging intact within 30 days of delivery.',
      },
      {
        heading: 'Groceries & Opened Apothecary',
        body: 'For hygiene and food safety reasons, opened Groceries and Beauty formulations cannot be returned unless damaged or defective upon arrival, in which case we issue an immediate replacement.',
      },
    ],
  },
};
