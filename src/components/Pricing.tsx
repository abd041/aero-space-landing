const plans = [
  {
    name: "Starter",
    description: "Perfect for side projects and small teams",
    price: "Free",
    period: "forever",
    features: [
      "Up to 3 team members",
      "1 project",
      "500 build minutes/month",
      "Community support",
    ],
    cta: "Get started",
    popular: false,
    accent: false,
  },
  {
    name: "Pro",
    description: "For growing teams that ship often",
    price: "$29",
    period: "per month",
    features: [
      "Up to 10 team members",
      "Unlimited projects",
      "10,000 build minutes/month",
      "Priority support",
      "SSO & advanced security",
      "Custom domains",
    ],
    cta: "Start free trial",
    popular: true,
    accent: true,
  },
  {
    name: "Enterprise",
    description: "For organizations with advanced needs",
    price: "Custom",
    period: "contact us",
    features: [
      "Unlimited team members",
      "Unlimited everything",
      "Dedicated support",
      "SLA guarantee",
      "On-premise option",
      "Custom integrations",
    ],
    cta: "Contact sales",
    popular: false,
    accent: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-center">
          Simple, transparent pricing
        </h2>
        <p className="mt-3 text-slate-600 text-center max-w-2xl mx-auto">
          Start free. Upgrade when you're ready. No hidden fees.
        </p>
        <div className="mt-14 grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-6 sm:p-8 flex flex-col transition-all duration-300 ${
                plan.accent
                  ? "border-blue-500/50 bg-gradient-to-b from-blue-50/50 to-white shadow-lg shadow-blue-500/10 scale-[1.02] md:scale-105"
                  : "border-slate-200 bg-white shadow-card hover:shadow-soft hover:border-slate-300"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-semibold">
                  Most popular
                </div>
              )}
              <h3 className="font-display font-semibold text-slate-900 text-lg">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{plan.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold text-slate-900">
                  {plan.price}
                </span>
                <span className="text-slate-500 text-sm">{plan.period}</span>
              </div>
              <ul className="mt-6 space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                    <svg className="w-5 h-5 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-8 inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  plan.accent
                    ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/25"
                    : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
