export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  categoryId: string;
  price: number;
  unit: string;
  description: string;
  image: string;
  stockStatus: StockStatus;
  stockCount: number;
  sku: string;
  isFeatured: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  product: Product;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  shippingAddress: string;
  clinicName: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  clinicName: string;
  clinicAddress: string;
  taxNumber: string;
  role: 'customer' | 'admin';
}