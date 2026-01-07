import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Products from "./component/products";
import CartIcon from "./component/cartIcon";

function App() {
  

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Redux Add to Cart</h1>
      <CartIcon />
      <Products />
    </div>
  )
}

export default App
