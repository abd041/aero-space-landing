import { useState } from "react"

const faqs = [
  {
    question: "How does the free trial work?",
    answer: "Start with a 14-day free trial of Pro. No credit card required. You get full access to all Pro features. If you don't need them after the trial, you can stay on the free Starter plan.",
  },
  {
    question: "Can I change plans later?",
    answer: "Yes. You can upgrade or downgrade at any time. When you upgrade, we prorate the remainder of your billing period. When you downgrade, the change takes effect at the end of your current cycle.",
  },
  {
    question: "What counts as a build minute?",
    answer: "Build minutes are the time your pipelines spend running (build, test, deploy). Idle time and queue time are not counted. We round to the nearest minute per job.",
  },
  {
    question: "Do you offer annual billing?",
    answer: "Yes. Annual billing is available for Pro and Enterprise. You get 2 months free when you pay annually—that's 14 months for the price of 12.",
  },
  {
    question: "Is my data secure?",
    answer: "We're SOC 2 Type II certified and encrypt all data at rest and in transit. We never store your source code; we only access repositories with read-only permissions to run your pipelines.",
  },
]

function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="border-b border-slate-200 last:border-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left font-medium text-slate-900 hover:text-blue-600 transition-colors"
        aria-expanded={isOpen}
      >
        {question}
        <span
          className={`ml-4 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          isOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="pb-5 text-slate-600 text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 sm:py-28 bg-slate-50/50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-center">
          Frequently asked questions
        </h2>
        <p className="mt-3 text-slate-600 text-center">
          Everything you need to know before getting started.
        </p>
        <div className="mt-12 bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
          <div className="divide-y divide-slate-100 px-6 sm:px-8">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
