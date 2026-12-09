import { CategoryFilter, Product, ScentFamily } from '../data/catalog';

export type PageView =
  | 'home'
  | 'shop'
  | 'our-story'
  | 'about'
  | 'contact'
  | 'candle-care'
  | 'bulk-orders'
  | 'track-order'
  | 'account'
  | 'policy';

export type PolicyType = 'shipping' | 'returns' | 'privacy' | 'terms';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: string;
  giftNote?: string;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  status: 'Confirmed — Preparing in Atelier' | 'Hand-Poured & Quality Checked' | 'In Transit';
}

export interface ShopNavigationTarget {
  category?: CategoryFilter;
  scent?: ScentFamily | 'All';
}
