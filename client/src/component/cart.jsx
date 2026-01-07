// src/components/Cart.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../redux/cartSlice";
import axios from "axios";


const Cart = () => {
  const dispatch = useDispatch();
  const { items, grandTotal } = useSelector((state) => state.cart);
   const handleCheckout = async () => {
    try {
      const  response   = await axios.post("http://localhost:5000/create-checkout-session", {
        items
      });
       console.log("the respon",response.data)
      // const stripe = await loadStripe(pk_test_51SE2HdB71rUF8IpNrEYcZoPCuqLMbKCmI1cgKt39DNJ6Dv07BYzR3RopkATWvaHVWHwuUepUl8iiSb6ETRbmcWBt00eP4CzSK8);
       // Redirect directly to Stripe Checkout
    window.location.href = response.data.url;
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="absolute right-0 mt-12 w-80 bg-white border shadow-lg p-4 rounded-lg z-50">
      <h2 className="font-bold text-lg mb-3">🛒 Cart</h2>

      {items.length === 0 && (
        <p className="text-gray-500 text-sm">Cart is empty</p>
      )}

      {items.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center mb-3 text-sm"
        >
          {/* Product Info */}
          <div>
            <p className="font-medium">{item.title}</p>
            <p className="text-gray-500">
              <span>price</span>${item.price} × <span>Quantity</span>{item.quantity}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="px-2 py-1 bg-red-200 rounded hover:bg-red-300"
            >
              −
            </button>

            <span className="font-semibold">
              ${item.totalPrice}
            </span>

            <button
              onClick={() => dispatch(addToCart(item))}
              className="px-2 py-1 bg-green-200 rounded hover:bg-green-300"
            >
              +
            </button>
          </div>
        </div>
      ))}

      {items.length > 0 && (
        <>
          <hr className="my-3" />

          <div className="flex justify-between font-bold text-black">
            <span>Total</span>
            <span>${grandTotal}</span>
          </div>

          <button
        onClick={handleCheckout}
        className="bg-blue-500 text-black px-4 py-2 rounded"
      >
        Pay with Stripe
      </button>
        </>
      )}
    </div>
  );
};

export default Cart;
