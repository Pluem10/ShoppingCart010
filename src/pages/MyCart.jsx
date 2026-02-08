import React from "react";
import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { Package } from "lucide-react";

const MyCart = () => {
  const cartItems = useSelector((state) => state.carts);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = cartItems.length > 0 ? 4.99 : 0;
  const total = subtotal + shipping;

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-black via-[#120016] to-[#1a0022]
                 text-purple-100"
    >
      <div className="max-w-[1300px] mx-auto py-12 px-6">
        

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items List */}
          <div className="flex-1 space-y-6">
            {cartItems.length === 0 ? (
              <div
                className="bg-[#140018]/80 backdrop-blur p-12 rounded-2xl text-center
                           border border-purple-900 shadow-xl shadow-purple-900/30"
              >
                <Package size={52} className="mx-auto text-purple-400/40 mb-4" />
                <p className="text-purple-200/70 font-light text-lg">
                  Your cart is empty
                </p>
                <p className="text-purple-200/40 text-sm mt-2">
                  Add some products to get started ✨
                </p>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <CartItem key={item.id ?? idx} item={item} />
              ))
            )}
          </div>

          {/* Order Summary */}
          <aside className="lg:w-[360px] flex-shrink-0">
            <div
              className="bg-[#140018]/80 backdrop-blur rounded-2xl p-8
                         border border-purple-900 shadow-xl shadow-purple-900/40"
            >
              <h2 className="text-xl font-semibold text-purple-300 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-purple-200/70 font-light">
                  <span>Subtotal</span>
                  <span className="text-purple-100 font-medium">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-purple-200/70 font-light pb-4 border-b border-purple-900/60">
                  <span>Shipping</span>
                  <span className="text-purple-100 font-medium">
                    ${shipping.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-end pt-2">
                  <span className="text-purple-200/50 font-light text-lg">
                    Total
                  </span>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-purple-300">
                      ${total.toFixed(2)} USD
                    </div>
                    <div className="text-[10px] text-purple-200/40 font-light uppercase">
                      including VAT
                    </div>
                  </div>
                </div>
              </div>

              <button
                className="w-full py-3 rounded-xl font-semibold transition
                           bg-purple-600 hover:bg-purple-500
                           text-white shadow-lg shadow-purple-700/40
                           active:scale-[0.98]
                           border border-purple-400/30"
              >
                Check out
              </button>

              <p className="text-xs text-purple-200/40 mt-4">
                Secure checkout • Fast delivery
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default MyCart;
