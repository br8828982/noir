import { Database } from '@/lib/supabase/database.types';

export type Product = Database['public']['Tables']['products']['Row'];
export type ProductWithImages = Product & {
  product_images: Database['public']['Tables']['product_images']['Row'][];
  categories: Database['public']['Tables']['categories']['Row'] | null;
};

export type Category = Database['public']['Tables']['categories']['Row'];
export type Order = Database['public']['Tables']['orders']['Row'];
export type OrderWithItems = Order & {
  order_items: Database['public']['Tables']['order_items']['Row'][];
};
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Address = Database['public']['Tables']['addresses']['Row'];

export interface CartItem {
  product: Product;
  quantity: number;
  primaryImage?: string;
}

export interface ShippingOption {
  id: string;
  label: string;
  price: number;
  description: string;
}

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'standard',
    label: 'Standard',
    price: 0,
    description: 'Complimentary Shipping (5-7 days)',
  },
  {
    id: 'express',
    label: 'Express',
    price: 1500,
    description: 'Express Shipping (2-3 days)',
  },
  {
    id: 'overnight',
    label: 'Overnight',
    price: 3500,
    description: 'Overnight Shipping (next day)',
  },
];