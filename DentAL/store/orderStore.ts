import { create } from 'zustand';
import type { CartItem, Order, OrderStatus } from '../types';
import { MOCK_ORDERS } from '../data/mockData';

interface OrderState {
  orders: Order[];
  placeOrder: (items: CartItem[], clinicName: string, address: string) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: MOCK_ORDERS,

  placeOrder: (items, clinicName, address) => {
    const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
    const newOrder: Order = {
      id: `o${Date.now()}`,
      orderNumber: `DA-2024-${String(get().orders.length + 72).padStart(4, '0')}`,
      date: new Date().toISOString(),
      status: 'pending',
      items: items.map((i) => ({
        product: i.product,
        quantity: i.quantity,
        unitPrice: i.product.price,
      })),
      subtotal,
      shippingFee: 0,
      total: subtotal,
      shippingAddress: address,
      clinicName,
    };
    set((state) => ({ orders: [newOrder, ...state.orders] }));
    return newOrder;
  },

  updateOrderStatus: (orderId, status) => {
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId ? { ...o, status } : o
      ),
    }));
  },
}));