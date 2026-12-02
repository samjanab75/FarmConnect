
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import CartProvider from './context/CartContext'

import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import FarmerProductForm from './pages/FarmerProductForm'

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/products" element={<Products />} />

          <Route path="/cart" element={<Cart />} />

          {/* Farmer Product Submission */}
          <Route
            path="/farmer/add-product"
            element={<FarmerProductForm />}
          />

        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
