 

import { create } from 'zustand';
import { Product, CartItem } from '../types';

interface AppState {
  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setCartOpen: (isOpen: boolean) => void;

  // Wishlist
  wishlist: string[]; // List of product IDs
  toggleWishlist: (productId: string) => void;

  // Quick View Modal
  selectedProduct: Product | null;
  isQuickViewOpen: boolean;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
}

export const useStore = create<AppState>((set) => ({
  // Cart defaults
  cart: [],
  isCartOpen: false,
  addToCart: (product, quantity = 1) => set((state) => {
    const existingIndex = state.cart.findIndex(item => item.product.id === product.id);
    if (existingIndex > -1) {
      const updatedCart = [...state.cart];
      // Increment quantity
      updatedCart[existingIndex].quantity += quantity;
      return { cart: updatedCart };
    }
    return { cart: [...state.cart, { product, quantity }] };
  }),
  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(item => item.product.id !== productId)
  })),
  updateQuantity: (productId, quantity) => set((state) => ({
    cart: state.cart.map(item => 
      item.product.id === productId 
        ? { ...item, quantity: Math.max(1, quantity) } 
        : item
    )
  })),
  clearCart: () => set({ cart: [] }),
  setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),

  // Wishlist defaults
  wishlist: [],
  toggleWishlist: (productId) => set((state) => {
    const exists = state.wishlist.includes(productId);
    if (exists) {
      return { wishlist: state.wishlist.filter(id => id !== productId) };
    }
    return { wishlist: [...state.wishlist, productId] };
  }),

  // Modal defaults
  selectedProduct: null,
  isQuickViewOpen: false,
  openQuickView: (product) => set({ selectedProduct: product, isQuickViewOpen: true }),
  closeQuickView: () => set({ isQuickViewOpen: false }),
}));
