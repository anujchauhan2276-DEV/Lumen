import { CategoryId, HeroSlide, Product, ProductCategoryId } from '../types/store';
import { PART1_PRODUCTS } from './catalogPart1';
import { PART2_PRODUCTS } from './catalogPart2';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  tagline: string;
  description: string;
}

export interface DepartmentHeroData {
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  featuredProductId: string;
  featuredCta: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'trending',
    label: 'Trending Items',
    tagline: 'Royal Curation · Six Highlights Per Department',
    description:
      'Six signature selections from every department across Lumen—scroll sideways through curated rows or enter any department for the complete collection.',
  },
  {
    id: 'groceries',
    label: 'Groceries',
    tagline: 'Single-Origin Pantry & Estate Provisions',
    description:
      'Cold-pressed Sicilian olive oils, estate-roasted coffees, raw apiary honeys, and aged cellar vinegars.',
  },
  {
    id: 'dairy-bakery',
    label: 'Dairy & Bakery',
    tagline: 'Morning Levain, Cultured Butter & Cellar Cheeses',
    description:
      'Stone-baked heirloom sourdoughs, 27-layer AOP butter viennoiserie, cream-top pasture milk, and cave-aged cheeses.',
  },
  {
    id: 'snacks-food',
    label: 'Snacks & Food',
    tagline: 'Fine Confections, Roasted Nuts & Tinned Delicacies',
    description:
      'Single-estate chocolate barks, black truffle Marcona almonds, hearth-baked crisps, and Galician conservas.',
  },
  {
    id: 'vegetables-fruits',
    label: 'Vegetables & Fruits',
    tagline: 'Heirloom Orchards, Coastal Citrus & Wild Foraged Greens',
    description:
      'Peak-ripeness tree figs, Etna blood oranges, vine heirloom tomatoes, and biodynamic greens picked to order.',
  },
  {
    id: 'fashion',
    label: 'Fashion',
    tagline: 'Tailored Outerwear, Fine Knitwear & Heritage Leather',
    description:
      'Double-breasted wool tailoring, 4-ply cashmere, Swiss timepieces, and Goodyear-welted footwear.',
  },
  {
    id: 'tech',
    label: 'Tech',
    tagline: 'Reference Acoustics, Optics & Machined Desk Instruments',
    description:
      'Anodized aluminum headphones, mechanical keyboards, prime rangefinders, and audiophile desk hardware.',
  },
  {
    id: 'home-kitchen',
    label: 'Home & Kitchen',
    tagline: 'Bohemian Crystal, Fine Porcelain & Heirloom Cookware',
    description:
      'Gold-rimmed bone china, fluted crystal carafes, PID pour-over kettles, and warm alabaster lighting.',
  },
  {
    id: 'beauty',
    label: 'Beauty',
    tagline: 'Royal Apothecary, Botanical Serums & Grasse Parfums',
    description:
      'Cold-pressed barrier oils, biomimetic creams, nephrite facial tools, and small-batch Eau de Parfum.',
  },
];

export const PRODUCT_CATEGORIES: ProductCategoryId[] = [
  'groceries',
  'dairy-bakery',
  'snacks-food',
  'vegetables-fruits',
  'fashion',
  'tech',
  'home-kitchen',
  'beauty',
];

