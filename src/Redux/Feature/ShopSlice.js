import { createSlice } from "@reduxjs/toolkit";

const ShopSlice = createSlice({
  name: "Product",
  initialState: {
    product: [],
    loading: false,
    error: null,
  },
  reducers: {
    setProduct(state, action) {
      state.product = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
      state.loading = false;
    },
  },
});
export const { setError, setLoading, setProduct } = ShopSlice.actions;
export default ShopSlice.reducer;
