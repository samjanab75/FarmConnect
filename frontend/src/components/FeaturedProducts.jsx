
import { useRef } from 'react'

import tomatoes from '../assets/tomatoes.png'
import onions from '../assets/onions.png'
import potatoes from '../assets/potatoes.png'
import bananas from '../assets/bananas.png'

import './FeaturedProducts.css'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

const products = [
  {
    id: 1,
    name: 'Fresh Tomatoes',
    price: 30,
    unit: '/ kg',
    image: tomatoes,
    farmer: 'Local Farmer',
  },
  {
    id: 2,
    name: 'Fresh Onions',
    price: 40,
    unit: '/ kg',
    image: onions,
    farmer: 'Local Farmer',
  },
  {
    id: 3,
    name: 'Fresh Potatoes',
    price: 25,
    unit: '/ kg',
    image: potatoes,
    farmer: 'Local Farmer',
  },
  {
    id: 4,
    name: 'Fresh Bananas',
    price: 50,
    unit: '/ dozen',
    image: bananas,
    farmer: 'Local Farmer',
  },
]

function FeaturedProducts() {
const { addToCart } = useContext(CartContext)
  // Reference to product carousel
  const productCarouselRef = useRef(null)

  // Scroll left
  const scrollLeft = () => {
    productCarouselRef.current.scrollBy({
      left: -300,
      behavior: 'smooth',
    })
  }

  // Scroll right
  const scrollRight = () => {
    productCarouselRef.current.scrollBy({
      left: 300,
      behavior: 'smooth',
    })
  }

  return (
    <section className="featured-section">
      <div className="featured-container">

        <div className="featured-heading">
          <p>FRESH FROM FARM</p>
          <h2>Featured Products</h2>
          <span>Discover fresh products directly from farmers.</span>
        </div>

        {/* Carousel Controls */}
        <div className="product-controls">

          <button
            className="product-arrow"
            onClick={scrollLeft}
            aria-label="Previous products"
          >
            &#10094;
          </button>

          <button
            className="product-arrow"
            onClick={scrollRight}
            aria-label="Next products"
          >
            &#10095;
          </button>

        </div>

        {/* Product Carousel */}
        <div
          className="products-grid"
          ref={productCarouselRef}
        >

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

               <button onClick={() => addToCart(product)}>
  Add to Cart
</button>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default FeaturedProducts
