const useCases = [
  {
    title: "Startups & scale-ups",
    description: "Ship faster without hiring a DevOps team. Focus on product while we handle the pipeline.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    cta: "For startups",
  },
  {
    title: "Engineering teams",
    description: "Standardize deployments across squads. One platform, consistent workflows, fewer surprises.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    cta: "For teams",
  },
  {
    title: "Enterprises",
    description: "Compliance, SSO, and dedicated support. Scale with confidence and keep security first.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    cta: "For enterprises",
  },
]

export default function UseCases() {
  return (
    <section id="use-cases" className="py-20 sm:py-28 bg-slate-50/50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-center">
          Built for every stage
        </h2>
        <p className="mt-3 text-slate-600 text-center max-w-2xl mx-auto">
          Whether you're a small team or a global organization, Aero Space scales with you.
        </p>
        <div className="mt-14 grid sm:grid-cols-3 gap-6 lg:gap-8">
          {useCases.map((uc) => (
            <div
              key={uc.title}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-card hover:shadow-soft hover:border-slate-200 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                {uc.icon}
              </div>
              <h3 className="mt-5 font-display font-semibold text-slate-900 text-lg">
                {uc.title}
              </h3>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                {uc.description}
              </p>
              <a
                href="#pricing"
                className="mt-6 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
              >
                {uc.cta}
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
