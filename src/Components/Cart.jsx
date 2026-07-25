import React from "react";

const CartItem = ({ item, onRemove }) => {
  const { id, title, price, image, category } = item;

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-100">
      <div className="w-20 h-20 flex-shrink-0 bg-gray-50 rounded-md flex items-center justify-center p-2">
        <img src={image} alt={title} className="max-h-full object-contain" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">
          {category}
        </p>
        <h3 className="text-sm font-medium text-gray-900 truncate">{title}</h3>
        <p className="text-sm text-gray-500 mt-1">${price.toFixed(2)}</p>
      </div>

      <button
        onClick={() => onRemove(id)}
        className="text-xs text-red-500 hover:text-red-700 hover:underline"
      >
        Remove
      </button>
    </div>
  );
};

const Cart = ({ items, onRemove, onClear }) => {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-10 text-center">
        <p className="text-gray-500">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">
          Your Cart{" "}
          <span className="text-gray-400 font-normal">({items.length})</span>
        </h2>
        <button
          onClick={onClear}
          className="text-xs text-gray-400 hover:text-gray-700 hover:underline"
        >
          Clear cart
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-100 shadow-sm px-5">
        {items.map((item) => (
          <CartItem key={item.id} item={item} onRemove={onRemove} />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between bg-gray-50 rounded-lg p-4">
        <span className="text-sm text-gray-600">Subtotal</span>
        <span className="text-lg font-bold text-gray-900">
          ${subtotal.toFixed(2)}
        </span>
      </div>

      <button className="mt-4 w-full py-3 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors">
        Checkout
      </button>
    </div>
  );
};

export default Cart;
