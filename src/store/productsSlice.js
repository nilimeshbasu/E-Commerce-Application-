import {
  createAsyncThunk,
  createEntityAdapter,
  createSelector,
  createSlice,
} from "@reduxjs/toolkit";

export const productsAdapter = createEntityAdapter({
  selectId: (product) => product.id,
  sortComparer: (a, b) => a.id - b.id,
});

function svgDataUri(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const PRODUCT_ART = {
  backpack: svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><rect width="240" height="200" rx="16" fill="#eff6ff"/><path d="M96 42 C96 24, 144 24, 144 42" fill="none" stroke="#92400e" stroke-width="8" stroke-linecap="round"/><rect x="68" y="44" width="104" height="126" rx="28" fill="url(#g1)"/><rect x="82" y="102" width="76" height="52" rx="14" fill="#2563eb"/><rect x="96" y="44" width="10" height="126" fill="#92400e"/><rect x="134" y="44" width="10" height="126" fill="#92400e"/><rect x="93" y="84" width="16" height="10" rx="2" fill="#fbbf24"/><rect x="131" y="84" width="16" height="10" rx="2" fill="#fbbf24"/></svg>`
  ),
  tshirt: svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200"><rect width="240" height="200" rx="16" fill="#f0fdf4"/><path d="M78 40 L42 66 L60 92 L78 78 L78 164 L162 164 L162 78 L180 92 L198 66 L162 40 L142 52 C130 60 110 60 98 52 Z" fill="#1e293b"/><path d="M78 40 L42 66 L60 92 L78 78 Z" fill="#0ea5e9"/><path d="M162 40 L198 66 L180 92 L162 78 Z" fill="#0ea5e9"/><line x1="120" y1="58" x2="120" y2="90" stroke="#94a3b8" stroke-width="3"/><circle cx="120" cy="66" r="2.5" fill="#f8fafc"/><circle cx="120" cy="76" r="2.5" fill="#f8fafc"/><circle cx="120" cy="86" r="2.5" fill="#f8fafc"/></svg>`
  ),
  bracelet: svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200"><rect width="240" height="200" rx="16" fill="#fefce8"/><circle cx="120" cy="104" r="54" fill="none" stroke="#cbd5e1" stroke-width="14" stroke-dasharray="10 6"/><circle cx="120" cy="104" r="54" fill="none" stroke="#f59e0b" stroke-width="6" stroke-dasharray="4 12"/><rect x="96" y="42" width="48" height="22" rx="11" fill="#fbbf24" stroke="#b45309" stroke-width="3"/><circle cx="110" cy="53" r="3" fill="#0284c7"/><circle cx="130" cy="53" r="3" fill="#0284c7"/></svg>`
  ),
  drive: svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200"><rect width="240" height="200" rx="16" fill="#f1f5f9"/><rect x="74" y="34" width="92" height="132" rx="14" fill="#0f172a"/><rect x="82" y="42" width="76" height="86" rx="8" fill="#1e293b"/><circle cx="148" cy="150" r="4" fill="#38bdf8"/><text x="120" y="90" font-family="sans-serif" font-size="16" font-weight="bold" fill="#38bdf8" text-anchor="middle">WD 2TB</text><text x="120" y="110" font-family="sans-serif" font-size="10" fill="#94a3b8" text-anchor="middle">USB 3.0 DRIVE</text></svg>`
  ),
  jacket: svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200"><rect width="240" height="200" rx="16" fill="#fdf2f8"/><path d="M84 36 L44 74 L62 128 L78 122 L78 168 L162 168 L162 122 L178 128 L196 74 L156 36 L138 46 L102 46 Z" fill="#9333ea"/><rect x="96" y="28" width="48" height="20" rx="8" fill="#6b21a8"/><line x1="120" y1="48" x2="120" y2="168" stroke="#f8fafc" stroke-width="3"/><rect x="86" y="116" width="24" height="30" rx="4" fill="#7e22ce"/><rect x="130" y="116" width="24" height="30" rx="4" fill="#7e22ce"/></svg>`
  ),
  generic: svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200"><rect width="240" height="200" rx="16" fill="#eef2ff"/><rect x="74" y="62" width="92" height="96" rx="14" fill="#4f46e5"/><path d="M98 62 C98 40, 142 40, 142 62" fill="none" stroke="#312e81" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="110" r="16" fill="#a5b4fc"/></svg>`
  ),
};

