export default function FinalCTA() {
  return (
    <section className="py-20 sm:py-28 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_120%,rgba(59,130,246,0.15),transparent)]" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          Ready to transform how you ship?
        </h2>
        <p className="mt-5 text-lg text-slate-300 max-w-xl mx-auto">
          Join thousands of teams who deploy faster and sleep better. Start your free trial today—no credit card required.
        </p>
        <div className="mt-10">
          <a
            href="#pricing"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-900 bg-white rounded-xl shadow-lg hover:bg-slate-100 hover:scale-[1.02] transition-all duration-200"
          >
            Get started free
          </a>
        </div>
      </div>
    </section>
  )
}
