import React from "react";
import { useSelector, useDispatch } from "react-redux";

const NavBar = () => {
  const carts = useSelector((state) => state.carts);
  const totalItems = carts.reduce((total, item) => total + item.quantity, 0);

  const dispatch = useDispatch();
  const handlePageChange = (pageType) => dispatch({ type: pageType });

  return (
    <div
      className="sticky top-0 z-50
                 bg-gradient-to-r from-black via-[#120016] to-[#1a0022]
                 border-b border-purple-900/60
                 backdrop-blur supports-[backdrop-filter]:bg-black/30"
    >
      <div className="max-w-[1300px] mx-auto navbar px-4">
        {/* Brand */}
        <div className="flex-1">
          <button
            onClick={() => handlePageChange("HOME")}
            className="btn btn-ghost text-xl font-bold
                       text-purple-200 hover:text-purple-100"
          >
            SE Shopping Cart
          </button>
        </div>

        {/* Actions */}
        <div className="flex-none gap-2">
          {/* Home button */}
          <button
            onClick={() => handlePageChange("HOME")}
            className="btn btn-sm rounded-xl
                       bg-purple-700/20 hover:bg-purple-700/35
                       border border-purple-700/40
                       text-purple-100"
          >
            Home
          </button>

          {/* Cart icon */}
          <button
            onClick={() => handlePageChange("CART")}
            className="btn btn-ghost btn-circle
                       hover:bg-purple-700/20
                       border border-transparent hover:border-purple-700/40"
            aria-label="Cart"
          >
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-purple-100"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>

              <span
                className="badge badge-sm indicator-item
                           bg-purple-600 text-white border border-purple-300/40"
              >
                {totalItems}
              </span>
            </div>
          </button>

          {/* Avatar dropdown */}
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar
                         hover:bg-purple-700/20
                         border border-transparent hover:border-purple-700/40"
            >
              <div className="w-10 rounded-full ring-1 ring-purple-700/40">
                <img
                  alt="avatar"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 w-52 p-2 rounded-2xl
                         bg-[#140018]/90 backdrop-blur
                         border border-purple-900 shadow-xl shadow-purple-900/30"
            >
              <li>
                <a className="text-purple-100 hover:bg-purple-700/20 rounded-xl">
                  Profile <span className="badge bg-purple-600 text-white">New</span>
                </a>
              </li>
              <li>
                <a className="text-purple-100 hover:bg-purple-700/20 rounded-xl">
                  Settings
                </a>
              </li>
              <li>
                <a className="text-purple-100 hover:bg-red-500/20 rounded-xl">
                  Logout
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
