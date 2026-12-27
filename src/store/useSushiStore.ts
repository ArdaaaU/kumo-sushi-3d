import { create } from 'zustand';
import { HERO_COMBOS, SCALE_ITEMS, type OrderLine } from '../data/menuData';

export type PackingStage = 'idle' | 'boxing' | 'bagging' | 'sealing' | 'done';

export interface ComboDiscountInfo {
  label: string;
  amount: number;
}

export interface SushiStoreState {
  preloaderDone: boolean;
  activeHeroIndex: number;
  activeThemeHex: string;
  order: OrderLine[];
  scaleItems: string[]; // array of SCALE_ITEMS ids
  cartOpen: boolean;
  packingStage: PackingStage;
  orderNumber: string;
  lastAddedTick: number;
  webglSupported: boolean;
  customerName: string;
  customerNote: string;

  setPreloaderDone: (done: boolean) => void;
  setActiveHeroIndex: (index: number) => void;
  setThemeHex: (hex: string) => void;
  setCartOpen: (open: boolean) => void;
  setWebglSupported: (ok: boolean) => void;
  setCustomerName: (name: string) => void;
  setCustomerNote: (note: string) => void;

  addLine: (line: Omit<OrderLine, 'qty'>) => void;
  updateQty: (sku: string, delta: number) => void;
  removeLine: (sku: string) => void;
  clearOrder: () => void;

  addScaleItem: (scaleItemId: string) => void;
  removeLastScaleItem: () => void;
  clearScale: () => void;
  addScaleToOrder: () => void;

  getScaleStats: () => {
    totalGrams: number;
    subtotal: number;
    discount: ComboDiscountInfo | null;
    total: number;
  };
  getTotalWeightGrams: () => number;
  getTotalPrice: () => number;
  getTotalCount: () => number;

  startPackingOrder: () => void;
  resetPacking: () => void;
}

let packingTimers: number[] = [];

function clearPackingTimers() {
  packingTimers.forEach((id) => window.clearTimeout(id));
  packingTimers = [];
}

function generateOrderNumber() {
  const num = Math.floor(1000 + Math.random() * 8999);
  return `KUMO-${num}`;
}

export const useSushiStore = create<SushiStoreState>((set, get) => ({
  preloaderDone: false,
  activeHeroIndex: 0,
  activeThemeHex: HERO_COMBOS[0].themeHex,
  order: [],
  scaleItems: ['sc-sake', 'sc-dragon'],
  cartOpen: false,
  packingStage: 'idle',
  orderNumber: 'KUMO-2048',
  lastAddedTick: 0,
  webglSupported: true,
  customerName: 'Arda Kaya',
  customerNote: 'Ekstra zencefil ve Ã§ubuk lÃ¼tfen.',

  setPreloaderDone: (done) => set({ preloaderDone: done }),
  setActiveHeroIndex: (index) => {
    const safeIdx = ((index % HERO_COMBOS.length) + HERO_COMBOS.length) % HERO_COMBOS.length;
    set({ activeHeroIndex: safeIdx, activeThemeHex: HERO_COMBOS[safeIdx].themeHex });
  },
  setThemeHex: (hex) => set({ activeThemeHex: hex }),
  setCartOpen: (open) => set({ cartOpen: open }),
  setWebglSupported: (ok) => set({ webglSupported: ok }),
  setCustomerName: (name) => set({ customerName: name }),
  setCustomerNote: (note) => set({ customerNote: note }),

  addLine: (line) =>
    set((state) => {
      const existing = state.order.find((o) => o.sku === line.sku);
      const nextOrder = existing
        ? state.order.map((o) => (o.sku === line.sku ? { ...o, qty: o.qty + 1 } : o))
        : [...state.order, { ...line, qty: 1 }];
      return { order: nextOrder, lastAddedTick: Date.now() };
    }),

  updateQty: (sku, delta) =>
    set((state) => {
      const nextOrder = state.order
        .map((o) => (o.sku === sku ? { ...o, qty: o.qty + delta } : o))
        .filter((o) => o.qty > 0);
      return { order: nextOrder };
    }),

  removeLine: (sku) =>
    set((state) => ({
      order: state.order.filter((o) => o.sku !== sku)
    })),

  clearOrder: () => set({ order: [] }),

  addScaleItem: (scaleItemId) =>
    set((state) => {
      if (state.scaleItems.length >= 8) return state;
      return { scaleItems: [...state.scaleItems, scaleItemId] };
    }),

  removeLastScaleItem: () =>
    set((state) => ({
      scaleItems: state.scaleItems.slice(0, -1)
    })),

  clearScale: () => set({ scaleItems: [] }),

  getScaleStats: () => {
    const { scaleItems } = get();
    const resolved = scaleItems
      .map((id) => SCALE_ITEMS.find((s) => s.id === id))
      .filter((x): x is (typeof SCALE_ITEMS)[number] => Boolean(x));

    const totalGrams = resolved.reduce((acc, item) => acc + item.weightGrams, 0);
    const subtotal = resolved.reduce((acc, item) => acc + item.price, 0);
    const uniqueCats = new Set(resolved.map((i) => i.category));

    let discount: ComboDiscountInfo | null = null;
    if (resolved.length >= 3 || uniqueCats.size >= 2) {
      discount = {
        label: 'Omakase Terazi Kombosu Ä°ndirimi',
        amount: resolved.length >= 4 ? 180 : 120
      };
    }

    const total = Math.max(0, subtotal - (discount?.amount ?? 0));
    return { totalGrams, subtotal, discount, total };
  },

  addScaleToOrder: () => {
    const state = get();
    if (state.scaleItems.length === 0) return;
    const stats = state.getScaleStats();
    state.addLine({
      sku: `SCALE-MIX-${state.scaleItems.length}-${stats.totalGrams}`,
      label: `Terazi SeÃ§kisi (${state.scaleItems.length} parÃ§a)`,
      subtitle: stats.discount ? `${stats.discount.label} uygulandÄ±` : 'Ã–zel tartÄ±m seÃ§kisi',
      weightGrams: stats.totalGrams,
      unitPrice: stats.total,
      category: 'combo',
      image: './images/scene-tokyo-table.png'
    });
  },

  getTotalWeightGrams: () =>
    get().order.reduce((acc, item) => acc + item.weightGrams * item.qty, 0),

  getTotalPrice: () =>
    get().order.reduce((acc, item) => acc + item.unitPrice * item.qty, 0),

  getTotalCount: () => get().order.reduce((acc, item) => acc + item.qty, 0),

  startPackingOrder: () => {
    clearPackingTimers();
    const orderNumber = generateOrderNumber();
    set({ cartOpen: false, packingStage: 'boxing', orderNumber });

    packingTimers.push(
      window.setTimeout(() => set({ packingStage: 'bagging' }), 1750),
      window.setTimeout(() => set({ packingStage: 'sealing' }), 3350),
      window.setTimeout(() => set({ packingStage: 'done' }), 4550)
    );
  },

  resetPacking: () => {
    clearPackingTimers();
    set({ packingStage: 'idle' });
  }
}));