export function getFallbackArt(product) {
  const text = `${product?.title || ""} ${product?.category || ""}`.toLowerCase();
  if (text.includes("backpack") || text.includes("bag")) return PRODUCT_ART.backpack;
  if (text.includes("shirt") || text.includes("tee") || text.includes("cotton")) return PRODUCT_ART.tshirt;
  if (text.includes("bracelet") || text.includes("ring") || text.includes("gold") || text.includes("jewel")) return PRODUCT_ART.bracelet;
  if (text.includes("drive") || text.includes("ssd") || text.includes("monitor") || text.includes("electronic")) return PRODUCT_ART.drive;
  if (text.includes("jacket") || text.includes("coat") || text.includes("women")) return PRODUCT_ART.jacket;
  return PRODUCT_ART.generic;
}

const FALLBACK_PRODUCTS = [
  {
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack",
    price: 109.95,
    description:
      "Your perfect pack for everyday use and walks in the forest. Stash your laptop up to 15 inches.",
    category: "men's clothing",
    image: PRODUCT_ART.backpack,
    rating: { rate: 3.9, count: 120 },
  },
  {
    id: 2,
    title: "Mens Casual Premium Slim Fit T-Shirts",
    price: 22.3,
    description:
      "Slim-fitting style, contrast raglan long sleeve, three-button henley placket.",
    category: "men's clothing",
    image: PRODUCT_ART.tshirt,
    rating: { rate: 4.1, count: 259 },
  },
  {
    id: 5,
    title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
    price: 695,
    description:
      "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl.",
    category: "jewelery",
    image: PRODUCT_ART.bracelet,
    rating: { rate: 4.6, count: 400 },
  },
  {
    id: 9,
    title: "WD 2TB Elements Portable External Hard Drive - USB 3.0",
    price: 64,
    description:
      "USB 3.0 and USB 2.0 Compatibility Fast data transfers Improve PC Performance High Capacity.",
    category: "electronics",
    image: PRODUCT_ART.drive,
    rating: { rate: 3.3, count: 203 },
  },
  {
    id: 15,
    title: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
    price: 56.99,
    description:
      "Note: The Jackets is US standard size, Please choose size as your usual wear Material: 100% Polyester.",
    category: "women's clothing",
    image: PRODUCT_ART.jacket,
    rating: { rate: 2.6, count: 235 },
  },
];

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async ({ simulateError = false } = {}, { rejectWithValue }) => {
    if (simulateError) {
      return rejectWithValue("Simulated API failure while loading catalog.");
    }
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("Empty catalog returned");
      }
      return data;
    } catch {
      return FALLBACK_PRODUCTS;
    }
  }
);

const initialState = productsAdapter.getInitialState({
  status: "idle",
  error: null,
  searchQuery: "",
  selectedCategory: "all",
  sortBy: "default",
  selectedProductId: null,
});

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    setSelectedProductId(state, action) {
      state.selectedProductId = action.payload;
    },
    resetFilters(state) {
      state.searchQuery = "";
      state.selectedCategory = "all";
      state.sortBy = "default";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.error = null;
        productsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch products.";
      });
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  setSelectedProductId,
  resetFilters,
} = productsSlice.actions;

export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
  selectIds: selectProductIds,
} = productsAdapter.getSelectors((state) => state.products);

export const selectProductsMeta = (state) => state.products;

export const selectCategories = createSelector([selectAllProducts], (products) => {
  const unique = Array.from(new Set(products.map((item) => item.category)));
  return ["all", ...unique];
});

export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.products.searchQuery,
    (state) => state.products.selectedCategory,
    (state) => state.products.sortBy,
  ],
  (products, searchQuery, selectedCategory, sortBy) => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = products.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...filtered];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating-desc") {
      sorted.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }
    return sorted;
  }
);

export const selectActiveProductDetail = createSelector(
  [selectAllProducts, (state) => state.products.selectedProductId],
  (products, selectedId) => products.find((p) => p.id === selectedId) || null
);

export default productsSlice.reducer;