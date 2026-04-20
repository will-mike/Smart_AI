import React, { useEffect, useState } from "react";
import { API_URL } from "./../lib/api";
import ProductCard from "../components/ProductCard";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import {Link} from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  // useEffect hook to trigger the function when the component loads for the first time
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsError(false);
        setIsLoading(true);
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("An unexpected error occured");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.log(error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []); //empty dependency array means it would fetch the function just once on the initial render

  if (isLoading)
    return (
      <div className="h-screen bg-linear-to-br from-black to-green-900 flex justify-center items-center">
        <p className="text-white animate-pulse text-3xl font-bold text-center grid grid-cols-4">
          {Array.from({ length: 20 }).map((_, i) => (
            <ProductCardSkeleton y={i} />
          ))}
        </p>
      </div>
    );

  if (isError) {
    return (
      <div className="h-screen bg-linear-to-br flex-col gap-2 from-black to-green-900 flex justify-center items-center">
        <p className="text-white text-2xl">
          Sorry we could not load your data at this time please try again
          later.....
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-blue-500 px-4 py-2 rounded-md "
        >
          Reload
        </button>
      </div>
    );
  }

  return (
    <div className="bg-linear-to-br from-black to-green-900 min-h-screen pt-28 px-6">
      {/*product header */}
      <div className="text-white flex justify-between items-center py-5">
        <h1 className="text-2xl font-semibold">Products</h1>
        <Link to="/create-product">
        <button className="bg-white text-black p-2 rounded-lg">
          New Product+
        </button>
        </Link>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {products.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </div>
  );
};

export default Products;
