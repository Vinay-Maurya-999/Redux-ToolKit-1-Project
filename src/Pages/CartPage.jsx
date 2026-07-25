import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addCart,
  removeCart,
  clearAllCartStorage,
} from "../Redux/Feature/CartSlice";
import Cart from "../Components/Cart";
import Navbar from "../Components/Navbar";

const CartPage = () => {
  const dispatch = useDispatch();
  const CartData = useSelector((state) => state.Cart.CartData);

  return (
    <>
      <Navbar />
      <Cart
        items={CartData}
        onRemove={(id) => dispatch(removeCart(id))}
        onClear={() => dispatch(clearAllCartStorage())}
      />
    </>
  );
};

export default CartPage;
