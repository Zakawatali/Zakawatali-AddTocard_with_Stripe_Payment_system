// src/redux/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // each item: {id, title, price, quantity, totalPrice}
  totalQuantity: 0,
  grandTotal: 0,
  showCart: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload; // {id, title, price}
      const existingItem = state.items.find(i => i.id === item.id);

      state.totalQuantity += 1;
      state.grandTotal += item.price;

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.totalPrice += item.price;
      } else {
        state.items.push({
          ...item,
          quantity: 1,
          totalPrice: item.price,
        });
      }
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(i => i.id === id);

      if (!existingItem) return;

      state.totalQuantity -= 1;
      state.grandTotal -= existingItem.price;

      if (existingItem.quantity === 1) {
        state.items = state.items.filter(i => i.id !== id);
      } else {
        existingItem.quantity -= 1;
        existingItem.totalPrice -= existingItem.price;
      }
    },

    toggleCart: (state) => {
      state.showCart = !state.showCart;
    },
  },
});

export const { addToCart, removeFromCart, toggleCart } = cartSlice.actions;
export default cartSlice.reducer;
