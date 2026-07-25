import React from "react";
import { useEffect } from "react";
import { ProductApi } from "../Redux/API/ShopApi";
import Navbar from "../Components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { setProduct, setLoading, setError } from "../Redux/Feature/ShopSlice";
import ProductCard from "../Components/ProductCard";

const HomePage = () => {
  let dispatch = useDispatch();
  const { product, loading, error } = useSelector((state) => state.Shop);

  useEffect(() => {
    const comingProducts = async () => {
      dispatch(setLoading(true));
      try {
        const data = await ProductApi();
        dispatch(setProduct(data));
        dispatch(setLoading(false));
      } catch (err) {
        dispatch(setError(err.message));
      }
    };
    comingProducts();
  }, [dispatch]);

  return (
    <div>
      <Navbar />
      {loading && <p className="p-6 text-gray-500">Loading products…</p>}
      {error && <p className="p-6 text-red-500">Error: {error}</p>}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
        {product.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
