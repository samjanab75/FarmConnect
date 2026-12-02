
import tomatoes from '../assets/tomatoes.png'
import onions from '../assets/onions.png'
import potatoes from '../assets/potatoes.png'
import bananas from '../assets/bananas.png'

import './FeaturedProducts.css'

const products = [
  {
    id: 1,
    name: 'Fresh Tomatoes',
    price: '₹30',
    unit: '/ kg',
    image: tomatoes,
    farmer: 'Local Farmer',
  },
  {
    id: 2,
    name: 'Fresh Onions',
    price: '₹40',
    unit: '/ kg',
    image: onions,
    farmer: 'Local Farmer',
  },
  {
    id: 3,
    name: 'Fresh Potatoes',
    price: '₹25',
    unit: '/ kg',
    image: potatoes,
    farmer: 'Local Farmer',
  },
  {
    id: 4,
    name: 'Fresh Bananas',
    price: '₹50',
    unit: '/ dozen',
    image: bananas,
    farmer: 'Local Farmer',
  },
]

function FeaturedProducts() {
  return (
    <section className="featured-section">
      <div className="featured-container">

        <div className="featured-heading">
          <p>FRESH FROM FARM</p>
          <h2>Featured Products</h2>
          <span>Discover fresh products directly from farmers.</span>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div className="product-info">
                <p className="farmer-name">{product.farmer}</p>
                <h3>{product.name}</h3>

                <div className="product-price">
                  <strong>{product.price}</strong>
                  <span>{product.unit}</span>
                </div>

                <button>View Product</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default FeaturedProducts
