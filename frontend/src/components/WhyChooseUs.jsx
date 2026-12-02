
const benefits = [
  {
    number: '01',
    title: 'Direct Farm Access',
    description:
      'Connect directly with farmers and discover fresh products without unnecessary middlemen.',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    number: '02',
    title: 'Transparent Pricing',
    description:
      'Explore fair product prices and negotiate deals that benefit both farmers and buyers.',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    number: '03',
    title: 'Quality Products',
    description:
      'Discover a wide range of fresh vegetables, fruits, grains and agricultural products.',
    color: 'bg-lime-100 text-lime-700',
  },
  {
    number: '04',
    title: 'Secure Transactions',
    description:
      'Choose convenient payment options with a simple and reliable ordering experience.',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    number: '05',
    title: 'Easy Communication',
    description:
      'Connect with farmers and buyers to discuss products, prices and orders.',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    number: '06',
    title: 'Built for Everyone',
    description:
      'A marketplace designed for farmers, wholesalers, retailers and individual customers.',
    color: 'bg-rose-100 text-rose-700',
  },
]

function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-emerald-900 to-green-800 py-20 px-5">

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <span className="inline-block bg-green-700/50 text-green-200 px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase">
            The FarmConnect Advantage
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-white mt-5">
            Why Choose <span className="text-lime-300">FarmConnect?</span>
          </h2>

          <p className="text-green-100/80 max-w-2xl mx-auto mt-4 leading-relaxed">
            Bringing farmers, wholesalers, retailers and customers
            together through a smarter agricultural marketplace.
          </p>

        </div>

        {/* Benefit Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {benefits.map((benefit) => (
            <div
              key={benefit.number}
              className="group bg-white rounded-2xl p-7 border border-white/20 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >

              <div className="flex items-center justify-between mb-6">

                <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold text-xl ${benefit.color}`}>
                  {benefit.number}
                </div>

                <span className="text-gray-200 text-4xl font-bold group-hover:text-green-200 transition">
                  +
                </span>

              </div>

              <h3 className="text-xl font-bold text-green-950 mb-3">
                {benefit.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {benefit.description}
              </p>

              <div className="w-12 h-1 bg-green-500 rounded-full mt-6 group-hover:w-20 transition-all duration-300"></div>

            </div>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="mt-14 text-center">
          <p className="text-lime-200 text-lg font-semibold">
            Better Connections. Fair Opportunities. Stronger Agriculture.
          </p>
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
