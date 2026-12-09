export type CategoryId =
  | 'trending'
  | 'groceries'
  | 'dairy-bakery'
  | 'snacks-food'
  | 'vegetables-fruits'
  | 'fashion'
  | 'tech'
  | 'home-kitchen'
  | 'beauty';

export type ProductCategoryId = Exclude<CategoryId, 'trending'>;

export type PolicySlug =
  | 'about'
  | 'terms'
  | 'faq'
  | 'privacy'
  | 'ewaste'
  | 'returns';

export interface ProductReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export type ArtworkVariant =
  | 'olive-oil'
  | 'coffee-tin'
  | 'honey-jar'
  | 'matcha-set'
  | 'spice-tin'
  | 'vinegar-bottle'
  | 'sourdough-loaf'
  | 'croissant-plate'
  | 'brie-wheel'
  | 'butter-crock'
  | 'milk-bottle'
  | 'dark-chocolate'
  | 'spiced-nuts'
  | 'cracker-box'
  | 'truffle-crisps'
  | 'heirloom-figs'
  | 'blood-orange'
  | 'pomegranate'
  | 'artichoke'
  | 'vine-tomato'
  | 'cashmere-knit'
  | 'wool-coat'
  | 'leather-loafer'
  | 'dress-watch'
  | 'silk-scarf'
  | 'studio-headphones'
  | 'mechanical-keyboard'
  | 'mirrorless-camera'
  | 'smart-speaker'
  | 'pourover-kettle'
  | 'stoneware-set'
  | 'oak-lamp'
  | 'crystal-carafe'
  | 'botanical-cleanser'
  | 'cedar-parfum'
  | 'clay-mask'
  | 'jade-roller';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategoryId;
  categoryLabel: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  trending: boolean;
  note?: string;
  image?: string;
  gallery?: string[];
  artworkId?: ArtworkVariant;
  accentTone?: string;
  shortDescription: string;
  description: string;
  variants: string[];
  defaultVariant: string;
  specs: ProductSpec[];
  rating: number;
  reviewCount: number;
  reviews: ProductReview[];
  inStock: boolean;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetCategory: CategoryId;
  image: string;
  alt: string;
}

export interface CartItem {
  productId: string;
  variant: string;
  quantity: number;
}
