
function Footer() {
  return (
    <footer className="bg-green-950 text-white pt-12 pb-6 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold">
              Farm<span className="text-green-400">Connect</span>
            </h2>

            <p className="text-green-100 text-sm mt-4 leading-relaxed">
              Connecting farmers and buyers through a
              transparent agricultural marketplace.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3 text-green-100 text-sm">
              <li><a href="/" className="hover:text-green-400">Home</a></li>
              <li><a href="#products" className="hover:text-green-400">Products</a></li>
              <li><a href="#about" className="hover:text-green-400">About Us</a></li>
              <li><a href="#contact" className="hover:text-green-400">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Marketplace</h3>
            <ul className="space-y-3 text-green-100 text-sm">
              <li>Fresh Vegetables</li>
              <li>Fresh Fruits</li>
              <li>Quality Grains</li>
              <li>Farm Direct Products</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-green-100 text-sm">
              <li>📍 Connecting Local Farmers</li>
              <li>📧 support@farmconnect.com</li>
              <li>🌱 Growing Together</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-green-800 mt-10 pt-5 text-center">
          <p className="text-green-200 text-sm">
            © {new Date().getFullYear()} FarmConnect. All rights reserved.
          </p>
          <p className="text-green-400 text-xs mt-2">
            From Farm to Market, Directly.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
