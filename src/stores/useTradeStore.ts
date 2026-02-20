// src/stores/useTradeStore.ts
// Zustand store for active trade state (PRD 05)

import { create } from 'zustand';

export type OrderSide = 'buy' | 'sell';
export type OrderType = 'market' | 'limit' | 'stop' | 'stop_limit';
export type OrderDuration = 'day' | 'gtc' | 'ioc' | 'fok';

export interface ActiveOrder {
  id: string;
  symbol: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  price?: number;
  stopPrice?: number;
  duration: OrderDuration;
  status: 'pending' | 'filled' | 'partial' | 'cancelled' | 'rejected';
  createdAt: number;
}

interface TradeState {
  /** Currently selected symbol for trading */
  activeSymbol: string | null;
  /** Current order side (buy/sell) */
  orderSide: OrderSide;
  /** Current order type */
  orderType: OrderType;
  /** Current order duration */
  orderDuration: OrderDuration;
  /** Quantity input */
  quantity: number;
  /** Limit price input */
  limitPrice: number | null;
  /** Stop price input */
  stopPrice: number | null;
  /** Active/working orders */
  activeOrders: ActiveOrder[];
}

interface TradeActions {
  setActiveSymbol: (symbol: string) => void;
  setOrderSide: (side: OrderSide) => void;
  setOrderType: (type: OrderType) => void;
  setOrderDuration: (duration: OrderDuration) => void;
  setQuantity: (qty: number) => void;
  setLimitPrice: (price: number | null) => void;
  setStopPrice: (price: number | null) => void;
  addOrder: (order: ActiveOrder) => void;
  removeOrder: (id: string) => void;
  updateOrderStatus: (id: string, status: ActiveOrder['status']) => void;
  resetOrderForm: () => void;
}

export const useTradeStore = create<TradeState & TradeActions>()((set) => ({
  activeSymbol: null,
  orderSide: 'buy',
  orderType: 'market',
  orderDuration: 'day',
  quantity: 0,
  limitPrice: null,
  stopPrice: null,
  activeOrders: [],

  setActiveSymbol: (symbol) => set({ activeSymbol: symbol }),
  setOrderSide: (side) => set({ orderSide: side }),
  setOrderType: (type) => set({ orderType: type }),
  setOrderDuration: (duration) => set({ orderDuration: duration }),
  setQuantity: (qty) => set({ quantity: qty }),
  setLimitPrice: (price) => set({ limitPrice: price }),
  setStopPrice: (price) => set({ stopPrice: price }),

  addOrder: (order) =>
    set((s) => ({ activeOrders: [...s.activeOrders, order] })),
  removeOrder: (id) =>
    set((s) => ({ activeOrders: s.activeOrders.filter((o) => o.id !== id) })),
  updateOrderStatus: (id, status) =>
    set((s) => ({
      activeOrders: s.activeOrders.map((o) =>
        o.id === id ? { ...o, status } : o,
      ),
    })),
  resetOrderForm: () =>
    set({
      orderSide: 'buy',
      orderType: 'market',
      orderDuration: 'day',
      quantity: 0,
      limitPrice: null,
      stopPrice: null,
    }),
}));
