import React, { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, PRODUCT_CATEGORIES } from '../data/catalog';
import { CategoryId, Product, ProductCategoryId } from '../types/store';
import { ProductMedia } from './ProductMedia';

/* 1. Curated Houses Marquee — Flows continuously from LEFT to RIGHT without pausing on hover */
const CURATED_HOUSES = [
  { name: 'Atelier Lumen', origin: 'Tailoring & Leather' },
  { name: 'Opus Groves', origin: 'Sicily · 1924' },
  { name: 'Crèmerie d’Or', origin: 'Normandy Dairy' },
  { name: 'Klang Studio', origin: 'Berlin Acoustics' },
  { name: 'Vesper Home', origin: 'Table & Hearth' },
  { name: 'Maison Verre', origin: 'Grasse Parfums' },
];

export const CuratedHousesStrip: React.FC = () => {
  return (
    <section
      id="lumen-landing-content"
      aria-label="Partner houses"
      className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 pb-5 sm:pb-8"
    >
      <div className="relative bg-white border border-[#E5DEC9] rounded-xl py-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-white to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-white to-transparent z-10"
        />

        <div className="animate-marquee-ltr flex items-center">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex items-center gap-12 px-6 shrink-0"
            >
              {CURATED_HOUSES.map((house) => (
                <div
                  key={`${dupIndex}-${house.name}`}
                  className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rotate-45 bg-[#B68D40] shrink-0"
                  />
                  <span className="font-display text-lg font-semibold text-[#0E1A2B]">
                    {house.name}
                  </span>
                  <span className="text-xs text-[#6B6458]">
                    · {house.origin}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* 2. Horizontally Scrollable Tall Portrait Story Strip (Amazon Top Story Carousel Rhythm) */
interface VerticalStoryCarouselProps {
  onSelectCategory: (cat: CategoryId) => void;
}

const VERTICAL_STORIES: {
  id: string;
  headline: string;
  subline: string;
  category: ProductCategoryId;
  image: string;
  alt: string;
  scrimClass: string;
}[] = [
  {
    id: 'story-pantry',
    headline: 'Top 20+ Estate Pantry Picks',
    subline: 'Darjeeling tea, saffron & olive oils',
    category: 'groceries',
    image: '/src/assets/images/editorial/story_pantry_tea.jpg',
    alt: 'Darjeeling tea tin, smoked Spanish paprika crock, and vanilla beans',
    scrimClass: 'from-[#0E1A2B]/90 via-[#0E1A2B]/35 to-transparent',
  },
  {
    id: 'story-home',
    headline: 'Royal Lighting & Belgian Linen',
    subline: 'Alabaster sconces, throws & brass',
    category: 'home-kitchen',
    image: '/src/assets/images/editorial/story_home_sconce.jpg',
    alt: 'Fluted Spanish alabaster wall sconce over draped baby alpaca throw',
    scrimClass: 'from-[#3B1822]/90 via-[#3B1822]/35 to-transparent',
  },
  {
    id: 'story-tech',
    headline: 'Acoustic & Desk Hardware',
    subline: 'Thunderbolt hubs, optics & audio',
    category: 'tech',
    image: '/src/assets/images/editorial/story_tech_hub.jpg',
    alt: 'Anodized Thunderbolt 4 workstation hub beside precision prime lens',
    scrimClass: 'from-[#102436]/90 via-[#102436]/35 to-transparent',
  },
  {
    id: 'story-dairy',
    headline: 'Aged Parmigiano & Normandy Dairy',
    subline: '24-month wedges & clotted cream',
    category: 'dairy-bakery',
    image: '/src/assets/images/editorial/story_dairy_parm.jpg',
    alt: 'Aged Parmigiano Reggiano wheel wedge beside Comté on black slate',
    scrimClass: 'from-[#422D14]/90 via-[#422D14]/35 to-transparent',
  },
  {
    id: 'story-fashion',
    headline: 'Sovereign Tailoring & Knitwear',
    subline: 'Silk polos, blazers & bridle belts',
    category: 'fashion',
    image: '/src/assets/images/editorial/story_fash_polo.jpg',
    alt: 'Midnight silk-knit polo beside tortoiseshell browline eyewear',
    scrimClass: 'from-[#0E1A2B]/90 via-[#0E1A2B]/35 to-transparent',
  },
  {
    id: 'story-produce',
    headline: 'Peak Orchard & Mission Figs',
    subline: 'Blood oranges & vine tomatoes',
    category: 'vegetables-fruits',
    image: '/src/assets/images/editorial/story_vf_figs.jpg',
    alt: 'Freshly halved Black Mission figs with ruby flesh on stone',
    scrimClass: 'from-[#163829]/90 via-[#163829]/35 to-transparent',
  },
  {
    id: 'story-snacks',
    headline: 'Cellar Dark Chocolate & Nuts',
    subline: 'Pistachio bark & truffle almonds',
    category: 'snacks-food',
    image: '/src/assets/images/editorial/story_snk_bark.jpg',
    alt: '72% dark chocolate bark studded with Sicilian pistachios',
    scrimClass: 'from-[#4A1C24]/90 via-[#4A1C24]/35 to-transparent',
  },
  {
    id: 'story-beauty',
    headline: 'Botanical Apothecary & Spa',
    subline: 'Hinoki washes & vitamin C drops',
    category: 'beauty',
    image: '/src/assets/images/editorial/story_beau_hinoki.jpg',
    alt: 'Hinoki cypress wash and botanical vitamin C serum in warm spa light',
    scrimClass: 'from-[#2A2018]/90 via-[#2A2018]/35 to-transparent',
  },
];

export const VerticalStoryCarousel: React.FC<VerticalStoryCarouselProps> = ({
  onSelectCategory,
}) => {
  const railRef = useRef<HTMLDivElement | null>(null);

  const scrollByAmount = (direction: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: direction * 520,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-label="Featured department stories"
      className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 pb-8 sm:pb-10"
    >
      <div className="relative group max-w-full overflow-hidden">
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll stories left"
          className="hidden md:inline-flex items-center justify-center w-10 h-14 rounded-lg bg-white/95 border border-[#D9CEB8] text-[#0E1A2B] shadow-md hover:bg-[#D4B06A] transition-colors absolute left-2 top-1/2 -translate-y-1/2 z-20"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2} />
        </button>

        <div
          ref={railRef}
          className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1"
        >
          {VERTICAL_STORIES.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => onSelectCategory(story.category)}
              className="group/card relative shrink-0 w-[156px] sm:w-[228px] aspect-[3/5] rounded-xl overflow-hidden bg-[#0E1A2B] border border-[#D9CEB8] text-left snap-start hover:border-[#B68D40] transition-colors"
            >
              <img
                src={story.image}
                alt={story.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-b ${story.scrimClass}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#08101C]/85 to-transparent"
              />

              <div className="absolute inset-x-0 top-0 p-4 sm:p-5">
                <h3 className="font-display text-xl sm:text-[1.4rem] font-bold text-white leading-[1.12] drop-shadow-xs">
                  {story.headline}
                </h3>
                <p className="mt-1.5 text-xs text-white/85 font-medium">
                  {story.subline}
                </p>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between text-xs font-semibold text-[#F4E3BC]">
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-1" />
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll stories right"
          className="hidden md:inline-flex items-center justify-center w-10 h-14 rounded-lg bg-white/95 border border-[#D9CEB8] text-[#0E1A2B] shadow-md hover:bg-[#D4B06A] transition-colors absolute right-2 top-1/2 -translate-y-1/2 z-20"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={2} />
        </button>
      </div>
    </section>
  );
};

/* Helper for 2x2 Quadrant Grid Card */
interface QuadrantGroupConfig {
  id: string;
  title: string;
  targetCategory: CategoryId;
  productIds: [string, string, string, string];
  customLabels?: [string, string, string, string];
  frameBgClass?: string;
  headerTextClass?: string;
  innerTileStyle?: 'clean' | 'tinted';
  showPrices?: boolean;
}

const QuadrantCard: React.FC<{
  group: QuadrantGroupConfig;
  products: Product[];
  onSelectCategory: (cat: CategoryId) => void;
  onSelectProduct: (productId: string) => void;
}> = ({ group, products, onSelectCategory, onSelectProduct }) => {
  const resolvedItems = group.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const isFramed = Boolean(group.frameBgClass);

  return (
    <article
      className={`rounded-xl border p-4 flex flex-col justify-between gap-3.5 transition-colors ${
        group.frameBgClass
          ? `${group.frameBgClass} border-[#D4B06A]/40 shadow-sm`
          : 'bg-white border-[#E5DEC9] hover:border-[#B68D40]'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelectCategory(group.targetCategory)}
        className={`flex items-center justify-between gap-2 text-left group/hdr ${
          group.headerTextClass ?? 'text-[#0E1A2B]'
        }`}
      >
        <h3 className="text-[15px] sm:text-base font-bold leading-snug tracking-tight group-hover/hdr:underline underline-offset-2">
          {group.title}
        </h3>
        <ChevronRight className="w-4 h-4 shrink-0 opacity-85" strokeWidth={2.2} />
      </button>

      <div className="grid grid-cols-2 gap-2.5 flex-1">
        {resolvedItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectProduct(item.id)}
            className={`group/tile text-left rounded-lg overflow-hidden flex flex-col transition-all ${
              isFramed
                ? 'bg-white p-2 hover:ring-2 hover:ring-[#D4B06A]'
                : 'bg-[#FAF8F4] border border-[#EFE9DC] p-2 hover:border-[#B68D40]'
            }`}
          >
            <div className="aspect-[4/3] w-full rounded overflow-hidden bg-[#EFECE6]">
              <ProductMedia
                product={item}
                className="transition-transform duration-300 group-hover/tile:scale-105"
              />
            </div>
            <p className="mt-1.5 text-[11.5px] font-medium text-[#0E1A2B] line-clamp-1">
              {group.customLabels?.[idx] ?? item.name}
            </p>
            {(group.showPrices ?? true) && (
              <p className="text-xs font-bold text-[#0E1A2B] tabular-nums mt-0.5">
                ${item.price.toFixed(2)}
              </p>
            )}
          </button>
        ))}
      </div>
    </article>
  );
};

/* 3. 4-Column 2x2 Quadrant Discovery Row */
interface QuadrantShowcaseRowProps {
  products: Product[];
  onSelectCategory: (cat: CategoryId) => void;
  onSelectProduct: (productId: string) => void;
}

const DISCOVERY_QUADRANTS: QuadrantGroupConfig[] = [
  {
    id: 'quad-home',
    title: 'New arrivals home & kitchen',
    targetCategory: 'home-kitchen',
    productIds: ['home-10', 'home-13', 'home-19', 'home-20'],
    customLabels: ['Belgian Linen Cloth', 'Burgundy Stems', 'Alabaster Sconce', 'Alpaca Throw'],
  },
  {
    id: 'quad-gifting',
    title: 'Curated gifting & apothecary',
    targetCategory: 'beauty',
    productIds: ['beau-04', 'beau-08', 'fash-17', 'beau-14'],
    customLabels: ['Oud Solstice', 'Hinoki Hand Wash', 'Browline Frames', 'Fig Candle'],
  },
  {
    id: 'quad-tech',
    title: 'Studio hardware & optics',
    targetCategory: 'tech',
    productIds: ['tech-09', 'tech-16', 'tech-20', 'tech-18'],
    customLabels: ['35mm f/1.4 Prime', 'Walnut Turntable', 'Thunderbolt 4 Hub', 'Carbon Tripod'],
  },
  {
    id: 'quad-pantry',
    title: 'Estate cheese, tea & pantry',
    targetCategory: 'groceries',
    productIds: ['groc-11', 'db-07', 'groc-12', 'db-08'],
    customLabels: ['Darjeeling Flush', '24M Parmigiano', 'Spanish Pimentón', 'Alpine Comté'],
  },
];

export const QuadrantShowcaseRow: React.FC<QuadrantShowcaseRowProps> = ({
  products,
  onSelectCategory,
  onSelectProduct,
}) => {
  return (
    <section
      aria-label="Department quick quadrants"
      className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 pb-8 sm:pb-12"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {DISCOVERY_QUADRANTS.map((group) => (
          <QuadrantCard
            key={group.id}
            group={group}
            products={products}
            onSelectCategory={onSelectCategory}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>
    </section>
  );
};

/* 4. Seasonal Color-Framed Horizontal 2x2 Carousel */
const SEASONAL_FRAMED_QUADRANTS: QuadrantGroupConfig[] = [
  {
    id: 'seasonal-crimson',
    title: 'Cellar confections & orchards',
    targetCategory: 'snacks-food',
    productIds: ['snk-09', 'snk-13', 'vf-06', 'vf-18'],
    frameBgClass: 'bg-[#6B1D2C]',
    headerTextClass: 'text-white',
  },
  {
    id: 'seasonal-forest',
    title: 'Morning bakery & market',
    targetCategory: 'dairy-bakery',
    productIds: ['db-11', 'db-20', 'vf-09', 'vf-15'],
    frameBgClass: 'bg-[#133A2A]',
    headerTextClass: 'text-white',
  },
  {
    id: 'seasonal-navy',
    title: 'Tailoring & everyday leather',
    targetCategory: 'fashion',
    productIds: ['fash-12', 'fash-16', 'fash-18', 'fash-21'],
    frameBgClass: 'bg-[#0E1A2B]',
    headerTextClass: 'text-white',
  },
  {
    id: 'seasonal-bronze',
    title: 'Dining hearth & stoneware',
    targetCategory: 'home-kitchen',
    productIds: ['home-07', 'home-08', 'home-09', 'home-15'],
    frameBgClass: 'bg-[#6B4A1B]',
    headerTextClass: 'text-white',
  },
  {
    id: 'seasonal-plum',
    title: 'Apothecary & rare spices',
    targetCategory: 'beauty',
    productIds: ['beau-09', 'beau-21', 'groc-08', 'groc-14'],
    frameBgClass: 'bg-[#3C1C33]',
    headerTextClass: 'text-white',
  },
];

export const SeasonalFramedQuadrantCarousel: React.FC<QuadrantShowcaseRowProps> = ({
  products,
  onSelectCategory,
  onSelectProduct,
}) => {
  const railRef = useRef<HTMLDivElement | null>(null);

  const scrollRail = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 640, behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Seasonal framed showcases"
      className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 pb-8 sm:pb-12"
    >
      <div className="flex items-end justify-between gap-4 mb-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wider text-[#7A5A1E]">
            Seasonal Editions
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B]">
            Royal Curated Collections Are Here
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollRail(-1)}
            aria-label="Previous seasonal collections"
            className="w-9 h-9 rounded-lg bg-white border border-[#E5DEC9] text-[#0E1A2B] inline-flex items-center justify-center hover:border-[#B68D40]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail(1)}
            aria-label="Next seasonal collections"
            className="w-9 h-9 rounded-lg bg-white border border-[#E5DEC9] text-[#0E1A2B] inline-flex items-center justify-center hover:border-[#B68D40]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1"
      >
        {SEASONAL_FRAMED_QUADRANTS.map((group) => (
          <div
            key={group.id}
            className="shrink-0 w-[260px] sm:w-[325px] snap-start"
          >
            <QuadrantCard
              group={group}
              products={products}
              onSelectCategory={onSelectCategory}
              onSelectProduct={onSelectProduct}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

/* 5. Dark-Framed 4-Card Row ("Curated Finds for Everyone") */
const DARK_FRAMED_QUADRANTS: QuadrantGroupConfig[] = [
  {
    id: 'finds-pantry',
    title: 'Pantry & orchard staples',
    targetCategory: 'groceries',
    productIds: ['groc-04', 'groc-09', 'groc-10', 'groc-15'],
    frameBgClass: 'bg-[#102920]',
    headerTextClass: 'text-white',
  },
  {
    id: 'finds-dairy',
    title: 'Bakery & fromagerie',
    targetCategory: 'dairy-bakery',
    productIds: ['db-05', 'db-09', 'db-13', 'db-14'],
    frameBgClass: 'bg-[#122D25]',
    headerTextClass: 'text-white',
  },
  {
    id: 'finds-fashion',
    title: 'Wardrobe signatures',
    targetCategory: 'fashion',
    productIds: ['fash-05', 'fash-07', 'fash-11', 'fash-14'],
    frameBgClass: 'bg-[#0E1A2B]',
    headerTextClass: 'text-white',
  },
  {
    id: 'finds-tech',
    title: 'Desk & acoustic picks',
    targetCategory: 'tech',
    productIds: ['tech-04', 'tech-07', 'tech-08', 'tech-21'],
    frameBgClass: 'bg-[#13293D]',
    headerTextClass: 'text-white',
  },
];

export const RoyalDarkQuadrantRow: React.FC<QuadrantShowcaseRowProps> = ({
  products,
  onSelectCategory,
  onSelectProduct,
}) => {
  return (
    <section
      aria-label="Finds for everyone"
      className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-14"
    >
      <div className="mb-4">
        <p className="text-xs font-semibold tracking-wider text-[#7A5A1E]">
          Everyday Distinction
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B]">
          Curated Finds for Every Table &amp; Study
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {DARK_FRAMED_QUADRANTS.map((group) => (
          <QuadrantCard
            key={group.id}
            group={group}
            products={products}
            onSelectCategory={onSelectCategory}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>
    </section>
  );
};

/* 6. "Premium Picks by Price" 4-Column Ivory Quadrant Row */
const PRICE_TIER_QUADRANTS: QuadrantGroupConfig[] = [
  {
    id: 'tier-under-25',
    title: 'Under $25 essentials',
    targetCategory: 'snacks-food',
    productIds: ['snk-06', 'snk-16', 'vf-04', 'groc-20'],
    customLabels: ['Under $20 · Olives', 'Under $20 · Pecans', 'Under $20 · Artichokes', 'Under $15 · Lentils'],
  },
  {
    id: 'tier-under-100',
    title: 'Pantry & beauty under $100',
    targetCategory: 'beauty',
    productIds: ['groc-06', 'beau-06', 'snk-18', 'home-21'],
    customLabels: ['Modena Balsamic · $68', 'Jade Roller · $58', 'Matcha Truffles · $29', 'Coffee Scale · $89'],
  },
  {
    id: 'tier-under-350',
    title: 'Signature picks under $350',
    targetCategory: 'home-kitchen',
    productIds: ['fash-10', 'tech-15', 'home-12', 'beau-19'],
    customLabels: ['Chelsea Boot · $320', '2TB Shuttle SSD · $210', 'Walnut Board · $145', 'Saffron Extrait · $160'],
  },
  {
    id: 'tier-reserve',
    title: 'Royal Reserve editions',
    targetCategory: 'fashion',
    productIds: ['fash-20', 'tech-05', 'fash-01', 'home-14'],
    customLabels: ['Camel Jacket · $620', 'Desktop DAC · $295', 'Naval Blazer · $580', 'Burr Grinder · $280'],
  },
];

export const PriceTierQuadrantRow: React.FC<QuadrantShowcaseRowProps> = ({
  products,
  onSelectCategory,
  onSelectProduct,
}) => {
  return (
    <section
      aria-label="Shop by price tier"
      className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-14"
    >
      <div className="mb-4">
        <p className="text-xs font-semibold tracking-wider text-[#7A5A1E]">
          Shop by Price Tier
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B]">
          Premium Picks by Price
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {PRICE_TIER_QUADRANTS.map((group) => (
          <QuadrantCard
            key={group.id}
            group={group}
            products={products}
            onSelectCategory={onSelectCategory}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>
    </section>
  );
};

/* 7. Circular Department Medallions */
const MEDALLION_IMAGES: Record<ProductCategoryId, string> = {
  groceries: '/src/assets/images/editorial/alt_groc_pantry_closeup.jpg',
  'dairy-bakery': '/src/assets/images/editorial/alt_db_butter_paddle.jpg',
  'snacks-food': '/src/assets/images/editorial/alt_snk_brass_trio.jpg',
  'vegetables-fruits': '/src/assets/images/editorial/alt_vf_fig_cross.jpg',
  fashion: '/src/assets/images/editorial/alt_fash_watch_dial.jpg',
  tech: '/src/assets/images/editorial/alt_tech_keycaps.jpg',
  'home-kitchen': '/src/assets/images/editorial/alt_home_cocotte_board.jpg',
  beauty: '/src/assets/images/editorial/alt_beau_marble_vanity.jpg',
};

interface DepartmentMedallionsProps {
  onSelectCategory: (cat: CategoryId) => void;
}

export const DepartmentMedallions: React.FC<DepartmentMedallionsProps> = ({
  onSelectCategory,
}) => {
  return (
    <section
      aria-label="Browse departments visually"
      className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 pb-8 sm:pb-12"
    >
      <div className="flex items-end justify-between mb-4 sm:mb-5">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#7A5A1E]">
            Eight Royal Departments
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B] mt-0.5">
            Shop by Department
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-5">
        {PRODUCT_CATEGORIES.map((catId) => {
          const meta = CATEGORIES.find((c) => c.id === catId)!;
          return (
            <button
              key={catId}
              type="button"
              onClick={() => onSelectCategory(catId)}
              className="group min-w-0 flex flex-col items-center text-center gap-1.5 sm:gap-2.5 focus-visible:outline-2 focus-visible:outline-[#0E1A2B] rounded-xl p-0.5 sm:p-1"
            >
              <div className="w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full p-0.5 sm:p-1 border border-[#D9CEB8] group-hover:border-[#B68D40] transition-colors bg-white shadow-xs shrink-0">
                <img
                  src={MEDALLION_IMAGES[catId]}
                  alt={meta.label}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="text-[11px] sm:text-[13px] font-medium text-[#0E1A2B] group-hover:text-[#7A5A1E] transition-colors leading-tight line-clamp-2 w-full">
                {meta.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

/* 8. Split Department Showcase Module */
interface DepartmentSplitShowcaseProps {
  categoryId: ProductCategoryId;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  products: Product[];
  onSelectCategory: (cat: CategoryId) => void;
  onSelectProduct: (productId: string) => void;
}

export const DepartmentSplitShowcase: React.FC<DepartmentSplitShowcaseProps> = ({
  categoryId,
  title,
  subtitle,
  image,
  alt,
  products,
  onSelectCategory,
  onSelectProduct,
}) => {
  const showcaseItems = products
    .filter((p) => p.category === categoryId)
    .slice(6, 12);

  return (
    <section className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 pb-8 sm:pb-12">
      <div className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-4 relative h-[260px] sm:h-[300px] lg:h-auto bg-[#0E1A2B] min-w-0 flex flex-col justify-between">
          <img
            src={image}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#08101C]/95 via-[#08101C]/50 to-black/20"
          />
          <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#E8C988]">
                Department Spotlight
              </p>
              <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-white mt-1 text-balance leading-tight">
                {title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-white/85 leading-relaxed max-w-xs line-clamp-3 sm:line-clamp-none">
                {subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectCategory(categoryId)}
              className="mt-4 self-start inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FAF8F4] text-[#0E1A2B] text-xs font-semibold hover:bg-[#D4B06A] transition-colors"
            >
              <span>Explore All 21</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 min-w-0 bg-[#FAF8F4] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 content-start">
          {showcaseItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProduct(item.id)}
              className="bg-white border border-[#E5DEC9] rounded-xl p-4 text-left flex flex-col justify-between gap-3 min-w-0 hover:border-[#B68D40] transition-colors group"
            >
              <div className="aspect-[4/3] w-full shrink-0 rounded-lg overflow-hidden bg-[#EFECE6] border border-[#EFE9DC]">
                <ProductMedia
                  product={item}
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="min-w-0 w-full">
                <p className="text-[11px] font-medium text-[#7A5A1E] truncate">
                  {item.subcategory}
                </p>
                <h4 className="mt-0.5 text-sm font-semibold text-[#0E1A2B] group-hover:text-[#7A5A1E] transition-colors line-clamp-1">
                  {item.name}
                </h4>
                <p className="mt-1 text-xs font-semibold text-[#5A554C] tabular-nums">
                  From ${item.price.toFixed(2)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

/* 9. Multi-Photo 1+2 Style Collage Albums — 6 Thematic Albums (2 rows of 3) */
interface StyleCollageAlbumsProps {
  onSelectCategory: (cat: CategoryId) => void;
}

const STYLE_COLLAGES: {
  id: string;
  title: string;
  startingPrice: string;
  category: ProductCategoryId;
  mainImage: string;
  topImage: string;
  bottomImage: string;
}[] = [
  {
    id: 'collage-pantry',
    title: 'Spices, Tea & Pantry Craft',
    startingPrice: 'Starting from $14',
    category: 'groceries',
    mainImage: '/src/assets/images/studio_grocery_spices_tea_1796791999590.jpg',
    topImage: '/src/assets/images/items/groc_tea_paprika_pair.jpg',
    bottomImage: '/src/assets/images/items/groc_salt_scoop_macro.jpg',
  },
  {
    id: 'collage-wardrobe',
    title: 'Atelier Eyewear & Leather',
    startingPrice: 'Starting from $95',
    category: 'fashion',
    mainImage: '/src/assets/images/studio_fashion_eyewear_accessories_1796792000775.jpg',
    topImage: '/src/assets/images/items/fash_belt_buckle_closeup.jpg',
    bottomImage: '/src/assets/images/editorial/alt_fash_tote_grain.jpg',
  },
  {
    id: 'collage-home-hearth',
    title: 'Belgian Linen & Table Brass',
    startingPrice: 'Starting from $68',
    category: 'home-kitchen',
    mainImage: '/src/assets/images/studio_home_linens_tableware_1796792001855.jpg',
    topImage: '/src/assets/images/items/home_brass_pepper_mill.jpg',
    bottomImage: '/src/assets/images/items/home_oil_cruet_brass.jpg',
  },
  {
    id: 'collage-acoustics',
    title: 'Workstation Optics & Power',
    startingPrice: 'Starting from $78',
    category: 'tech',
    mainImage: '/src/assets/images/studio_tech_desk_rig_1796792001681.jpg',
    topImage: '/src/assets/images/editorial/alt_tech_desk_angle.jpg',
    bottomImage: '/src/assets/images/items/tech_brass_weight.jpg',
  },
  {
    id: 'collage-apothecary',
    title: 'Nordic Bath & Rituals',
    startingPrice: 'Starting from $32',
    category: 'beauty',
    mainImage: '/src/assets/images/studio_beauty_apothecary_spa_1796792002108.jpg',
    topImage: '/src/assets/images/items/beau_dry_brush.jpg',
    bottomImage: '/src/assets/images/items/beau_waffle_towel.jpg',
  },
  {
    id: 'collage-fromagerie',
    title: 'Fromagerie & Pasture Dairy',
    startingPrice: 'Starting from $9',
    category: 'dairy-bakery',
    mainImage: '/src/assets/images/studio_dairy_aged_cheese_1796792000841.jpg',
    topImage: '/src/assets/images/editorial/alt_db_cheese_slate.jpg',
    bottomImage: '/src/assets/images/items/db_cheese_cleaver_detail.jpg',
  },
];

export const StyleCollageAlbums: React.FC<StyleCollageAlbumsProps> = ({
  onSelectCategory,
}) => {
  return (
    <section
      aria-label="Shop by curated aesthetic"
      className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 pb-14 sm:pb-20"
    >
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#7A5A1E]">
            Six Curated Lookbooks
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B] mt-0.5">
            The Better Way to Shop by Style
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
        {STYLE_COLLAGES.map((collage) => (
          <div
            key={collage.id}
            className="bg-white border border-[#E5DEC9] rounded-xl p-4 flex flex-col justify-between gap-4 hover:border-[#B68D40] transition-colors min-w-0"
          >
            <div className="grid grid-cols-3 gap-2 h-44 sm:h-52">
              <div className="col-span-2 rounded-lg overflow-hidden bg-[#EFECE6]">
                <img
                  src={collage.mainImage}
                  alt={collage.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-1 grid grid-rows-2 gap-2">
                <div className="rounded-lg overflow-hidden bg-[#EFECE6]">
                  <img
                    src={collage.topImage}
                    alt={`${collage.title} detail`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-lg overflow-hidden bg-[#EFECE6]">
                  <img
                    src={collage.bottomImage}
                    alt={`${collage.title} detail`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0E1A2B]">
                  {collage.title}
                </h3>
                <p className="text-xs text-[#6B6458] tabular-nums">
                  {collage.startingPrice}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCategory(collage.category)}
                className="px-4 py-2 rounded-lg border border-[#D9CEB8] bg-[#FAF8F4] text-xs font-semibold text-[#0E1A2B] hover:bg-[#0E1A2B] hover:text-[#FAF8F4] transition-colors whitespace-nowrap"
              >
                Shop All
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
