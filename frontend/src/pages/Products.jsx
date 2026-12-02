
import { useState } from 'react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import { products, categories } from '../data/products'

function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Only verified and admin-approved products are visible.
  const approvedProducts = products.filter(
    (product) =>
      product.status === 'approved' &&
      product.verificationStatus === 'verified'
  )

  // Filter products based on the selected category.
  const filteredProducts =
    selectedCategory === 'all'
      ? approvedProducts
      : approvedProducts.filter(
          (product) => product.category === selectedCategory
        )

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-green-50 py-12 px-5">
        <div className="max-w-7xl mx-auto">

          {/* Page Heading */}
          <div className="text-center mb-10">
            <p className="text-green-700 font-semibold uppercase tracking-widest text-sm">
              FarmConnect Native Collection
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-green-950 mt-3">
              From Our Soil to Your Home
            </h1>

            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Explore traditional local produce, grown by farmers
              who preserve our agricultural heritage.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">

            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2.5 rounded-full font-medium transition ${
                selectedCategory === 'all'
                  ? 'bg-green-700 text-white'
                  : 'bg-white text-gray-700 hover:bg-green-100'
              }`}
            >
              All Products
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2.5 rounded-full font-medium transition ${
                  selectedCategory === category.id
                    ? 'bg-green-700 text-white'
                    : 'bg-white text-gray-700 hover:bg-green-100'
                }`}
              >
                {category.tamilName}
              </button>
            ))}

          </div>

          {/* Product Count */}
          <p className="text-gray-600 text-sm mb-5">
            Showing {filteredProducts.length} approved products
          </p>

          {/* Product Cards */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition"
                >

                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <div className="w-full h-48 bg-green-100 flex items-center justify-center">
                      <span className="text-green-700 text-5xl">
                        🌱
                      </span>
                    </div>
                  )}

                  <div className="p-5">

                    <p className="text-green-700 text-xs font-semibold">
                      {categories.find(
                        (category) => category.id === product.category
                      )?.tamilName}
                    </p>

                    <h2 className="text-lg font-bold text-gray-900 mt-2">
                      {product.tamilName}
                    </h2>

                    <p className="text-gray-600 text-sm mt-1">
                      {product.name}
                    </p>

                    <p className="text-gray-500 text-sm mt-3">
                      {product.description}
                    </p>

                    {product.farmerName && (
                      <p className="text-gray-600 text-sm mt-3">
                        Farmer: {product.farmerName}
                      </p>
                    )}

                    {product.price !== null && (
                      <p className="text-green-800 font-bold text-xl mt-3">
                        ₹{product.price}
                        <span className="text-gray-500 text-sm font-normal">
                          / {product.unit}
                        </span>
                      </p>
                    )}

                    <button className="w-full bg-green-700 text-white py-2.5 rounded-lg mt-4 hover:bg-green-800 transition">
                      View Product
                    </button>

                  </div>
                </div>
              ))}

            </div>
          ) : (
            /* Empty State */
            <div className="bg-white rounded-2xl p-10 text-center shadow-sm">

              <div className="text-5xl mb-4">
                🌾
              </div>

              <h2 className="text-xl font-bold text-green-950">
                Traditional Harvests Are Coming Soon
              </h2>

              <p className="text-gray-600 mt-3 max-w-lg mx-auto">
                We are verifying native seed varieties and farmer
                details before listing products. Quality and
                transparency come first.
              </p>

            </div>
          )}

        </div>
      </section>

      <Footer />
    </>
  )
}

export default Products
