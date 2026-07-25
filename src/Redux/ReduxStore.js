import { configureStore } from "@reduxjs/toolkit";
import ShopSlicer from "./Feature/ShopSlice";
import CartSlicer from "./Feature/CartSlice";

export const store = configureStore({
  reducer: {
    Shop: ShopSlicer,
    Cart: CartSlicer,
  },
});
