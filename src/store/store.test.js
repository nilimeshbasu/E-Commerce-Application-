import { describe, expect, it, vi } from "vitest";
import { createAppStore } from "./store";
import {
  fetchProducts,
  selectFilteredProducts,
  setSearchQuery,
} from "./productsSlice";
import { addToCart, selectCartSummary, updateQuantity } from "./cartSlice";
import { loginSuccess } from "./authSlice";
import { placeOrderAsync } from "./ordersSlice";

describe("Assignment 12 Redux Toolkit Store", () => {
  it("handles async product fetching, memoized search filtering, cart pricing, auth, and checkout", async () => {
    const mockProducts = [
      {
        id: 101,
        title: "Wireless Mechanical Keyboard",
        price: 120,
        category: "electronics",
        description: "Tactile switches",
        image: "https://example.com/kb.png",
        rating: { rate: 4.8, count: 50 },
      },
      {
        id: 102,
        title: "Cotton Hoodie",
        price: 50,
        category: "men's clothing",
        description: "Soft fleece",
        image: "https://example.com/hoodie.png",
        rating: { rate: 4.2, count: 30 },
      },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockProducts,
      })
    );

    const store = createAppStore({});
    await store.dispatch(fetchProducts({}));

    expect(store.getState().products.status).toBe("succeeded");
    expect(selectFilteredProducts(store.getState())).toHaveLength(2);

    store.dispatch(setSearchQuery("Keyboard"));
    const searched = selectFilteredProducts(store.getState());
    expect(searched).toHaveLength(1);
    expect(searched[0].id).toBe(101);

    store.dispatch(addToCart(searched[0]));
    store.dispatch(updateQuantity({ productId: 101, quantity: 2 }));

    // Subtotal = 240 (>= 150 -> 10% discount = 24, taxable = 216, tax 8% = 17.28, total = 233.28)
    const summary = selectCartSummary(store.getState());
    expect(summary.subtotal).toBe(240);
    expect(summary.discount).toBe(24);
    expect(summary.tax).toBe(17.28);
    expect(summary.total).toBe(233.28);

    store.dispatch(loginSuccess({ name: "Nilimesh Basu", email: "nilimeshbasu000@gmail.com" }));
    const orderResult = await store.dispatch(
      placeOrderAsync({
        customer: store.getState().auth.user,
        items: store.getState().cart.items,
        summary,
      })
    );

    expect(placeOrderAsync.fulfilled.match(orderResult)).toBe(true);
    expect(store.getState().orders.history).toHaveLength(1);

    vi.unstubAllGlobals();
  });
});