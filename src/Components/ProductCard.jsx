import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../Redux/Feature/CartSlice";

const ProductCard = ({ product }) => {
  const { title, price, description, category, image, rating } = product;
  const [Add, setAdd] = useState(false);

  let dispatch = useDispatch();

  const addCartItem = (product) => {
    dispatch(addCart(product));
    setAdd(true);
  };

  return (
    <div className="flex flex-col bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="flex items-center justify-center h-48 bg-gray-50 p-4">
        <img src={image} alt={title} className="h-full object-contain" />
      </div>

      <div className="flex flex-col flex-1 p-4">
        <span className="text-xs uppercase tracking-wide text-gray-400 mb-1">
          {category}
        </span>

        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-2">
          {title}
        </h3>

        <p className="text-xs text-gray-500 line-clamp-2 mb-3">{description}</p>

        <div className="flex items-center gap-1 mb-3">
          <span className="text-yellow-500 text-sm">★</span>
          <span className="text-sm font-medium text-gray-700">
            {rating.rate}
          </span>
          <span className="text-xs text-gray-400">({rating.count})</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            ${price.toFixed(2)}
          </span>
          <button
            onClick={() => {
              addCartItem(product);
            }}
            className="px-3 py-1.5 text-xs font-medium text-white bg-gray-900 rounded-md hover:bg-gray-800 transition-colors"
          >
            {Add ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
