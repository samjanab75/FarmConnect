
import { Link } from 'react-router-dom'
import heroImage from '../assets/farmconnect-hero.png'

function Hero() {
  return (
    <section className="relative isolate min-h-[520px] sm:min-h-[600px] lg:min-h-[650px] flex items-center overflow-hidden bg-[#263923]">

      {/* Background Image */}
      <img
        src={heroImage}
        alt="FarmConnect traditional farming landscape"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Heritage Colour Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#172719]/90 via-[#263923]/70 to-[#263923]/20" />

      {/* Decorative Background */}
      <div className="absolute right-[-70px] top-10 -z-10 text-[180px] opacity-10 sm:text-[250px]">
        🌿
      </div>

      {/* Hero Content */}
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">

        <div className="max-w-3xl">

          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e9ddc4]/40 bg-[#e9ddc4]/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-[#e9ddc4] sm:text-sm">
            <span>🌾</span>
            ROOTED IN TRADITION
          </p>

          <h1 className="text-4xl font-bold leading-tight text-[#f8f5ed] sm:text-5xl md:text-6xl lg:text-7xl">
            Namma Mann.
            <span className="mt-2 block text-[#d5b77a]">
              Namma Unavu.
            </span>
            <span className="mt-2 block text-[#f8f5ed]">
              Namma Vivasaayi.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#f4eee1] sm:text-lg">
            Discover traditional native produce, connect directly with
            farmers and celebrate the rich agricultural heritage of Tamil Nadu.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            <Link
              to="/products"
              className="rounded-md bg-[#d5b77a] px-7 py-4 text-center font-semibold text-[#263923] transition duration-300 hover:bg-[#e9ddc4] hover:shadow-lg"
            >
              Explore Products →
            </Link>

            <Link
              to="/farmer/add-product"
              className="rounded-md border border-[#e9ddc4]/70 px-7 py-4 text-center font-semibold text-[#f8f5ed] transition duration-300 hover:bg-[#f8f5ed] hover:text-[#263923]"
            >
              Join as Farmer
            </Link>

          </div>

          <p className="mt-9 text-sm tracking-wide text-[#e9ddc4]">
            Growing with Tradition • Connecting with Trust
          </p>

        </div>
      </div>
    </section>
  )
}

export default Hero
