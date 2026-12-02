
import { createContext, useState, useEffect } from 'react'

// Create global cart context
export const CartContext = createContext()

function CartProvider({ children }) {

  // Load cart data from Local Storage
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('farmconnect-cart')

    if (!savedCart) {
      return []
    }

    try {
      return JSON.parse(savedCart)
    } catch {
      return []
    }
  })

  // Save cart whenever cartItems changes
  useEffect(() => {
    localStorage.setItem(
      'farmconnect-cart',
      JSON.stringify(cartItems)
    )
  }, [cartItems])

  // Add product to cart
  const addToCart = (product) => {
    setCartItems((previousItems) => {
      const existingProduct = previousItems.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previousItems, { ...product, quantity: 1 }]
    })
  }

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    )
  }

  // Increase quantity
  const increaseQuantity = (productId) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  // Decrease quantity
  const decreaseQuantity = (productId) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  // Calculate total number of items
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  // Calculate total price
  const cartTotal = cartItems.reduce(
    (total, item) => {
      const price = Number(
        String(item.price).replace(/[^\d.-]/g, '')
      )

      return total + price * item.quantity
    },
    0
  )

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
