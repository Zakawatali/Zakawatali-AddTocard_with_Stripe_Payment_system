// src/components/Products.jsx
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const products = [
  { id: 1, title: "Mobile", price: 3000 },
  { id: 2, title: "Computer", price: 2000 },
  { id: 3, title: "Bat", price: 500 },
  { id: 4, title: "Ball", price: 100 },
];

const Products = () => {
  const dispatch = useDispatch();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="border rounded-lg p-4 shadow hover:shadow-lg transition flex flex-col items-center"
        >
          <h2 className="text-lg font-bold mb-2">
            {product.title}
          </h2>

          <p className="text-gray-700 mb-4 text-lg">
            ${product.price}
          </p>

          <button
            className="bg-blue-600 text-black px-4 py-2 rounded-md hover:bg-blue-700 transition"
            onClick={() => dispatch(addToCart(product))}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Products;
