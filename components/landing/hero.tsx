import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36" style={{ background: "hsl(263 55% 7%)" }}>
      {/* Grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(263 80% 70%) 1px, transparent 1px), linear-gradient(90deg, hsl(263 80% 70%) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Glow blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/3 top-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-violet-600/25 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-64 w-64 translate-x-1/3 translate-y-1/3 rounded-full bg-amber-400/20 blur-[80px]" />
      </div>

      <div className="container relative px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_560px] lg:gap-16 items-center">
          <div className="flex flex-col justify-center space-y-8">
            {/* Badge */}
            <div className="inline-flex w-fit items-center gap-x-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-4 py-1.5 text-sm font-medium text-violet-300 backdrop-blur-sm">
              <Zap className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              Built for modern freelancers
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl xl:text-7xl leading-[1.08]">
                Your finances,{" "}
                <span className="relative">
                  <span className="relative z-10 text-amber-400">finally</span>
                </span>
                <br />
                under control.
              </h1>
              <p className="max-w-[520px] text-lg text-slate-400 leading-relaxed">
                The all-in-one expense management platform designed specifically for freelancers — track, organize, and optimize your finances effortlessly.
              </p>
            </div>

            {/* CTA */}
            <div className="flex flex-col gap-3 min-[400px]:flex-row">
              <Button
                size="lg"
                className="bg-amber-400 hover:bg-amber-300 text-zinc-900 font-bold rounded-xl shadow-lg gap-x-2 text-base px-7"
                asChild
              >
                <Link href="/sign-in">
                  Start for free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="text-slate-300 hover:text-white hover:bg-white/8 rounded-xl border border-white/10 text-base px-7"
                asChild
              >
                <Link href="#features">See features</Link>
              </Button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-x-3 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {["SJ", "MC", "ER"].map((initials, i) => (
                  <div
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[hsl(263,55%,7%)] bg-gradient-to-br from-violet-400 to-violet-700 text-[10px] font-bold text-white"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <span>
                Trusted by{" "}
                <strong className="text-slate-200 font-semibold">2,400+</strong>{" "}
                freelancers worldwide
              </span>
            </div>
          </div>

          {/* Dashboard screenshot */}
          <div className="flex items-center justify-center">
            <div className="relative w-full">
              <div className="absolute inset-0 rounded-2xl bg-violet-500/20 blur-3xl scale-90" />
              <Image
                src="/dashboard.png"
                width={900}
                height={900}
                alt="FreelancePRO Dashboard"
                className="relative rounded-2xl border border-white/10 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
