
import vegetables from '../assets/vegetables.png'
import fruits from '../assets/fruits.png'
import grains from '../assets/grains.png'
import leafyVegetables from '../assets/leafy-vegetables.png'

import './CategorySection.css'

const categories = [
  {
    name: 'Vegetables',
    image: vegetables,
    description: 'Fresh farm vegetables',
  },
  {
    name: 'Fruits',
    image: fruits,
    description: 'Fresh seasonal fruits',
  },
  {
    name: 'Grains',
    image: grains,
    description: 'Quality farm grains',
  },
  {
    name: 'Leafy Vegetables',
    image: leafyVegetables,
    description: 'Fresh leafy greens',
  },
]

function CategorySection() {
  return (
    <section className="category-section">

      <div className="category-container">

        <div className="category-heading">
          <p className="text-green-700 text-xs font-semibold uppercase tracking-widest">
            Explore Farm Products
          </p>

          <h2 className="text-3xl font-bold text-green-950 mt-2">
            Shop by Category
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Fresh products directly from farmers.
          </p>
        </div>

        <div className="category-grid">

          {categories.map((category) => (
            <div className="category-card" key={category.name}>

              <img
                src={category.image}
                alt={category.name}
              />

              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default CategorySection
