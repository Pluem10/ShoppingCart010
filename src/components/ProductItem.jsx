import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/carts/action";
import { removeQuantity } from "../redux/products/action";

const ProductItem = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    dispatch(removeQuantity(product.id));
  };

  const outOfStock = product.quantity === 0;

  return (
    <div
      className="group flex flex-col h-full rounded-2xl overflow-hidden
                 bg-[#140018]/80 backdrop-blur
                 border border-purple-900 shadow-lg shadow-purple-900/30
                 hover:border-purple-600 hover:shadow-purple-700/40 transition"
    >
      {/* Image */}
      <div className="relative aspect-square w-full bg-black/40">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="w-full h-full object-cover transition group-hover:scale-105"
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop";
          }}
        />

        {/* Category badge */}
        <div
          className="absolute top-3 right-3
                     bg-purple-700/80 backdrop-blur
                     text-purple-100 text-[10px] font-semibold
                     px-3 py-1 rounded-full border border-purple-400/40"
        >
          {product.category}
        </div>

        {outOfStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-purple-300 font-bold tracking-wide">
              SOLD OUT
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-lg font-semibold text-purple-100 mb-1 line-clamp-1">
          {product.title}
        </h2>

        <p className="text-purple-200/50 text-sm mb-4 line-clamp-2">
          Premium product with high quality materials.
        </p>

        {/* Divider */}
        <div className="h-px bg-purple-900/60 mb-4" />

        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="text-purple-200/50 text-xs">
              Available: {product.quantity}
            </span>

            <span className="text-lg font-bold text-purple-300">
              ${product.price}
            </span>
          </div>

          <button
            disabled={outOfStock}
            onClick={handleAddToCart}
            className={[
              "w-full py-2 rounded-xl text-sm font-semibold transition",
              outOfStock
                ? "bg-purple-900/30 text-purple-200/30 cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-700/40 active:scale-[0.97]",
            ].join(" ")}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
