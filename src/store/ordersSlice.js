import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const placeOrderAsync = createAsyncThunk(
  "orders/placeOrderAsync",
  async (orderPayload, { rejectWithValue }) => {
    if (!orderPayload.items || orderPayload.items.length === 0) {
      return rejectWithValue("Your cart is empty.");
    }
    await new Promise((resolve) => setTimeout(resolve, 350));
    return {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleString(),
      status: "Confirmed",
      ...orderPayload,
    };
  }
);

const initialState = {
  history: [],
  latestOrder: null,
  status: "idle",
  error: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    clearLatestOrder(state) {
      state.latestOrder = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrderAsync.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(placeOrderAsync.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.latestOrder = action.payload;
        state.history.unshift(action.payload);
      })
      .addCase(placeOrderAsync.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Checkout failed.";
      });
  },
});

export const { clearLatestOrder } = ordersSlice.actions;
export const selectOrders = (state) => state.orders;

export default ordersSlice.reducer;