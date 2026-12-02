
import heroImage from '../assets/farmconnect-hero.png'

function Hero() {
  return (
    <section className="relative w-full min-h-[400px] md:min-h-[460px] flex items-center overflow-hidden">

      {/* Background Image */}
      <img
        src={heroImage}
        alt="FarmConnect agricultural farm"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-12">

        <div className="max-w-3xl">

          <p className="text-green-300 font-semibold tracking-widest uppercase mb-4 text-sm">
            Fresh From Farm
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            From Farm to Market,
            <span className="block text-green-300">
              Directly.
            </span>
          </h1>

          <p className="text-gray-100 text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
            Discover fresh farm products, connect with local farmers
            and enjoy a transparent agricultural marketplace.
          </p>

          <p className="text-green-100 text-sm mt-7">
            🌱 Supporting Farmers • Connecting Buyers • Growing Together
          </p>

        </div>

      </div>

    </section>
  )
}

export default Hero
