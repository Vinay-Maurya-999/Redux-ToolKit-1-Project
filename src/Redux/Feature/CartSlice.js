import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  CartData: JSON.parse(localStorage.getItem("CartStorage")) || [],
};

const CartSlice = createSlice({
  name: "Cart",
  initialState: {
    CartData: [],
    Loding: false,
    error: null,
  },
  reducers: {
    addCart: (state, action) => {
      const alreadyExists = state.CartData.find(
        (Cart) => Cart.id === action.payload.id,
      );
      if (!alreadyExists) {
        state.CartData.push(action.payload);
        localStorage.setItem("CartStorage", JSON.stringify(state.CartData));
      }
    },
    removeCart: (state, action) => {
      state.CartData = state.CartData.filter(
        (CartItems) => CartItems.id !== action.payload,
      );

      localStorage.setItem("CartStorage", JSON.stringify(state.CartData));
    },
    clearAllCartStorage: (state) => {
      state.CartData = [];
      localStorage.removeItem("CartStorage");
    },
  },
});

export const { addCart, clearAllCartStorage, removeCart } = CartSlice.actions;
export default CartSlice.reducer;
