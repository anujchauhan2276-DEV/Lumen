import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import { CATEGORIES, DEPARTMENT_HEROES } from '../data/catalog';
import { Product, ProductCategoryId } from '../types/store';
import { ProductCard } from './ProductCard';
import { ProductMedia } from './ProductMedia';
import { ScrollDownHint } from './ScrollDownHint';

interface CategorySectionProps {
  categoryId: ProductCategoryId;
  products: Product[];
  searchQuery: string;
  onBackToTrending: () => void;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const STORY_SCRIMS = [
  'from-[#0E1A2B]/90 via-[#0E1A2B]/35 to-transparent',
  'from-[#5D1A28]/90 via-[#5D1A28]/35 to-transparent',
  'from-[#133A2A]/90 via-[#133A2A]/35 to-transparent',
  'from-[#523916]/90 via-[#523916]/35 to-transparent',
  'from-[#2D1A33]/90 via-[#2D1A33]/35 to-transparent',
  'from-[#13293D]/90 via-[#13293D]/35 to-transparent',
];

const SEASONAL_FRAME_COLORS = [
  'bg-[#6B1D2C]',
  'bg-[#133A2A]',
  'bg-[#0E1A2B]',
  'bg-[#6B4A1B]',
  'bg-[#3C1C33]',
];

function pickFour(preferred: Product[], pool: Product[], excludeIds?: Set<string>): Product[] {
  const result: Product[] = [];
  const seen = new Set<string>(excludeIds ?? []);
  for (const item of [...preferred, ...pool]) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      result.push(item);
      if (result.length === 4) break;
    }
  }
  if (result.length < 4) {
    for (const item of pool) {
      if (!result.some((r) => r.id === item.id)) {
        result.push(item);
        if (result.length === 4) break;
      }
    }
  }
  return result;
}

const DEPARTMENT_STORY_PORTRAITS: Record<ProductCategoryId, string[]> = {
  groceries: [
    '/src/assets/images/editorial/story_pantry_tea.jpg',
    '/src/assets/images/editorial/story_pantry_coffee.jpg',
    '/src/assets/images/editorial/story_pantry_olive.jpg',
    '/src/assets/images/editorial/story_pantry_salt.jpg',
    '/src/assets/images/editorial/story_pantry_balsamic.jpg',
    '/src/assets/images/editorial/story_pantry_rice.jpg',
  ],
  'dairy-bakery': [
    '/src/assets/images/editorial/story_dairy_parm.jpg',
    '/src/assets/images/editorial/story_dairy_milk.jpg',
    '/src/assets/images/editorial/story_dairy_butter.jpg',
    '/src/assets/images/editorial/story_dairy_brie.jpg',
    '/src/assets/images/editorial/story_dairy_brioche.jpg',
    '/src/assets/images/editorial/story_dairy_pain.jpg',
  ],
  'snacks-food': [
    '/src/assets/images/editorial/story_snk_bark.jpg',
    '/src/assets/images/editorial/story_snk_olives.jpg',
    '/src/assets/images/editorial/story_snk_shortbread.jpg',
    '/src/assets/images/editorial/story_snk_pecans.jpg',
    '/src/assets/images/editorial/story_snk_truffles.jpg',
    '/src/assets/images/editorial/story_snk_conserva.jpg',
  ],
  'vegetables-fruits': [
    '/src/assets/images/editorial/story_vf_figs.jpg',
    '/src/assets/images/editorial/story_vf_pomegranate.jpg',
    '/src/assets/images/editorial/story_vf_tomatoes.jpg',
    '/src/assets/images/editorial/story_vf_carrots.jpg',
    '/src/assets/images/editorial/story_vf_chanterelles.jpg',
    '/src/assets/images/editorial/story_vf_kale.jpg',
  ],
  fashion: [
    '/src/assets/images/editorial/story_fash_blazer.jpg',
    '/src/assets/images/editorial/story_fash_polo.jpg',
    '/src/assets/images/editorial/story_fash_tote.jpg',
    '/src/assets/images/editorial/story_fash_watch.jpg',
    '/src/assets/images/editorial/story_fash_boots.jpg',
    '/src/assets/images/editorial/story_fash_knit.jpg',
  ],
  tech: [
    '/src/assets/images/editorial/story_tech_hub.jpg',
    '/src/assets/images/editorial/story_tech_lens.jpg',
    '/src/assets/images/editorial/story_tech_monitor.jpg',
    '/src/assets/images/editorial/story_tech_camera.jpg',
    '/src/assets/images/editorial/story_tech_turntable.jpg',
    '/src/assets/images/editorial/story_tech_mic.jpg',
  ],
  'home-kitchen': [
    '/src/assets/images/editorial/story_home_sconce.jpg',
    '/src/assets/images/editorial/story_home_throw.jpg',
    '/src/assets/images/editorial/story_home_carafe.jpg',
    '/src/assets/images/editorial/story_home_cocotte.jpg',
    '/src/assets/images/editorial/story_home_lamp.jpg',
    '/src/assets/images/editorial/story_home_skillet.jpg',
  ],
  beauty: [
    '/src/assets/images/editorial/story_beau_hinoki.jpg',
    '/src/assets/images/editorial/story_beau_brush.jpg',
    '/src/assets/images/editorial/story_beau_serum.jpg',
    '/src/assets/images/editorial/story_beau_parfum.jpg',
    '/src/assets/images/editorial/story_beau_candle.jpg',
    '/src/assets/images/editorial/story_beau_comb.jpg',
  ],
};

