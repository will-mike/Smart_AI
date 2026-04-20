import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="rounded-lg p-2 backdrop-blur-2xl border border-white">
      {/* image and category section */}
      <div className="relative w-full h-40">
        <img
          src={product.image}
          alt={`${product.name}-${product.id}`}
          className="object-cover w-full h-full rounded-lg"
        />
        <span className="absolute top-1 text-[9px] text-white bg-green-900 right-1 rounded-full px-3 py-0.5">
          {product.category}
        </span>
      </div>

      {/* product price, name and description */}
      <div className="space-y-1 text-white mt-3">
        <p className="text-sm hover:underline cursor-pointer">{product.name}</p>
        <p className="text-sm font-bold">₦{product.price}</p>
        <p className="text-neutral-200 text-xs line-clamp-2">
          {product.description}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
