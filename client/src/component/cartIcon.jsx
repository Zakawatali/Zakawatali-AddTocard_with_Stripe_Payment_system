// src/components/CartIcon.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleCart } from "../redux/cartSlice";
import Cart from "./cart";

const CartIcon = () => {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const showCart = useSelector((state) => state.cart.showCart);
  const dispatch = useDispatch();

  return (
    <div className="fixed top-4 right-4">
      <button
        className="relative bg-gray-800 text-white p-3 rounded-full"
        onClick={() => dispatch(toggleCart())}
      >
        🛒
        {totalQuantity > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {totalQuantity}
          </span>
        )}
      </button>

      {showCart && <Cart />}
    </div>
  );
};

export default CartIcon;
