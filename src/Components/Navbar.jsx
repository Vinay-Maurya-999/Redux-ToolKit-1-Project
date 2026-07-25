import React from "react";
import { useNavigate } from "react-router";

let clickCss =
  "px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-md hover:bg-gray-800 transition-colors";
let normalcss =
  "px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors";

const Navbar = () => {
  let navigate = useNavigate();
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
      <div className="text-xl font-bold text-gray-900">Logo</div>
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
        >
          Shop
        </button>
        <button
          onClick={() => navigate("/cart")}
          className="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-md hover:bg-gray-800 transition-colors"
        >
          Cart
        </button>
      </div>
    </div>
  );
};

export default Navbar;
