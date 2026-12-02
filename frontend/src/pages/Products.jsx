
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import tomatoes from '../assets/tomatoes.png'
import onions from '../assets/onions.png'
import potatoes from '../assets/potatoes.png'
import bananas from '../assets/bananas.png'

const products = [
  { id: 1, name: 'Fresh Tomatoes', price: 30, unit: 'kg', image: tomatoes, category: 'Vegetables' },
  { id: 2, name: 'Fresh Onions', price: 40, unit: 'kg', image: onions, category: 'Vegetables' },
  { id: 3, name: 'Fresh Potatoes', price: 25, unit: 'kg', image: potatoes, category: 'Vegetables' },
  { id: 4, name: 'Fresh Bananas', price: 50, unit: 'dozen', image: bananas, category: 'Fruits' },
]

function Products() {
  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-green-50 py-12 px-5">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">
            <p className="text-green-700 font-semibold uppercase tracking-widest text-sm">
              Farm Fresh Collection
            </p>

            <h1 className="text-4xl font-bold text-green-950 mt-3">
              Explore Our Products
            </h1>

            <p className="text-gray-600 mt-3">
              Fresh agricultural products directly from farmers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />

                <div className="p-5">
                  <p className="text-green-700 text-xs font-semibold">
                    {product.category}
                  </p>

                  <h2 className="text-lg font-bold text-gray-900 mt-2">
                    {product.name}
                  </h2>

                  <p className="text-green-800 font-bold text-xl mt-3">
                    ₹{product.price}
                    <span className="text-gray-500 text-sm font-normal">
                      / {product.unit}
                    </span>
                  </p>

                  <button className="w-full bg-green-700 text-white py-2.5 rounded-lg mt-4 hover:bg-green-800 transition">
                    View Product
                  </button>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Products