export const DEPARTMENT_HEROES: Record<ProductCategoryId, DepartmentHeroData> = {
  groceries: {
    kicker: 'Lumen Pantry · Single-Estate Reserves',
    title: 'Provisions Crafted by Independent Estates',
    subtitle:
      'From 2026 Sicilian cold-pressed olive groves and Ethiopian highlands to copper-kettle marmalades and 18-year Modena casks.',
    image: '/src/assets/images/product_groceries_pantry_1796785324213.jpg',
    alt: 'Single-origin Ethiopian coffee tin, Sicilian olive oil bottle, and wildflower honey jar on limestone',
    featuredProductId: 'groc-01',
    featuredCta: 'Shop Estate Pantry Trio',
  },
  'dairy-bakery': {
    kicker: 'Lumen Boulangerie & Fromagerie',
    title: 'Hearth-Baked Levain & Cave-Aged Dairy',
    subtitle:
      '48-hour fermented sourdough boules, laminated Isigny butter pastries, and raw-milk Brie de Meaux delivered fresh.',
    image: '/src/assets/images/hero_dairy_bakery_1796786336226.jpg',
    alt: 'Crusty sourdough boule, golden croissants, Brie de Meaux wheel, and brass butter dish on dark marble',
    featuredProductId: 'db-01',
    featuredCta: 'Shop Sourdough & Brie Box',
  },
  'snacks-food': {
    kicker: 'Lumen Cellar & Confectionery',
    title: 'Curated Confections & Savory Provisions',
    subtitle:
      '72% single-origin pistachio chocolate bark, black truffle Marcona almonds, hearth crisps, and Galician tinned delicacies.',
    image: '/src/assets/images/hero_snacks_food_1796786336504.jpg',
    alt: 'Dark chocolate pistachio bark, truffle almonds, and seeded crackers in hammered brass bowls',
    featuredProductId: 'snk-01',
    featuredCta: 'Shop Cellar Tasting Hamper',
  },
  'vegetables-fruits': {
    kicker: 'Lumen Orchards · Peak Harvest',
    title: 'Heirloom Orchards & Biodynamic Fields',
    subtitle:
      'Sun-ripened Black Mission figs, volcanic Etna blood oranges, violet artichokes, and vine tomatoes gathered within 24 hours.',
    image: '/src/assets/images/hero_vegetables_fruits_1796786337171.jpg',
    alt: 'Heirloom figs, blood oranges, vine tomatoes, purple artichokes, and pomegranates on carved travertine',
    featuredProductId: 'vf-01',
    featuredCta: 'Shop Seasonal Produce Box',
  },
  fashion: {
    kicker: 'Atelier Lumen · Tailored Heritage',
    title: 'Midnight Wool, Fine Cashmere & Swiss Horology',
    subtitle:
      'Double-breasted Barathea tailoring, full-grain calfskin carryalls, Como jacquard silk, and resoleable Goodyear footwear.',
    image: '/src/assets/images/hero_royal_fashion_1796786336920.jpg',
    alt: 'Tailored midnight navy blazer, silk jacquard scarf, and dress watch on walnut valet table',
    featuredProductId: 'fash-01',
    featuredCta: 'Shop Royal Naval Blazer',
  },
  tech: {
    kicker: 'Lumen Acoustics & Optics',
    title: 'Precision Hardware Without Visual Noise',
    subtitle:
      'CNC-anodized beryllium wireless headphones, gasket-mounted 75% mechanical keyboards, and prime rangefinder cameras.',
    image: '/src/assets/images/hero_lumen_tech_1796785323709.jpg',
    alt: 'Anodized wireless headphones, matte black camera, and aluminum tablet on walnut desk',
    featuredProductId: 'tech-01',
    featuredCta: 'Shop Reference Headphones',
  },
  'home-kitchen': {
    kicker: 'Vesper & Maison Verre · Living Spaces',
    title: 'Bohemian Crystal, Porcelain & Morning Brew',
    subtitle:
      'Fluted lead-free crystal carafes, 24k gold-rimmed dinnerware, PID pour-over kettles, and solid white oak lighting.',
    image: '/src/assets/images/hero_royal_home_1796786338122.jpg',
    alt: 'Fluted crystal water carafe, gold-rimmed porcelain plates, and brass candlesticks on marble table',
    featuredProductId: 'home-01',
    featuredCta: 'Shop Imperial Dining Suite',
  },
  beauty: {
    kicker: 'Solv & Maison Verre · Apothecary',
    title: 'Botanical Formulations & Grasse Parfums',
    subtitle:
      'Cold-pressed rosehip barrier serums, biomimetic ceramide creams, nephrite facial tools, and royal amber extraits.',
    image: '/src/assets/images/hero_royal_beauty_1796786337861.jpg',
    alt: 'Faceted amber glass perfume flacon, frosted cream jar, and jade facial roller on veined marble',
    featuredProductId: 'beau-01',
    featuredCta: 'Shop Aurélia Amber Ritual',
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1-dairy',
    kicker: '01 · Dairy & Bakery',
    title: 'Morning Levain & Cellar Fromagerie',
    subtitle:
      '48-hour fermented sourdough boules, flaky AOP butter croissants, and cave-aged Brie de Meaux.',
    ctaLabel: 'Explore Dairy & Bakery',
    targetCategory: 'dairy-bakery',
    image: '/src/assets/images/hero_dairy_bakery_1796786336226.jpg',
    alt: 'Sourdough boule, flaky croissants, aged Brie wheel, and brass butter dish on dark marble',
  },
  {
    id: 'slide-2-fashion-royal',
    kicker: '02 · Royal Tailoring',
    title: 'Midnight Wool & Sovereign Timekeeping',
    subtitle:
      'Double-breasted Barathea blazers, Como jacquard silk foulards, and Swiss automatic dress watches.',
    ctaLabel: 'Explore Fashion',
    targetCategory: 'fashion',
    image: '/src/assets/images/hero_royal_fashion_1796786336920.jpg',
    alt: 'Tailored midnight navy wool blazer, silk jacquard scarf, and gold dress watch on walnut valet table',
  },
  {
    id: 'slide-3-home-royal',
    kicker: '03 · Home & Kitchen',
    title: 'Crystal Carafes & Porcelain Tableware',
    subtitle:
      'Bohemian fluted glassware, burnished gold-rim dinnerware, and brushed brass dining appointments.',
    ctaLabel: 'Explore Home & Kitchen',
    targetCategory: 'home-kitchen',
    image: '/src/assets/images/hero_royal_home_1796786338122.jpg',
    alt: 'Fluted crystal carafe, porcelain plates, and brass candlesticks on a dark marble dining table',
  },
  {
    id: 'slide-4-produce',
    kicker: '04 · Vegetables & Fruits',
    title: 'Orchard Harvest at Peak Ripeness',
    subtitle:
      'Black Mission figs, Etna blood oranges, violet artichokes, and vine-ripened heirloom tomatoes.',
    ctaLabel: 'Explore Vegetables & Fruits',
    targetCategory: 'vegetables-fruits',
    image: '/src/assets/images/hero_vegetables_fruits_1796786337171.jpg',
    alt: 'Still life of heirloom figs, blood oranges, tomatoes, artichokes, and pomegranates on carved travertine',
  },
  {
    id: 'slide-5-beauty-royal',
    kicker: '05 · Beauty & Apothecary',
    title: 'Aurélia Amber & Botanical Formulations',
    subtitle:
      'Faceted Grasse parfums, ceramide-rich ivory creams, and hand-carved nephrite facial tools.',
    ctaLabel: 'Explore Beauty',
    targetCategory: 'beauty',
    image: '/src/assets/images/hero_royal_beauty_1796786337861.jpg',
    alt: 'Amber glass Eau de Parfum flacon, frosted cream jar, and jade facial roller on veined marble',
  },
  {
    id: 'slide-6-snacks',
    kicker: '06 · Snacks & Food',
    title: 'Cellar Confections & Roasted Marcona',
    subtitle:
      '72% single-origin pistachio bark, black truffle almonds, and hearth-baked seeded sourdough crisps.',
    ctaLabel: 'Explore Snacks & Food',
    targetCategory: 'snacks-food',
    image: '/src/assets/images/hero_snacks_food_1796786336504.jpg',
    alt: 'Dark chocolate pistachio bark, truffle almonds, and seeded crackers in hammered brass bowls',
  },
  {
    id: 'slide-7-tech',
    kicker: '07 · Tech & Acoustics',
    title: 'Anodized Reference Audio & Optics',
    subtitle:
      'Beryllium wireless headphones, magnesium rangefinders, and gasket-mounted aluminum keyboards.',
    ctaLabel: 'Explore Tech',
    targetCategory: 'tech',
    image: '/src/assets/images/hero_lumen_tech_1796785323709.jpg',
    alt: 'Anodized silver wireless headphones, matte black camera, and aluminum tablet on walnut desk',
  },
  {
    id: 'slide-8-groceries',
    kicker: '08 · Groceries & Pantry',
    title: 'Quiet Precision for the Morning Ritual',
    subtitle:
      'Single-estate Sicilian olive oils, high-altitude Ethiopian coffee, and PID pour-over kettles.',
    ctaLabel: 'Explore Groceries',
    targetCategory: 'groceries',
    image: '/src/assets/images/hero_lumen_living_1796785323529.jpg',
    alt: 'Ceramic pour-over coffee maker, brushed stainless kettle, and stoneware bowls on travertine',
  },
  {
    id: 'slide-9-atelier',
    kicker: '09 · Fashion Atelier',
    title: 'Heavyweight Cashmere & Fine Leather',
    subtitle:
      '4-ply Inner Mongolian knitwear, full-grain calfskin carryalls, and enduring wardrobe staples.',
    ctaLabel: 'Explore Fashion',
    targetCategory: 'fashion',
    image: '/src/assets/images/hero_lumen_fashion_1796785324385.jpg',
    alt: 'Folded oat cashmere sweater, cognac leather tote bag, and amber perfume bottle on limestone',
  },
];

export const PRODUCTS: Product[] = [...PART1_PRODUCTS, ...PART2_PRODUCTS];
