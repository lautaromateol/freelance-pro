import Link from "next/link"

const SOCIAL_ICONS = [
  <path key="fb" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  <path key="tw" d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />,
  <>
    <path key="li1" d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect key="li2" width="4" height="12" x="2" y="9" />
    <circle key="li3" cx="4" cy="4" r="2" />
  </>,
]

const FOOTER_LINKS = [
  { label: "Product", links: ["Features", "Pricing", "Integrations", "FAQ"] },
  { label: "Company", links: ["About", "Blog", "Careers", "Contact"] },
  { label: "Legal", links: ["Privacy", "Terms", "Security"] },
]

export function LandingFooter() {
  return (
    <footer className="bg-zinc-950 py-14">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <span className="text-xl font-bold text-white tracking-tight">FreelancePRO</span>
            <p className="max-w-[360px] text-sm text-zinc-500 leading-relaxed">
              Simplifying expense management for freelancers worldwide. Track, organize, and optimize your finances with ease.
            </p>
            <div className="flex gap-4">
              {SOCIAL_ICONS.map((paths, idx) => (
                <Link key={idx} href="#" className="text-zinc-600 hover:text-violet-400 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {paths}
                  </svg>
                </Link>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 text-sm">
            {FOOTER_LINKS.map((col) => (
              <div key={col.label} className="space-y-3">
                <h3 className="font-semibold text-zinc-400 text-xs uppercase tracking-wider">{col.label}</h3>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-zinc-600 hover:text-violet-400 transition-colors">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-zinc-800 pt-8 text-center text-sm text-zinc-700">
          &copy; {new Date().getFullYear()} FreelancePRO. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
