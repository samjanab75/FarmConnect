
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useContext(CartContext)

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f5f8f2] px-4 sm:px-6 py-10 md:py-14">

        <div className="max-w-7xl mx-auto">

          {/* Page Heading */}
          <div className="mb-10">
            <p className="text-green-700 text-xs font-bold tracking-[3px] uppercase">
              Your Fresh Selections
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-green-950 mt-3">
              Shopping Cart
            </h1>

            <p className="text-gray-500 mt-2">
              Review your products before placing your order.
            </p>
          </div>

          {cartItems.length === 0 ? (

            /* Empty Cart */

            <div className="bg-white rounded-2xl p-10 md:p-16 text-center shadow-sm border border-green-100">

              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto text-4xl">
                🛒
              </div>

              <h2 className="text-2xl font-bold text-green-950 mt-6">
                Your Cart is Empty
              </h2>

              <p className="text-gray-500 mt-3">
                Fresh products are waiting for you.
                Start exploring our farm collection.
              </p>

              <Link
                to="/products"
                className="inline-block bg-green-700 hover:bg-green-800 text-white font-semibold px-8 py-3 rounded-lg mt-7 transition"
              >
                Explore Products
              </Link>

            </div>

          ) : (

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

              {/* Product List */}

              <div className="lg:col-span-2">

                <div className="flex justify-between items-center mb-5">
                  <h2 className="text-xl font-bold text-green-950">
                    Cart Items
                  </h2>

                  <span className="text-sm text-gray-500">
                    {totalItems} items
                  </span>
                </div>

                <div className="space-y-4">

                  {cartItems.map((item) => (

                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-green-100 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row gap-5"
                    >

                      {/* Product Image */}

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full sm:w-36 h-40 sm:h-32 object-cover rounded-xl"
                      />

                      {/* Product Details */}

                      <div className="flex-1 flex flex-col justify-between">

                        <div>
                          <p className="text-xs text-green-700 font-semibold uppercase tracking-wider">
                            {item.farmer}
                          </p>

                          <h3 className="text-lg font-bold text-green-950 mt-1">
                            {item.name}
                          </h3>

                          <p className="text-green-700 font-bold text-xl mt-2">
                            ₹{Number(String(item.price).replace(/[^\d.-]/g, ''))}
                            <span className="text-gray-500 text-sm font-normal">
                              {' '}{item.unit}
                            </span>
                          </p>
                        </div>

                        {/* Quantity and Remove */}

                        <div className="flex items-center justify-between flex-wrap gap-4 mt-5">

                          <div className="flex items-center border border-green-200 rounded-lg overflow-hidden">

                            <button
                              onClick={() => decreaseQuantity(item.id)}
                              className="w-10 h-9 bg-green-50 hover:bg-green-100 text-green-800 font-bold transition"
                              aria-label={`Decrease ${item.name} quantity`}
                            >
                              −
                            </button>

                            <span className="w-12 text-center font-semibold text-gray-800">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() => increaseQuantity(item.id)}
                              className="w-10 h-9 bg-green-50 hover:bg-green-100 text-green-800 font-bold transition"
                              aria-label={`Increase ${item.name} quantity`}
                            >
                              +
                            </button>

                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-600 hover:text-red-800 text-sm font-semibold transition"
                          >
                            Remove
                          </button>

                        </div>

                      </div>

                    </div>

                  ))}

                </div>

                {/* Continue Shopping */}

                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 text-green-700 hover:text-green-900 font-semibold mt-7"
                >
                  ← Continue Shopping
                </Link>

              </div>

              {/* Order Summary */}

              <aside className="bg-white rounded-2xl border border-green-100 p-6 sm:p-7 shadow-sm lg:sticky lg:top-6">

                <p className="text-xs text-green-700 font-bold tracking-widest uppercase">
                  Your Order
                </p>

                <h2 className="text-2xl font-bold text-green-950 mt-2 mb-7">
                  Order Summary
                </h2>

                <div className="flex justify-between text-gray-600 mb-5">
                  <span>Product types</span>
                  <span className="font-semibold text-gray-900">
                    {cartItems.length}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600 mb-5">
                  <span>Total quantity</span>
                  <span className="font-semibold text-gray-900">
                    {totalItems}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600 mb-5">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">
                    ₹{cartTotal}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600 mb-6">
                  <span>Delivery</span>
                  <span className="text-xs text-gray-500">
                    Calculated later
                  </span>
                </div>

                <div className="border-t border-dashed border-green-200 pt-5">

                  <div className="flex justify-between items-center">
                    <span className="font-bold text-green-950 text-lg">
                      Total
                    </span>

                    <span className="font-bold text-green-700 text-2xl">
                      ₹{cartTotal}
                    </span>
                  </div>

                </div>

                <button
                  disabled
                  className="w-full bg-gray-400 text-white font-semibold py-3.5 rounded-xl mt-7 cursor-not-allowed"
                >
                  Checkout – Coming Soon
                </button>

                <p className="text-xs text-center text-gray-400 mt-4">
                  Secure checkout will be available soon.
                </p>

              </aside>

            </div>

          )}

        </div>

      </main>

      <Footer />
    </>
  )
}

export default Cart
