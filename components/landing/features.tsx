import { BarChart3, CreditCard, Shield, TrendingUp, Users, Zap } from "lucide-react"

const FEATURES = [
  {
    icon: <CreditCard className="h-6 w-6" />,
    color: "bg-violet-100 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
    title: "Expense Tracking",
    desc: "Automatically categorize and track all your business expenses in one place.",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    color: "bg-amber-100 text-amber-600 group-hover:bg-amber-500 group-hover:text-white",
    title: "Financial Reports",
    desc: "Generate detailed reports to understand your financial health at a glance.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    color: "bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    title: "Secure Storage",
    desc: "Keep all your financial documents and receipts securely stored in the cloud.",
  },
  {
    icon: <TrendingUp className="h-6 w-6" />,
    color: "bg-sky-100 text-sky-600 group-hover:bg-sky-600 group-hover:text-white",
    title: "Profit Insights",
    desc: "See exactly where your money goes and identify opportunities to increase margins.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    color: "bg-rose-100 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
    title: "Client Management",
    desc: "Organize clients, projects, and billing in one unified workspace.",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    color: "bg-violet-100 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
    title: "Instant Setup",
    desc: "Go from sign-up to fully operational in under 4 minutes — no onboarding calls needed.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-28 bg-white">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="inline-block rounded-full bg-violet-100 px-4 py-1.5 text-sm font-semibold text-violet-700 tracking-wide">
            Features
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900 md:text-5xl">
            Everything you need,{" "}
            <span className="text-violet-600">nothing you don&apos;t</span>
          </h2>
          <p className="mx-auto max-w-[600px] text-slate-500 text-lg leading-relaxed">
            Our platform simplifies expense tracking, invoicing, and financial reporting so you can focus on what you do best.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-zinc-100 bg-white p-7 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:border-violet-200"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl mb-5 transition-colors duration-200 ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-2">{feature.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
