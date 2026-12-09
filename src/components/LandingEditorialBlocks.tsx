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
      className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-8"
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
    subline: 'Single-origin coffee & olive oils',
    category: 'groceries',
    image: '/src/assets/images/product_groceries_pantry_1796785324213.jpg',
    alt: 'Single-origin coffee tin, Sicilian olive oil bottle, and raw honey jar',
    scrimClass: 'from-[#0E1A2B]/90 via-[#0E1A2B]/35 to-transparent',
  },
  {
    id: 'story-home',
    headline: 'Royal Crystal & Oak Icons',
    subline: 'Decanters, stoneware & lighting',
    category: 'home-kitchen',
    image: '/src/assets/images/product_home_crystal_lamp_1796787552157.jpg',
    alt: 'Fluted crystal carafe, stoneware bowls, and oak linen lamp',
    scrimClass: 'from-[#3B1822]/90 via-[#3B1822]/35 to-transparent',
  },
  {
    id: 'story-tech',
    headline: 'Acoustic & Desk Hardware',
    subline: 'Keyboards, optics & audio',
    category: 'tech',
    image: '/src/assets/images/product_tech_keyboard_camera_1796787549778.jpg',
    alt: 'Mechanical keyboard, matte black camera, and laptop folio',
    scrimClass: 'from-[#102436]/90 via-[#102436]/35 to-transparent',
  },
  {
    id: 'story-dairy',
    headline: 'Fresh Levain & Normandy Dairy',
    subline: 'Cave-aged Brie & sea-salt butter',
    category: 'dairy-bakery',
    image: '/src/assets/images/product_dairy_cheese_butter_1796787550233.jpg',
    alt: 'Aged cheese wedges, butter crock, and whole pasture milk bottle',
    scrimClass: 'from-[#422D14]/90 via-[#422D14]/35 to-transparent',
  },
  {
    id: 'story-fashion',
    headline: 'Sovereign Tailoring & Watches',
    subline: 'Swiss timepieces & camel coats',
    category: 'fashion',
    image: '/src/assets/images/product_fashion_watch_coat_1796787551112.jpg',
    alt: 'Champagne dress watch, wool coat, and leather loafer',
    scrimClass: 'from-[#0E1A2B]/90 via-[#0E1A2B]/35 to-transparent',
  },
  {
    id: 'story-produce',
    headline: 'Peak Orchard & Mission Figs',
    subline: 'Blood oranges & vine tomatoes',
    category: 'vegetables-fruits',
    image: '/src/assets/images/product_produce_citrus_figs_1796787550709.jpg',
    alt: 'Etna blood oranges, Black Mission figs, and heirloom tomatoes',
    scrimClass: 'from-[#163829]/90 via-[#163829]/35 to-transparent',
  },
  {
    id: 'story-snacks',
    headline: 'Cellar Dark Chocolate & Nuts',
    subline: 'Pistachio bark & truffle almonds',
    category: 'snacks-food',
    image: '/src/assets/images/product_snacks_chocolate_nuts_1796787550746.jpg',
    alt: 'Pistachio dark chocolate bark, spiced Marcona almonds, and crisps',
    scrimClass: 'from-[#4A1C24]/90 via-[#4A1C24]/35 to-transparent',
  },
  {
    id: 'story-beauty',
    headline: 'Botanical Serums & Parfums',
    subline: 'Rosehip oils & Grasse extraits',
    category: 'beauty',
    image: '/src/assets/images/product_beauty_serum_1796785324992.jpg',
    alt: 'Amber dropper serum bottle in warm botanical light',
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
      className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-10"
    >
      <div className="relative group">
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
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1"
        >
          {VERTICAL_STORIES.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => onSelectCategory(story.category)}
              className="group/card relative shrink-0 w-[205px] sm:w-[228px] aspect-[3/5] rounded-xl overflow-hidden bg-[#0E1A2B] border border-[#D9CEB8] text-left snap-start hover:border-[#B68D40] transition-colors"
            >
              <img
                src={story.image}
                alt={story.alt}
                referrerPolicy="no-referrer"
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
    productIds: ['home-01', 'home-02', 'home-03', 'home-06'],
    customLabels: ['Porcelain Suite', 'Morning Pour-Over', 'Crystal Carafe', 'Oak Table Lamp'],
  },
  {
    id: 'quad-gifting',
    title: 'Curated gifting & icons',
    targetCategory: 'fashion',
    productIds: ['fash-04', 'beau-01', 'snk-02', 'fash-02'],
    customLabels: ['Dress Watch', 'Amber Parfum', 'Pistachio Bark', 'Leather Tote'],
  },
  {
    id: 'quad-tech',
    title: 'Save on studio & optics',
    targetCategory: 'tech',
    productIds: ['tech-01', 'tech-02', 'tech-03', 'tech-06'],
    customLabels: ['Acoustic Headphones', '75% Keyboard', '28mm Rangefinder', 'Leather Sleeve'],
  },
  {
    id: 'quad-pantry',
    title: 'Discover pantry & orchards',
    targetCategory: 'groceries',
    productIds: ['groc-01', 'db-01', 'vf-02', 'db-02'],
    customLabels: ['Estate Pantry Trio', 'Sourdough & Brie', 'Mission Figs', 'Normandy Butter'],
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
      className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-12"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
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
    title: 'Cellar confections & fruits',
    targetCategory: 'snacks-food',
    productIds: ['snk-01', 'snk-02', 'vf-02', 'vf-03'],
    frameBgClass: 'bg-[#6B1D2C]',
    headerTextClass: 'text-white',
  },
  {
    id: 'seasonal-forest',
    title: 'Morning bakery & orchards',
    targetCategory: 'dairy-bakery',
    productIds: ['db-01', 'db-02', 'vf-01', 'vf-05'],
    frameBgClass: 'bg-[#133A2A]',
    headerTextClass: 'text-white',
  },
  {
    id: 'seasonal-navy',
    title: 'Royal tailoring & watches',
    targetCategory: 'fashion',
    productIds: ['fash-01', 'fash-03', 'fash-04', 'fash-06'],
    frameBgClass: 'bg-[#0E1A2B]',
    headerTextClass: 'text-white',
  },
  {
    id: 'seasonal-bronze',
    title: 'Dining crystal & coffee',
    targetCategory: 'home-kitchen',
    productIds: ['home-01', 'home-02', 'home-03', 'home-04'],
    frameBgClass: 'bg-[#6B4A1B]',
    headerTextClass: 'text-white',
  },
  {
    id: 'seasonal-plum',
    title: 'Apothecary & espresso',
    targetCategory: 'beauty',
    productIds: ['beau-01', 'beau-02', 'groc-01', 'groc-03'],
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
      className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-12"
    >
      <div className="flex items-end justify-between gap-4 mb-4">
        <div>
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
        className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1"
      >
        {SEASONAL_FRAMED_QUADRANTS.map((group) => (
          <div
            key={group.id}
            className="shrink-0 w-[290px] sm:w-[325px] snap-start"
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
    productIds: ['groc-01', 'groc-02', 'groc-03', 'groc-05'],
    frameBgClass: 'bg-[#102920]',
    headerTextClass: 'text-white',
  },
  {
    id: 'finds-dairy',
    title: 'Bakery & fromagerie',
    targetCategory: 'dairy-bakery',
    productIds: ['db-03', 'db-04', 'db-05', 'db-06'],
    frameBgClass: 'bg-[#122D25]',
    headerTextClass: 'text-white',
  },
  {
    id: 'finds-fashion',
    title: 'Wardrobe signatures',
    targetCategory: 'fashion',
    productIds: ['fash-02', 'fash-05', 'fash-06', 'fash-07'],
    frameBgClass: 'bg-[#0E1A2B]',
    headerTextClass: 'text-white',
  },
  {
    id: 'finds-tech',
    title: 'Desk & imaging picks',
    targetCategory: 'tech',
    productIds: ['tech-01', 'tech-02', 'tech-03', 'tech-08'],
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
    productIds: ['db-02', 'snk-02', 'vf-02', 'snk-04'],
    customLabels: ['Under $20 · Butter', 'Under $25 · Chocolate', 'Under $20 · Figs', 'Under $15 · Crisps'],
  },
  {
    id: 'tier-under-100',
    title: 'Pantry & beauty under $100',
    targetCategory: 'beauty',
    productIds: ['groc-01', 'beau-02', 'snk-01', 'home-03'],
    customLabels: ['Pantry Trio · $84', 'Botanical Serum · $78', 'Cellar Hamper · $74', 'Crystal Carafe · $98'],
  },
  {
    id: 'tier-under-350',
    title: 'Signature picks under $350',
    targetCategory: 'home-kitchen',
    productIds: ['fash-02', 'tech-02', 'home-06', 'beau-01'],
    customLabels: ['Leather Tote · $295', '75% Keyboard · $189', 'Oak Lamp · $210', 'Amber Ritual · $185'],
  },
  {
    id: 'tier-reserve',
    title: 'Royal Reserve editions',
    targetCategory: 'fashion',
    productIds: ['fash-04', 'tech-03', 'fash-01', 'home-01'],
    customLabels: ['Dress Watch · $790', '28mm Camera · $1,180', 'Naval Blazer · $580', 'Dining Suite · $340'],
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
  groceries: '/src/assets/images/product_groceries_pantry_1796785324213.jpg',
  'dairy-bakery': '/src/assets/images/product_dairy_cheese_butter_1796787550233.jpg',
  'snacks-food': '/src/assets/images/product_snacks_chocolate_nuts_1796787550746.jpg',
  'vegetables-fruits': '/src/assets/images/product_produce_citrus_figs_1796787550709.jpg',
  fashion: '/src/assets/images/product_fashion_watch_coat_1796787551112.jpg',
  tech: '/src/assets/images/product_tech_keyboard_camera_1796787549778.jpg',
  'home-kitchen': '/src/assets/images/product_home_crystal_lamp_1796787552157.jpg',
  beauty: '/src/assets/images/product_beauty_serum_1796785324992.jpg',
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
      className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-12"
    >
      <div className="flex items-end justify-between mb-5">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#7A5A1E]">
            Eight Royal Departments
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B] mt-0.5">
            Shop by Department
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-5">
        {PRODUCT_CATEGORIES.map((catId) => {
          const meta = CATEGORIES.find((c) => c.id === catId)!;
          return (
            <button
              key={catId}
              type="button"
              onClick={() => onSelectCategory(catId)}
              className="group flex flex-col items-center text-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#0E1A2B] rounded-xl p-1"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 border border-[#D9CEB8] group-hover:border-[#B68D40] transition-colors bg-white shadow-xs">
                <img
                  src={MEDALLION_IMAGES[catId]}
                  alt={meta.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="text-xs sm:text-[13px] font-medium text-[#0E1A2B] group-hover:text-[#7A5A1E] transition-colors leading-tight">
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
    .slice(0, 6);

  return (
    <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-4 relative min-h-[280px] bg-[#0E1A2B]">
          <img
            src={image}
            alt={alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:absolute lg:inset-0"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#08101C]/90 via-[#08101C]/45 to-black/15"
          />
          <div className="relative z-10 h-full p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#E8C988]">
                Department Spotlight
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1.5 text-balance">
                {title}
              </h3>
              <p className="mt-2 text-sm text-white/85 leading-relaxed max-w-xs">
                {subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectCategory(categoryId)}
              className="mt-6 self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FAF8F4] text-[#0E1A2B] text-xs font-semibold hover:bg-[#D4B06A] transition-colors"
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
    title: 'The Morning Estate',
    startingPrice: 'Starting from $14',
    category: 'groceries',
    mainImage: '/src/assets/images/product_groceries_pasta_rice_1796789173581.jpg',
    topImage: '/src/assets/images/items/groc_olive_oil.jpg',
    bottomImage: '/src/assets/images/items/groc_matcha_bowl.jpg',
  },
  {
    id: 'collage-wardrobe',
    title: 'Sovereign Wardrobe',
    startingPrice: 'Starting from $95',
    category: 'fashion',
    mainImage: '/src/assets/images/product_fashion_knit_boots_1796789174495.jpg',
    topImage: '/src/assets/images/items/fash_champagne_watch.jpg',
    bottomImage: '/src/assets/images/items/fash_suede_chelsea_boots.jpg',
  },
  {
    id: 'collage-harvest',
    title: 'Orchard & Cellar Table',
    startingPrice: 'Starting from $10',
    category: 'vegetables-fruits',
    mainImage: '/src/assets/images/product_produce_mushrooms_greens_1796788150203.jpg',
    topImage: '/src/assets/images/items/vf_mission_figs.jpg',
    bottomImage: '/src/assets/images/items/snk_pistachio_bark.jpg',
  },
  {
    id: 'collage-acoustics',
    title: 'Acoustic Study & Optics',
    startingPrice: 'Starting from $78',
    category: 'tech',
    mainImage: '/src/assets/images/product_tech_turntable_speaker_1796788150252.jpg',
    topImage: '/src/assets/images/items/tech_mech_keyboard.jpg',
    bottomImage: '/src/assets/images/items/tech_anc_earbuds.jpg',
  },
  {
    id: 'collage-apothecary',
    title: 'Botanical Rituals',
    startingPrice: 'Starting from $32',
    category: 'beauty',
    mainImage: '/src/assets/images/product_beauty_candle_comb_1796789174468.jpg',
    topImage: '/src/assets/images/items/beau_aurelia_parfum.jpg',
    bottomImage: '/src/assets/images/items/beau_jade_roller.jpg',
  },
  {
    id: 'collage-fromagerie',
    title: 'Boulangerie & Cheese Room',
    startingPrice: 'Starting from $9',
    category: 'dairy-bakery',
    mainImage: '/src/assets/images/product_bakery_brioche_yogurt_1796788149392.jpg',
    topImage: '/src/assets/images/items/db_brie_wedge.jpg',
    bottomImage: '/src/assets/images/items/snk_matcha_truffles.jpg',
  },
];

export const StyleCollageAlbums: React.FC<StyleCollageAlbumsProps> = ({
  onSelectCategory,
}) => {
  return (
    <section
      aria-label="Shop by curated aesthetic"
      className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-20"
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {STYLE_COLLAGES.map((collage) => (
          <div
            key={collage.id}
            className="bg-white border border-[#E5DEC9] rounded-xl p-4 flex flex-col justify-between gap-4 hover:border-[#B68D40] transition-colors"
          >
            <div className="grid grid-cols-3 gap-2 h-52">
              <div className="col-span-2 rounded-lg overflow-hidden bg-[#EFECE6]">
                <img
                  src={collage.mainImage}
                  alt={collage.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-1 grid grid-rows-2 gap-2">
                <div className="rounded-lg overflow-hidden bg-[#EFECE6]">
                  <img
                    src={collage.topImage}
                    alt={`${collage.title} detail`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-lg overflow-hidden bg-[#EFECE6]">
                  <img
                    src={collage.bottomImage}
                    alt={`${collage.title} detail`}
                    referrerPolicy="no-referrer"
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
