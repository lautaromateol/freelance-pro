import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="relative overflow-hidden py-28 bg-violet-600">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-amber-400/20 blur-[80px]" />
        <div className="absolute left-0 bottom-0 h-48 w-48 -translate-x-1/3 translate-y-1/3 rounded-full bg-white/10 blur-[60px]" />
      </div>
      <div className="container relative px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center space-y-6">
          <div className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white/90">
            Get started today — it&apos;s free
          </div>
          <h2 className="text-4xl font-extrabold text-white md:text-5xl tracking-tight leading-tight">
            Ready to take control of your freelance finances?
          </h2>
          <p className="text-violet-200 text-lg max-w-lg mx-auto">
            Join thousands of freelancers who simplified their expense management and stopped losing money.
          </p>
          <Button
            size="lg"
            className="bg-amber-400 hover:bg-amber-300 text-zinc-900 font-bold rounded-xl shadow-lg gap-x-2 text-base px-8"
            asChild
          >
            <Link href="/sign-in">
              Start for free now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
