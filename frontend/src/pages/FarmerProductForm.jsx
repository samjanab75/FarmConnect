
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './FarmerProductForm.css'

const initialFormData = {
  name: '',
  tamilName: '',
  varietyName: '',
  category: '',
  cultivationMethod: '',
  farmerName: '',
  village: '',
  district: '',
  price: '',
  unit: 'kg',
  quantity: '',
  harvestDate: '',
  description: '',
}

function FarmerProductForm() {
  const [formData, setFormData] = useState(initialFormData)
  const [productImage, setProductImage] = useState(null)
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  const handleImageChange = (event) => {
    const file = event.target.files[0]
    if (file) setProductImage(file)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!productImage) {
      setMessage('Please upload an actual product image.')
      return
    }

    const submittedProduct = {
      ...formData,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
      imageFileName: productImage.name,
      verificationStatus: 'pending',
      status: 'pending',
    }

    console.log('Farmer Product Submission:', submittedProduct)

    setMessage(
      'Your product details have been captured. Backend submission and admin verification will be connected next.'
    )

    setFormData(initialFormData)
    setProductImage(null)
    event.target.reset()
  }

  return (
    <>
      <Navbar />

      <main className="farmer-page">

        <div className="farmer-heading">
          <span className="farmer-eyebrow">FARMCONNECT FARMER PORTAL</span>
          <h1>Share Your Harvest</h1>
          <p>
            Every harvest has a story. Share yours with customers
            who value traditional local produce.
          </p>
        </div>

        <form className="farmer-form" onSubmit={handleSubmit}>

          {/* Product Information */}
          <section className="form-section">
            <div className="section-heading">
              <span className="section-number">01</span>
              <div>
                <h2>Product Information</h2>
                <p>Tell us about your traditional produce.</p>
              </div>
            </div>

            <div className="form-grid">

              <div className="form-field">
                <label>Product Name (English) *</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Country Brinjal"
                  required
                />
              </div>

              <div className="form-field">
                <label>Product Name (Tamil) *</label>
                <input
                  name="tamilName"
                  value={formData.tamilName}
                  onChange={handleChange}
                  placeholder="நாட்டு கத்திரிக்காய்"
                  required
                />
              </div>

              <div className="form-field">
                <label>Native Seed Variety *</label>
                <input
                  name="varietyName"
                  value={formData.varietyName}
                  onChange={handleChange}
                  placeholder="Enter actual seed variety"
                  required
                />
              </div>

              <div className="form-field">
                <label>Product Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  <option value="vegetables">நாட்டு காய்கறிகள்</option>
                  <option value="fruits">நாட்டு பழங்கள்</option>
                  <option value="grains">பாரம்பரிய தானியங்கள்</option>
                  <option value="greens">நாட்டு கீரைகள்</option>
                </select>
              </div>

            </div>
          </section>

          {/* Cultivation */}
          <section className="form-section">
            <div className="section-heading">
              <span className="section-number">02</span>
              <div>
                <h2>Cultivation Details</h2>
                <p>Be transparent about your farming practices.</p>
              </div>
            </div>

            <div className="form-field">
              <label>Cultivation Method *</label>
              <select
                name="cultivationMethod"
                value={formData.cultivationMethod}
                onChange={handleChange}
                required
              >
                <option value="">Select cultivation method</option>
                <option value="Traditional">Traditional Farming</option>
                <option value="Conventional">Conventional Farming</option>
              </select>
              <small>Both methods are accepted. Please provide accurate details.</small>
            </div>

            <div className="form-field description-field">
              <label>Product Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your seed variety, farming process and harvest journey..."
                rows="5"
                required
              />
            </div>
          </section>

          {/* Farmer Details */}
          <section className="form-section">
            <div className="section-heading">
              <span className="section-number">03</span>
              <div>
                <h2>Farmer Details</h2>
                <p>Help customers know where their food comes from.</p>
              </div>
            </div>

            <div className="form-grid">

              <div className="form-field">
                <label>Farmer Name *</label>
                <input
                  name="farmerName"
                  value={formData.farmerName}
                  onChange={handleChange}
                  placeholder="Enter farmer name"
                  required
                />
              </div>

              <div className="form-field">
                <label>Village *</label>
                <input
                  name="village"
                  value={formData.village}
                  onChange={handleChange}
                  placeholder="Enter village"
                  required
                />
              </div>

              <div className="form-field">
                <label>District *</label>
                <input
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  placeholder="Enter district"
                  required
                />
              </div>

            </div>
          </section>

          {/* Price and Harvest */}
          <section className="form-section">
            <div className="section-heading">
              <span className="section-number">04</span>
              <div>
                <h2>Price & Harvest</h2>
                <p>Provide your current price and stock details.</p>
              </div>
            </div>

            <div className="form-grid">

              <div className="form-field">
                <label>Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  min="0.01"
                  step="0.01"
                  required
                />
              </div>

              <div className="form-field">
                <label>Unit *</label>
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                >
                  <option value="kg">Kilogram (kg)</option>
                  <option value="dozen">Dozen</option>
                  <option value="piece">Piece</option>
                  <option value="bag">Bag</option>
                </select>
              </div>

              <div className="form-field">
                <label>Available Quantity *</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity"
                  min="0.01"
                  step="0.01"
                  required
                />
              </div>

              <div className="form-field">
                <label>Harvest Date *</label>
                <input
                  type="date"
                  name="harvestDate"
                  value={formData.harvestDate}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>
          </section>

          {/* Image Upload */}
          <section className="form-section">
            <div className="section-heading">
              <span className="section-number">05</span>
              <div>
                <h2>Product Image</h2>
                <p>Upload a real photograph of your produce.</p>
              </div>
            </div>

            <label className="upload-area">
              <span className="upload-icon">📷</span>
              <strong>Choose Product Image</strong>
              <span>JPG, PNG or WEBP</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                required
              />
            </label>

            {productImage && (
              <p className="selected-image">
                Selected: {productImage.name}
              </p>
            )}
          </section>

          {/* Verification */}
          <div className="verification-box">
            <span>🌱</span>
            <div>
              <h3>Product Verification</h3>
              <p>
                Only native-local traditional seed varieties are accepted.
                Hybrid and imported produce are not accepted. Traditional
                and conventional cultivation methods are both allowed.
                Your product remains pending until admin verifies the
                variety and submitted details.
              </p>
            </div>
          </div>

          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}

          <button type="submit" className="submit-product-btn">
            Submit Product for Verification
            <span>→</span>
          </button>

        </form>
      </main>

      <Footer />
    </>
  )
}

export default FarmerProductForm
