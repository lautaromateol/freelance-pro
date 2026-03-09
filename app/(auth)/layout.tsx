type Props = {
  children: React.ReactNode
}

export default function AuthLayout({ children }: Props) {
  return (
    <main className="min-h-screen flex">
      {/* Left panel — dark violet branding */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[40%] flex-col justify-between bg-[hsl(263,55%,9%)] p-12 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-0 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
          <div className="absolute right-0 bottom-1/4 h-64 w-64 translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />
        </div>

        <div className="relative">
          <div className="font-display text-2xl font-bold text-white">FreelancePRO</div>
        </div>

        <div className="relative space-y-6">
          <blockquote className="space-y-4">
            <p className="font-display text-2xl font-medium text-white leading-snug">
              &ldquo;FreelancePRO has completely transformed how I handle my finances. It&apos;s the tool I&apos;ve always needed.&rdquo;
            </p>
            <footer className="text-violet-300 text-sm font-medium">
              Sarah Johnson — Graphic Designer
            </footer>
          </blockquote>

          <div className="flex gap-x-2">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="h-4 w-4 fill-amber-400" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>

        <div className="relative text-xs text-violet-400/60">
          &copy; {new Date().getFullYear()} FreelancePRO. All rights reserved.
        </div>
      </div>

      {/* Right panel — auth form */}
      <div className="flex flex-1 items-center justify-center bg-background px-4 py-12">
        {children}
      </div>
    </main>
  )
}
