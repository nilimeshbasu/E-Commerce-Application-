import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";
import cartReducer from "./cartSlice";
import authReducer from "./authSlice";
import ordersReducer from "./ordersSlice";
import { analyticsMiddleware, loadPersistedState } from "./middleware";

export function createAppStore(preloadedOverride) {
  const persisted = preloadedOverride ?? loadPersistedState();

  return configureStore({
    reducer: {
      products: productsReducer,
      cart: cartReducer,
      auth: authReducer,
      orders: ordersReducer,
    },
    preloadedState: persisted
      ? {
          cart: persisted.cart,
          auth: persisted.auth,
          orders: persisted.orders,
        }
      : undefined,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(analyticsMiddleware),
  });
}

export const store = createAppStore();