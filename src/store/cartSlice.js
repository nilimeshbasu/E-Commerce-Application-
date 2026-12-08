import { createSelector, createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // { product, quantity }
  promoCode: "",
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ product, quantity: 1 });
      }
    },
    updateQuantity(state, action) {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter((i) => i.product.id !== productId);
        return;
      }
      const target = state.items.find((i) => i.product.id === productId);
      if (target) {
        target.quantity = quantity;
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i.product.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
      state.promoCode = "";
    },
    applyPromoCode(state, action) {
      state.promoCode = action.payload.trim().toUpperCase();
    },
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  applyPromoCode,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectPromoCode = (state) => state.cart.promoCode;

export const selectCartSummary = createSelector(
  [selectCartItems, selectPromoCode],
  (items, promoCode) => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    let discountRate = 0;
    if (subtotal >= 150) {
      discountRate = 0.1; // 10% tier discount for orders >= $150
    }
    if (promoCode === "SAVE15") {
      discountRate = Math.max(discountRate, 0.15);
    }

    const discount = Number((subtotal * discountRate).toFixed(2));
    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = Number((taxableAmount * 0.08).toFixed(2)); // 8% tax
    const total = Number((taxableAmount + tax).toFixed(2));

    return {
      itemCount,
      subtotal: Number(subtotal.toFixed(2)),
      discount,
      tax,
      total,
    };
  }
);

export default cartSlice.reducer;