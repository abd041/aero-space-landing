const testimonials = [
  {
    quote: "Aero Space completely changed how we deploy. What used to take hours now takes minutes. Our team can't imagine going back.",
    author: "Sarah Chen",
    role: "CTO, TechFlow",
    rating: 5,
    avatar: "SC",
  },
  {
    quote: "The best investment we've made in our dev workflow. Clean, fast, and our engineers actually enjoy using it.",
    author: "Marcus Webb",
    role: "Engineering Lead, ScaleUp",
    rating: 5,
    avatar: "MW",
  },
  {
    quote: "We cut our release cycle in half. Support is responsive and the product keeps getting better. Highly recommend.",
    author: "Elena Rodriguez",
    role: "VP Product, CloudNine",
    rating: 5,
    avatar: "ER",
  },
]

function StarRating({ stars }: { stars: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${stars} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < stars ? 'text-amber-400' : 'text-slate-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-center">
          Loved by teams worldwide
        </h2>
        <p className="mt-3 text-slate-600 text-center max-w-2xl mx-auto">
          See why thousands of teams trust Aero Space to ship faster and with confidence.
        </p>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="bg-slate-50/80 rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-soft hover:shadow-card hover:border-slate-200 transition-all duration-300"
            >
              <StarRating stars={t.rating} />
              <blockquote className="mt-4 text-slate-700 leading-relaxed">
                "{t.quote}"
              </blockquote>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{t.author}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