const DEPARTMENT_EDITORIAL_ALT: Record<ProductCategoryId, string[]> = {
  groceries: [
    '/src/assets/images/editorial/alt_groc_pantry_closeup.jpg',
    '/src/assets/images/editorial/alt_groc_tea_top.jpg',
    '/src/assets/images/editorial/alt_groc_pasta_board.jpg',
    '/src/assets/images/editorial/alt_groc_matcha_froth.jpg',
    '/src/assets/images/studio_grocery_spices_tea_1796791999590.jpg',
    '/src/assets/images/product_matcha_tea_spices_1796788149994.jpg',
  ],
  'dairy-bakery': [
    '/src/assets/images/editorial/alt_db_cheese_slate.jpg',
    '/src/assets/images/editorial/alt_db_brioche_crumb.jpg',
    '/src/assets/images/editorial/alt_db_brie_cut.jpg',
    '/src/assets/images/editorial/alt_db_butter_paddle.jpg',
    '/src/assets/images/studio_dairy_aged_cheese_1796792000841.jpg',
    '/src/assets/images/product_bakery_brioche_yogurt_1796788149392.jpg',
  ],
  'snacks-food': [
    '/src/assets/images/editorial/alt_snk_truffle_tin.jpg',
    '/src/assets/images/editorial/alt_snk_brass_trio.jpg',
    '/src/assets/images/editorial/alt_snk_conservas_spread.jpg',
    '/src/assets/images/editorial/alt_snk_slate_nuts.jpg',
    '/src/assets/images/product_snacks_chocolate_nuts_1796787550746.jpg',
    '/src/assets/images/product_tinned_seafood_olives_1796788149627.jpg',
  ],
  'vegetables-fruits': [
    '/src/assets/images/editorial/alt_vf_fig_cross.jpg',
    '/src/assets/images/editorial/alt_vf_tomato_branch.jpg',
    '/src/assets/images/editorial/alt_vf_basket_corner.jpg',
    '/src/assets/images/editorial/alt_vf_table_still.jpg',
    '/src/assets/images/product_produce_citrus_figs_1796787550709.jpg',
    '/src/assets/images/product_produce_mushrooms_greens_1796788150203.jpg',
  ],
  fashion: [
    '/src/assets/images/editorial/alt_fash_flatlay_edge.jpg',
    '/src/assets/images/editorial/alt_fash_watch_dial.jpg',
    '/src/assets/images/editorial/alt_fash_tote_grain.jpg',
    '/src/assets/images/editorial/alt_fash_knit_table.jpg',
    '/src/assets/images/studio_fashion_eyewear_accessories_1796792000775.jpg',
    '/src/assets/images/product_fashion_watch_coat_1796787551112.jpg',
  ],
  tech: [
    '/src/assets/images/editorial/alt_tech_desk_angle.jpg',
    '/src/assets/images/editorial/alt_tech_keycaps.jpg',
    '/src/assets/images/editorial/alt_tech_turntable_corner.jpg',
    '/src/assets/images/editorial/alt_tech_mic_earbuds.jpg',
    '/src/assets/images/studio_tech_desk_rig_1796792001681.jpg',
    '/src/assets/images/product_tech_keyboard_camera_1796787549778.jpg',
  ],
  'home-kitchen': [
    '/src/assets/images/editorial/alt_home_parlor_table.jpg',
    '/src/assets/images/editorial/alt_home_cocotte_board.jpg',
    '/src/assets/images/editorial/alt_home_crystal_window.jpg',
    '/src/assets/images/editorial/alt_home_skillet_marble.jpg',
    '/src/assets/images/studio_home_linens_tableware_1796792001855.jpg',
    '/src/assets/images/product_home_crystal_lamp_1796787552157.jpg',
  ],
  beauty: [
    '/src/assets/images/editorial/alt_beau_spa_ledge.jpg',
    '/src/assets/images/editorial/alt_beau_serum_stone.jpg',
    '/src/assets/images/editorial/alt_beau_marble_vanity.jpg',
    '/src/assets/images/editorial/alt_beau_stone_tray.jpg',
    '/src/assets/images/studio_beauty_apothecary_spa_1796792002108.jpg',
    '/src/assets/images/product_beauty_candle_comb_1796789174468.jpg',
  ],
};

