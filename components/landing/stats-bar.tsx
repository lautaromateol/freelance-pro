const STATS = [
  { value: "2,400+", label: "Active freelancers" },
  { value: "$18M+", label: "Expenses tracked" },
  { value: "98%", label: "Customer satisfaction" },
  { value: "4 min", label: "Average setup time" },
]

export function StatsBar() {
  return (
    <section className="border-y border-violet-100 bg-violet-50">
      <div className="container px-4 md:px-6 py-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 text-center">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-extrabold text-violet-700">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
