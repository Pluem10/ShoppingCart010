import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../redux/carts/action";
import { addQuantity, removeQuantity } from "../redux/products/action";
import { Plus, Minus, X, AlertCircle } from "lucide-react";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);

  // available stock for this product
  const availableProduct = products.find((p) => p.id === item.productId);
  const availableQuantity = availableProduct ? availableProduct.quantity : 0;

  const handleDecreaseQuantity = () => {
    if (item.quantity === 1) {
      dispatch(removeFromCart(item.id));
      dispatch(addQuantity(item.productId, 1));
      return;
    }
    if (item.quantity <= 0) return;

    dispatch(decreaseQuantity(item.productId));
    dispatch(addQuantity(item.productId, 1));
  };

  const handleIncreaseQuantity = () => {
    if (availableQuantity > 0) {
      dispatch(increaseQuantity(item.productId));
      dispatch(removeQuantity(item.productId, 1));
    }
  };

  const handleRemoveItem = () => {
    dispatch(removeFromCart(item.id));
    dispatch(addQuantity(item.productId, item.quantity));
  };

  const outOfStock = availableQuantity <= 0;

  return (
    <div
      className="bg-[#140018]/80 backdrop-blur rounded-2xl p-4
                 flex items-center gap-6
                 border border-purple-900 shadow-xl shadow-purple-900/30
                 hover:border-purple-700/80 transition"
    >
      {/* Image */}
      <div
        className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0
                   bg-black/30 border border-purple-900/60"
      >
        <img
          src={item.imageUrl}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-purple-100 truncate">
          {item.title}
        </h3>

        <p className="text-purple-200/60 text-sm">
          Price: <span className="text-purple-100/90">${item.price}</span>
        </p>

        <p className="text-purple-200/40 text-xs mt-1">
          Category: <span className="text-purple-100/70">{item.category}</span>
        </p>

        {outOfStock && (
          <div className="mt-2 inline-flex items-center gap-2 text-xs text-amber-300/90">
            <AlertCircle size={14} />
            <span>Out of stock</span>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-col items-end gap-2">
        <div
          className="flex items-center rounded-xl
                     bg-black/30 border border-purple-900/60 overflow-hidden"
        >
          <button
            onClick={handleDecreaseQuantity}
            className="p-2 text-purple-200/70 hover:text-purple-100
                       hover:bg-purple-900/30 transition"
            aria-label="Decrease quantity"
          >
            <Minus size={14} />
          </button>

          <span className="w-10 text-center text-purple-100 text-sm font-semibold">
            {item.quantity}
          </span>

          <button
            onClick={handleIncreaseQuantity}
            disabled={outOfStock}
            className={[
              "p-2 transition",
              outOfStock
                ? "text-purple-200/20 cursor-not-allowed"
                : "text-purple-200/70 hover:text-purple-100 hover:bg-purple-700/20",
            ].join(" ")}
            aria-label="Increase quantity"
            title={outOfStock ? "Out of stock" : "Increase"}
          >
            <Plus size={14} />
          </button>
        </div>

        <div className="text-right">
          <div className="text-purple-200/60 text-sm">
            ${(item.price * item.quantity).toFixed(2)}
          </div>

          <button
            onClick={handleRemoveItem}
            className="mt-1 inline-flex items-center justify-center
                       text-purple-200/40 hover:text-red-400 transition"
            aria-label="Remove item"
            title="Remove"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
 