export const CategorySection: React.FC<CategorySectionProps> = ({
  categoryId,
  products,
  searchQuery,
  onBackToTrending,
  onSelectProduct,
  onQuickAdd,
}) => {
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const storyRailRef = useRef<HTMLDivElement | null>(null);
  const framedRailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSelectedSubcategory('All');
    setSortBy('featured');
    setHeroImgFailed(false);
  }, [categoryId]);

  const categoryMeta = CATEGORIES.find((c) => c.id === categoryId)!;
  const hero = DEPARTMENT_HEROES[categoryId];

  const allDepartmentProducts = useMemo(
    () => products.filter((p) => p.category === categoryId),
    [products, categoryId]
  );

  const categoryProducts = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    return allDepartmentProducts.filter((p) => {
      if (!trimmed) return true;
      return (
        p.name.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.subcategory.toLowerCase().includes(trimmed) ||
        p.shortDescription.toLowerCase().includes(trimmed)
      );
    });
  }, [allDepartmentProducts, searchQuery]);

  const subcategories = useMemo(() => {
    const set = new Set(allDepartmentProducts.map((p) => p.subcategory));
    return ['All', ...Array.from(set)];
  }, [allDepartmentProducts]);

  const realSubcategories = useMemo(
    () => subcategories.filter((s) => s !== 'All'),
    [subcategories]
  );

  const departmentBrands = useMemo(() => {
    const set = new Set(allDepartmentProducts.map((p) => p.brand));
    return Array.from(set);
  }, [allDepartmentProducts]);

  const marqueeEntries = useMemo(() => {
    const entries = departmentBrands.map((brand) => {
      const sample = allDepartmentProducts.find((p) => p.brand === brand);
      return {
        name: brand,
        origin: sample?.subcategory ?? categoryMeta.label,
      };
    });
    // Ensure seamless length by repeating if fewer than 5 brands
    return entries.length >= 4 ? entries : [...entries, ...entries];
  }, [departmentBrands, allDepartmentProducts, categoryMeta.label]);

  // Dynamic Tall Story Cards for this department (6 dedicated 480x800 vertical portraits)
  const departmentStories = useMemo(() => {
    const portraitPool = DEPARTMENT_STORY_PORTRAITS[categoryId];
    const stories = realSubcategories.map((sub, idx) => {
      const match =
        allDepartmentProducts.find((p) => p.subcategory === sub && p.image) ??
        allDepartmentProducts[idx % allDepartmentProducts.length];
      return {
        id: `story-${categoryId}-${sub}`,
        headline: sub,
        subline: match?.brand ?? categoryMeta.label,
        subcategory: sub,
        image: portraitPool[idx % portraitPool.length] ?? match?.image ?? hero.image,
        scrimClass: STORY_SCRIMS[idx % STORY_SCRIMS.length],
      };
    });
    // Top up to 6 story cards with signature highlights using unused portrait shots
    let padIdx = 0;
    while (stories.length < 6 && padIdx < allDepartmentProducts.length) {
      const item = allDepartmentProducts[(padIdx * 3) % allDepartmentProducts.length];
      const storySlot = stories.length;
      stories.push({
        id: `story-extra-${item.id}-${storySlot}`,
        headline: item.name,
        subline: `${item.brand} · $${item.price}`,
        subcategory: item.subcategory,
        image: portraitPool[storySlot % portraitPool.length] ?? item.image ?? hero.image,
        scrimClass: STORY_SCRIMS[(stories.length + padIdx) % STORY_SCRIMS.length],
      });
      padIdx += 1;
    }
    return stories.slice(0, 6);
  }, [realSubcategories, allDepartmentProducts, categoryId, categoryMeta.label, hero.image]);

  // 4-Column 2x2 Quadrant Cards tailored to this department (rotating pool offsets so tiles differ)
  const departmentQuadrants = useMemo(() => {
    const sub1 = realSubcategories[0] ?? categoryMeta.label;
    const sub2 = realSubcategories[1] ?? sub1;
    const sortedAsc = [...allDepartmentProducts].sort(
      (a, b) => a.price - b.price
    );
    const sortedDesc = [...allDepartmentProducts].sort(
      (a, b) => b.price - a.price
    );
    const midThreshold = sortedAsc[Math.min(7, sortedAsc.length - 1)]?.price ?? 50;

    return [
      {
        id: 'dept-quad-sub1',
        title: `New in ${sub1}`,
        items: pickFour(
          allDepartmentProducts.filter((p) => p.subcategory === sub1).reverse(),
          allDepartmentProducts.slice(6)
        ),
        onHeaderClick: () => jumpToFilter(sub1, 'featured'),
      },
      {
        id: 'dept-quad-sub2',
        title: `Curated ${sub2}`,
        items: pickFour(
          allDepartmentProducts.filter((p) => p.subcategory === sub2),
          allDepartmentProducts.slice(10)
        ),
        onHeaderClick: () => jumpToFilter(sub2, 'featured'),
      },
      {
        id: 'dept-quad-value',
        title: `${categoryMeta.label} from $${sortedAsc[0]?.price ?? 9}`,
        items: sortedAsc.slice(0, 4),
        onHeaderClick: () => jumpToFilter('All', 'price-asc'),
      },
      {
        id: 'dept-quad-reserve',
        title: `Prestige picks up to $${sortedDesc[0]?.price ?? 500}`,
        items: sortedDesc.slice(0, 4),
        onHeaderClick: () => jumpToFilter('All', 'price-desc'),
        subLabelOverride: `Under $${midThreshold}+ Reserve`,
      },
    ];
  }, [allDepartmentProducts, realSubcategories, categoryMeta.label]);

  // Color-framed horizontal 2x2 seasonal/estate cards for this department
  const framedQuadrants = useMemo(() => {
    const groups: {
      id: string;
      title: string;
      bgClass: string;
      items: Product[];
      targetSub: string;
    }[] = [];

    realSubcategories.slice(0, 4).forEach((sub, idx) => {
      groups.push({
        id: `framed-${categoryId}-${sub}`,
        title: `${sub} Collection`,
        bgClass: SEASONAL_FRAME_COLORS[idx % SEASONAL_FRAME_COLORS.length],
        items: pickFour(
          allDepartmentProducts.filter((p) => p.subcategory === sub).slice(1),
          allDepartmentProducts.slice(idx * 4)
        ),
        targetSub: sub,
      });
    });

    // Always include a "Top Rated" framed collection card as card #5
    const topRated = [...allDepartmentProducts].sort(
      (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
    );
    groups.push({
      id: `framed-${categoryId}-top-rated`,
      title: `Highest Rated ${categoryMeta.label}`,
      bgClass: SEASONAL_FRAME_COLORS[4],
      items: topRated.slice(4, 8).length === 4 ? topRated.slice(4, 8) : topRated.slice(0, 4),
      targetSub: 'All',
    });

    return groups;
  }, [realSubcategories, allDepartmentProducts, categoryId, categoryMeta.label]);

  // 1+2 Style Collage Cards for bottom of department using dedicated editorial & studio plates
  const departmentCollages = useMemo(() => {
    const altPlates = DEPARTMENT_EDITORIAL_ALT[categoryId];
    const sources =
      realSubcategories.length >= 3
        ? realSubcategories.slice(0, 3)
        : [
            ...realSubcategories,
            ...departmentBrands.slice(0, 3 - realSubcategories.length),
          ];

    return sources.slice(0, 3).map((label, idx) => {
      const subItems = allDepartmentProducts.filter(
        (p) => p.subcategory === label || p.brand === label
      );
      const trio = pickFour(subItems.reverse(), allDepartmentProducts.slice(idx * 5));
      const minPrice = Math.min(...(subItems.length ? subItems : trio).map((i) => i.price));
      const isSub = realSubcategories.includes(label);
      const mainEditorial = altPlates[(idx + 4) % altPlates.length] ?? trio[0]?.image ?? hero.image;
      const topEditorial = altPlates[idx % altPlates.length] ?? trio[1]?.image ?? hero.image;
      const bottomEditorial = trio[2]?.gallery?.[1] ?? trio[2]?.image ?? hero.image;
      return {
        id: `dept-collage-${categoryId}-${idx}`,
        title: label,
        startingPrice: `Starting from $${minPrice}`,
        mainImage: mainEditorial,
        topImage: topEditorial,
        bottomImage: bottomEditorial,
        filterSub: isSub ? label : 'All',
      };
    });
  }, [realSubcategories, departmentBrands, allDepartmentProducts, categoryId, hero.image]);

  const jumpToFilter = (sub: string, nextSort: SortOption = 'featured') => {
    setSelectedSubcategory(sub);
    setSortBy(nextSort);
    const el = document.getElementById('department-catalog-start');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollRail = (
    ref: React.RefObject<HTMLDivElement | null>,
    dir: -1 | 1
  ) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * 560, behavior: 'smooth' });
  };

  const displayedProducts = useMemo(() => {
    const subFiltered =
      selectedSubcategory === 'All'
        ? categoryProducts
        : categoryProducts.filter((p) => p.subcategory === selectedSubcategory);

    const sorted = [...subFiltered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else {
      sorted.sort((a, b) => Number(b.trending) - Number(a.trending));
    }
    return sorted;
  }, [categoryProducts, selectedSubcategory, sortBy]);

  // Full Amazon + Royal diversification when browsing full 21-item department
  const showFullDiscoveryModules = searchQuery.trim() === '';
  const useEditorialDiversity =
    selectedSubcategory === 'All' &&
    sortBy === 'featured' &&
    searchQuery.trim() === '' &&
    displayedProducts.length === 21;

  const band1Lead = displayedProducts[0];
  const band1Side = displayedProducts.slice(1, 3);
  const band2QuadLeft = displayedProducts.slice(3, 7);
  const band2QuadRight = displayedProducts.slice(7, 11);
  const band3Portraits = displayedProducts.slice(11, 15);
  const band4Bento = displayedProducts.slice(15, 21);

  return (
    <section className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-16 sm:pb-20">
      {/* Back Breadcrumb */}
      <div className="mb-3 sm:mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToTrending}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#5A554C] hover:text-[#0E1A2B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
          <span>Back to Trending Items</span>
        </button>

        <span className="text-xs font-medium text-[#7A5A1E] tabular-nums">
          {categoryMeta.label} · {displayedProducts.length} Items
        </span>
      </div>

      {/* Dedicated Photographic Hero Banner with Scroll-Down Reminder */}
      <div className="relative overflow-hidden rounded-xl bg-[#0E1A2B] border border-[#D4B06A]/55 shadow-md mb-6 sm:mb-8">
        <div className="aspect-[16/10] sm:aspect-[21/9] min-h-[215px] max-h-[440px] w-full relative">
          {!heroImgFailed ? (
            <img
              src={hero.image}
              alt={hero.alt}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#16263D] to-[#0E1A2B]" />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#08101C]/92 via-[#08101C]/45 to-black/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-2 sm:inset-4 border border-[#D4B06A]/30 rounded-lg pointer-events-none"
          />

          <div className="absolute inset-x-0 bottom-0 p-4 pb-9 sm:p-10 lg:p-12 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6">
            <div className="max-w-2xl min-w-0">
              <p className="text-[11px] sm:text-sm font-medium tracking-wider text-[#E8C988] mb-1 sm:mb-1.5">
                {hero.kicker}
              </p>
              <h1 className="font-display text-xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] text-balance">
                {hero.title}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-white/85 max-w-xl leading-relaxed hidden sm:block">
                {hero.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectProduct(hero.featuredProductId)}
              className="self-start sm:self-end inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-3 rounded-lg bg-[#FAF8F4] text-[#0E1A2B] border border-[#D4B06A] text-xs sm:text-sm font-semibold hover:bg-[#D4B06A] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{hero.featuredCta}</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
            </button>
          </div>
        </div>

        <ScrollDownHint targetId="department-houses-marquee" />
      </div>

      {/* Department Partner Houses Marquee — Flows left to right without pausing on hover */}
      <div id="department-houses-marquee" className="pb-6 sm:pb-8">
        <div className="relative bg-white border border-[#E5DEC9] rounded-xl py-3.5 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent z-10"
          />
          <div className="animate-marquee-ltr flex items-center">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="flex items-center gap-10 px-6 shrink-0"
              >
                {marqueeEntries.map((entry, idx) => (
                  <div
                    key={`${dup}-${entry.name}-${idx}`}
                    className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rotate-45 bg-[#B68D40] shrink-0"
                    />
                    <span className="font-display text-lg font-semibold text-[#0E1A2B]">
                      {entry.name}
                    </span>
                    <span className="text-xs text-[#6B6458]">
                      · {entry.origin}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {showFullDiscoveryModules && (
        <div className="space-y-8 sm:space-y-12 pb-8 sm:pb-12">
          {/* 1. Horizontally Scrollable Tall Portrait Department Story Strip */}
          <div className="relative max-w-full overflow-hidden">
            <button
              type="button"
              onClick={() => scrollRail(storyRailRef, -1)}
              aria-label={`Scroll ${categoryMeta.label} stories left`}
              className="hidden md:inline-flex items-center justify-center w-10 h-14 rounded-lg bg-white/95 border border-[#D9CEB8] text-[#0E1A2B] shadow-md hover:bg-[#D4B06A] transition-colors absolute left-2 top-1/2 -translate-y-1/2 z-20"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              ref={storyRailRef}
              className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1"
            >
              {departmentStories.map((story) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => jumpToFilter(story.subcategory, 'featured')}
                  className="group/card relative shrink-0 w-[156px] sm:w-[228px] aspect-[3/5] rounded-xl overflow-hidden bg-[#0E1A2B] border border-[#D9CEB8] text-left snap-start hover:border-[#B68D40] transition-colors"
                >
                  <img
                    src={story.image}
                    alt={story.headline}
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
                    <h2 className="font-display text-xl sm:text-[1.35rem] font-bold text-white leading-[1.15] line-clamp-2">
                      {story.headline}
                    </h2>
                    <p className="mt-1.5 text-xs text-white/85 font-medium truncate">
                      {story.subline}
                    </p>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between text-xs font-semibold text-[#F4E3BC]">
                    <span>Shop Collection</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-1" />
                  </div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollRail(storyRailRef, 1)}
              aria-label={`Scroll ${categoryMeta.label} stories right`}
              className="hidden md:inline-flex items-center justify-center w-10 h-14 rounded-lg bg-white/95 border border-[#D9CEB8] text-[#0E1A2B] shadow-md hover:bg-[#D4B06A] transition-colors absolute right-2 top-1/2 -translate-y-1/2 z-20"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* 2. 4-Column 2x2 Department Discovery Quadrants */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {departmentQuadrants.map((quad) => (
              <article
                key={quad.id}
                className="bg-white border border-[#E5DEC9] hover:border-[#B68D40] rounded-xl p-4 flex flex-col justify-between gap-3.5 transition-colors"
              >
                <button
                  type="button"
                  onClick={quad.onHeaderClick}
                  className="flex items-center justify-between gap-2 text-left text-[#0E1A2B] group/hdr"
                >
                  <h3 className="text-[15px] sm:text-base font-bold leading-snug tracking-tight group-hover/hdr:underline underline-offset-2 truncate">
                    {quad.title}
                  </h3>
                  <ChevronRight className="w-4 h-4 shrink-0 opacity-85" strokeWidth={2.2} />
                </button>

                <div className="grid grid-cols-2 gap-2.5 flex-1">
                  {quad.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectProduct(item.id)}
                      className="group/tile text-left rounded-lg overflow-hidden bg-[#FAF8F4] border border-[#EFE9DC] p-2 hover:border-[#B68D40] transition-colors flex flex-col"
                    >
                      <div className="aspect-[4/3] w-full rounded overflow-hidden bg-[#EFECE6]">
                        <ProductMedia
                          product={item}
                          className="transition-transform duration-300 group-hover/tile:scale-105"
                        />
                      </div>
                      <p className="mt-1.5 text-[11.5px] font-medium text-[#0E1A2B] line-clamp-1">
                        {item.name}
                      </p>
                      <p className="text-xs font-bold text-[#0E1A2B] tabular-nums mt-0.5">
                        ${item.price.toFixed(2)}
                      </p>
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* 3. Department Seasonal Color-Framed Horizontal 2x2 Carousel */}
          <div className="space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#7A5A1E]">
                  Explore by Aesthetic
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B]">
                  Signature {categoryMeta.label} Showcase Albums
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollRail(framedRailRef, -1)}
                  aria-label="Previous showcase albums"
                  className="w-9 h-9 rounded-lg bg-white border border-[#E5DEC9] text-[#0E1A2B] inline-flex items-center justify-center hover:border-[#B68D40]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(framedRailRef, 1)}
                  aria-label="Next showcase albums"
                  className="w-9 h-9 rounded-lg bg-white border border-[#E5DEC9] text-[#0E1A2B] inline-flex items-center justify-center hover:border-[#B68D40]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={framedRailRef}
              className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1"
            >
              {framedQuadrants.map((group) => (
                <article
                  key={group.id}
                  className={`shrink-0 w-[290px] sm:w-[325px] snap-start rounded-xl border border-[#D4B06A]/45 p-4 flex flex-col justify-between gap-3.5 shadow-sm ${group.bgClass}`}
                >
                  <button
                    type="button"
                    onClick={() => jumpToFilter(group.targetSub, 'featured')}
                    className="flex items-center justify-between gap-2 text-left text-white group/hdr"
                  >
                    <h3 className="text-[15px] sm:text-base font-bold leading-snug group-hover/hdr:underline underline-offset-2 truncate">
                      {group.title}
                    </h3>
                    <ChevronRight className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectProduct(item.id)}
                        className="group/tile text-left rounded-lg overflow-hidden bg-white p-2 hover:ring-2 hover:ring-[#D4B06A] transition-all flex flex-col"
                      >
                        <div className="aspect-[4/3] w-full rounded overflow-hidden bg-[#EFECE6]">
                          <ProductMedia
                            product={item}
                            className="transition-transform duration-300 group-hover/tile:scale-105"
                          />
                        </div>
                        <p className="mt-1.5 text-[11.5px] font-medium text-[#0E1A2B] line-clamp-1">
                          {item.name}
                        </p>
                        <p className="text-xs font-bold text-[#0E1A2B] tabular-nums mt-0.5">
                          ${item.price.toFixed(2)}
                        </p>
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 4. Circular Subcategory Medallions */}
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#7A5A1E] mb-3">
              Browse {categoryMeta.label} by Aisle
            </p>
            <div className="flex items-start gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-1">
              {subcategories.map((sub) => {
                const active = selectedSubcategory === sub;
                const sample =
                  sub === 'All'
                    ? allDepartmentProducts[0]
                    : allDepartmentProducts.find((p) => p.subcategory === sub);
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => jumpToFilter(sub, 'featured')}
                    className="group shrink-0 flex flex-col items-center text-center gap-2 w-20 sm:w-24"
                  >
                    <div
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 border-2 transition-colors bg-white ${
                        active
                          ? 'border-[#B68D40]'
                          : 'border-[#D9CEB8] group-hover:border-[#B68D40]'
                      }`}
                    >
                      <img
                        src={sample?.image ?? hero.image}
                        alt={sub}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span
                      className={`text-xs font-medium leading-tight ${
                        active
                          ? 'text-[#0E1A2B] font-semibold'
                          : 'text-[#5A554C] group-hover:text-[#0E1A2B]'
                      }`}
                    >
                      {sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Filter & Sort Toolbar */}
      <div
        id="department-catalog-start"
        className="py-5 border-y border-[#E5DEC9] mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-1.5 flex-wrap">
          {subcategories.map((sub) => {
            const active = selectedSubcategory === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubcategory(sub)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0E1A2B] text-[#FAF8F4] border border-[#0E1A2B]'
                    : 'bg-white border border-[#E5DEC9] text-[#5A554C] hover:border-[#B68D40] hover:text-[#0E1A2B]'
                }`}
              >
                {sub}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label
            htmlFor="category-sort"
            className="text-xs font-medium text-[#5A554C]"
          >
            Sort by
          </label>
          <select
            id="category-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-9 px-3 rounded-lg bg-white border border-[#E5DEC9] text-xs font-medium text-[#0E1A2B] focus:outline-none focus:border-[#B68D40]"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {displayedProducts.length === 0 ? (
        <div className="bg-white border border-[#E5DEC9] rounded-xl p-12 text-center">
          <p className="text-base font-medium text-[#0E1A2B]">
            No products matched in {categoryMeta.label}.
          </p>
          <button
            type="button"
            onClick={() => setSelectedSubcategory('All')}
            className="mt-4 px-4 py-2 rounded-lg bg-[#0E1A2B] text-white text-sm font-medium"
          >
            Show all {categoryMeta.label}
          </button>
        </div>
      ) : useEditorialDiversity ? (
        <div className="space-y-14">
          {/* BAND 1: Asymmetric Editorial Spotlight (Items 1–3) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            <article className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-xl overflow-hidden flex flex-col justify-between group hover:border-[#B68D40] transition-colors min-w-0">
              <button
                type="button"
                onClick={() => onSelectProduct(band1Lead.id)}
                className="block shrink-0 w-full bg-[#EFECE6] overflow-hidden text-left"
              >
                <div className="aspect-[16/10] w-full">
                  <ProductMedia
                    product={band1Lead}
                    className="transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </button>
              <div className="p-4 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 min-w-0">
                <div className="max-w-lg min-w-0">
                  <p className="text-xs font-semibold text-[#7A5A1E] truncate">
                    {band1Lead.brand} · {band1Lead.subcategory}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(band1Lead.id)}
                    className="text-left block mt-1 w-full"
                  >
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B] group-hover:text-[#7A5A1E] transition-colors">
                      {band1Lead.name}
                    </h2>
                  </button>
                  <p className="mt-2 text-sm text-[#5A554C] leading-relaxed">
                    {band1Lead.shortDescription}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                  <span className="text-xl font-semibold text-[#0E1A2B] tabular-nums">
                    ${band1Lead.price.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(band1Lead)}
                    className="h-10 px-4 rounded-lg bg-[#0E1A2B] text-[#FAF8F4] text-xs font-semibold hover:bg-[#192D4A] inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </article>

            <div className="lg:col-span-5 grid grid-rows-2 gap-4 sm:gap-6 min-w-0">
              {band1Side.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden grid grid-cols-12 group hover:border-[#B68D40] transition-colors min-w-0"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item.id)}
                    className="col-span-5 block w-full min-h-[140px] bg-[#EFECE6] overflow-hidden min-w-0"
                  >
                    <ProductMedia
                      product={item}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="col-span-7 min-w-0 p-3.5 sm:p-5 flex flex-col justify-between gap-2.5 sm:gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-[#7A5A1E] truncate">
                        {item.brand} · {item.subcategory}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item.id)}
                        className="text-left block mt-1"
                      >
                        <h3 className="text-base font-semibold text-[#0E1A2B] group-hover:text-[#7A5A1E] line-clamp-1">
                          {item.name}
                        </h3>
                      </button>
                      <p className="mt-1 text-xs text-[#5A554C] line-clamp-2 leading-relaxed">
                        {item.shortDescription}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#F0EAE0]">
                      <span className="text-sm font-semibold text-[#0E1A2B] tabular-nums">
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className="h-8 px-3 rounded-lg border border-[#D9CEB8] bg-[#FAF8F4] text-xs font-semibold text-[#0E1A2B] hover:bg-[#0E1A2B] hover:text-[#FAF8F4] transition-colors inline-flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* BAND 2: Side-by-Side 2x2 Framed Quartet Showcases (Items 4–11) */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#7A5A1E]">
                Department Quartet Albums
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B]">
                Curated {categoryMeta.label} Collections
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-[#E5DEC9] rounded-xl p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#0E1A2B]">
                    Signature {categoryMeta.label} Picks
                  </h3>
                  <span className="text-xs font-medium text-[#7A5A1E]">
                    4 Essential Items
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {band2QuadLeft.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#FAF8F4] border border-[#EFE9DC] rounded-lg p-3 flex flex-col justify-between gap-2 group hover:border-[#B68D40] transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item.id)}
                        className="block shrink-0 w-full rounded overflow-hidden bg-[#EFECE6]"
                      >
                        <div className="aspect-[4/3] w-full">
                          <ProductMedia
                            product={item}
                            className="transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      </button>
                      <div>
                        <p className="text-[11px] text-[#7A5A1E] truncate">
                          {item.subcategory}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item.id)}
                          className="text-left block w-full"
                        >
                          <h4 className="text-xs sm:text-sm font-semibold text-[#0E1A2B] group-hover:text-[#7A5A1E] line-clamp-1">
                            {item.name}
                          </h4>
                        </button>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-sm font-bold text-[#0E1A2B] tabular-nums">
                          ${item.price.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(item)}
                          className="text-xs font-semibold text-[#0E1A2B] hover:text-[#7A5A1E]"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#5D1A28] border border-[#D4B06A]/45 rounded-xl p-5 flex flex-col gap-4 shadow-sm">
                <div className="flex items-center justify-between text-white">
                  <h3 className="text-base font-bold">
                    Cellar &amp; House Reserve Quartet
                  </h3>
                  <span className="text-xs font-medium text-[#F4E3BC]">
                    Curated Reserve
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {band2QuadRight.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-lg p-3 flex flex-col justify-between gap-2 group hover:ring-2 hover:ring-[#D4B06A] transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item.id)}
                        className="block shrink-0 w-full rounded overflow-hidden bg-[#EFECE6]"
                      >
                        <div className="aspect-[4/3] w-full">
                          <ProductMedia
                            product={item}
                            className="transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      </button>
                      <div>
                        <p className="text-[11px] text-[#7A5A1E] truncate">
                          {item.brand}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item.id)}
                          className="text-left block w-full"
                        >
                          <h4 className="text-xs sm:text-sm font-semibold text-[#0E1A2B] group-hover:text-[#7A5A1E] line-clamp-1">
                            {item.name}
                          </h4>
                        </button>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-sm font-bold text-[#0E1A2B] tabular-nums">
                          ${item.price.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(item)}
                          className="text-xs font-semibold text-[#0E1A2B] hover:text-[#7A5A1E]"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* BAND 3: 4-Column Editorial Portrait Cards (Items 12–15) */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#7A5A1E]">
                Visual Highlights
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B]">
                Portrait Stories in {categoryMeta.label}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {band3Portraits.map((item) => (
                <article
                  key={item.id}
                  className="group rounded-xl overflow-hidden bg-[#0E1A2B] border border-[#D9CEB8] flex flex-col justify-between hover:border-[#B68D40] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item.id)}
                    className="block shrink-0 w-full bg-[#EFECE6] overflow-hidden text-left"
                  >
                    <div className="aspect-[4/3] w-full">
                      <ProductMedia
                        product={item}
                        className="transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  </button>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold text-[#E8C988] truncate">
                        {item.brand} · {item.subcategory}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item.id)}
                        className="text-left block mt-1 w-full"
                      >
                        <h3 className="font-display text-xl font-semibold text-white leading-tight line-clamp-2 group-hover:text-[#F4E3BC] transition-colors">
                          {item.name}
                        </h3>
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#D4B06A]/25">
                      <span className="text-base font-semibold text-[#F6EBD4] tabular-nums">
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#FAF8F4] text-[#0E1A2B] text-xs font-semibold hover:bg-[#D4B06A] transition-colors"
                      >
                        Quick Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* BAND 4: Department Story Split Bento Showcase (Items 16–21 — 6 items) */}
          <div className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-4 bg-[#0E1A2B] text-[#FAF8F4] p-7 sm:p-8 flex flex-col justify-between min-w-0">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#E8C988]">
                  House Provenance
                </p>
                <h2 className="font-display text-3xl font-semibold text-white mt-2 text-balance">
                  Essential {categoryMeta.label} Archive
                </h2>
                <p className="mt-3 text-sm text-[#DAD4C8] leading-relaxed">
                  {categoryMeta.description}
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#D4B06A]/30 space-y-2 text-xs text-[#C8C3B8]">
                <p>Curated Selection · {band4Bento.length} Archive Pieces</p>
                <p>Click any tile to inspect specifications and customer reviews.</p>
              </div>
            </div>

            <div className="lg:col-span-8 min-w-0 bg-[#FAF8F4] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 content-start">
              {band4Bento.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#E5DEC9] rounded-xl p-4 flex flex-col justify-between gap-3 min-w-0 hover:border-[#B68D40] transition-colors group"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item.id)}
                    className="block shrink-0 w-full rounded-lg overflow-hidden bg-[#EFECE6] border border-[#EFE9DC] text-left"
                  >
                    <div className="aspect-[4/3] w-full">
                      <ProductMedia
                        product={item}
                        className="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#7A5A1E] truncate">
                      {item.subcategory}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.id)}
                      className="text-left block mt-0.5 w-full"
                    >
                      <h3 className="text-sm font-semibold text-[#0E1A2B] group-hover:text-[#7A5A1E] line-clamp-1">
                        {item.name}
                      </h3>
                    </button>
                    <div className="mt-2 pt-2 border-t border-[#F0EAE0] flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0E1A2B] tabular-nums">
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className="text-[11px] font-semibold text-[#7A5A1E] hover:text-[#0E1A2B] hover:underline"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* BAND 5: 1+2 Style Collage Lookbook Trio for this Department */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#7A5A1E]">
                Curated {categoryMeta.label} Lookbooks
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1A2B]">
                Shop {categoryMeta.label} by Collection
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
              {departmentCollages.map((collage) => (
                <div
                  key={collage.id}
                  className="min-w-0 bg-white border border-[#E5DEC9] rounded-xl p-3.5 sm:p-4 flex flex-col justify-between gap-3.5 sm:gap-4 hover:border-[#B68D40] transition-colors"
                >
                  <div className="grid grid-cols-3 gap-2 h-40 sm:h-52">
                    <div className="col-span-2 rounded-lg overflow-hidden bg-[#EFECE6]">
                      <img
                        src={collage.mainImage}
                        alt={collage.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="col-span-1 grid grid-rows-2 gap-2">
                      <div className="rounded-lg overflow-hidden bg-[#EFECE6]">
                        <img
                          src={collage.topImage}
                          alt={`${collage.title} detail`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="rounded-lg overflow-hidden bg-[#EFECE6]">
                        <img
                          src={collage.bottomImage}
                          alt={`${collage.title} detail`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#0E1A2B] truncate">
                        {collage.title}
                      </h3>
                      <p className="text-xs text-[#6B6458] tabular-nums">
                        {collage.startingPrice}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => jumpToFilter(collage.filterSub, 'featured')}
                      className="px-3.5 sm:px-4 py-2 rounded-lg border border-[#D9CEB8] bg-[#FAF8F4] text-xs font-semibold text-[#0E1A2B] hover:bg-[#0E1A2B] hover:text-[#FAF8F4] transition-colors whitespace-nowrap shrink-0"
                    >
                      Explore Set
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Filtered / Sorted Responsive Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </section>
  );
};
