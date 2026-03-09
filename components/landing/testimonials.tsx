import { Star } from "lucide-react"

const TESTIMONIALS = [
  {
    quote: "FreelancePRO completely changed how I manage my finances. I used to spend hours each month organizing receipts. Now it's all automated!",
    name: "Sarah Johnson",
    role: "Graphic Designer",
    initials: "SJ",
    accent: "from-violet-500 to-violet-700",
  },
  {
    quote: "The tax preparation features alone are worth the subscription. I saved so much time during tax season, and the reports helped me find deductions I'd have missed.",
    name: "Michael Chen",
    role: "Web Developer",
    initials: "MC",
    accent: "from-amber-500 to-orange-600",
  },
  {
    quote: "Juggling multiple clients used to be a nightmare. FreelancePRO lets me track expenses by project and client — invoicing has never been simpler.",
    name: "Emma Rodriguez",
    role: "Marketing Consultant",
    initials: "ER",
    accent: "from-emerald-500 to-teal-600",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-28" style={{ background: "hsl(263 45% 10%)" }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(hsl(263 80% 70%) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="inline-block rounded-full bg-violet-400/15 px-4 py-1.5 text-sm font-semibold text-violet-300 border border-violet-400/20">
            Testimonials
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Freelancers{" "}
            <span className="text-amber-400">love</span>{" "}
            FreelancePRO
          </h2>
          <p className="mx-auto max-w-[560px] text-slate-400 text-lg">
            See what real freelancers are saying about how FreelancePRO transformed their finances.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between rounded-2xl border border-white/8 bg-white/5 p-7 backdrop-blur-sm hover:bg-white/8 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              </div>
              <div className="mt-6 flex items-center gap-x-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${t.accent} text-xs font-bold text-white shrink-0 ring-2 ring-white/10`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
