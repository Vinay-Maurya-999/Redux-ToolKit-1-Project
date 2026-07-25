import React from "react";
import { Routes, Route } from "react-router";
import HomePage from "../Pages/HomePage";
import CartPage from "../Pages/CartPage";

const MainRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/cart" element={<CartPage />} />
    </Routes>
  );
};

export default MainRouter;
