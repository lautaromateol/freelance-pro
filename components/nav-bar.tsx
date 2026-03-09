"use client"
import Link from "next/link";
import { Logo } from "@/components/logo";
import { useUser } from "@clerk/nextjs";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

export function NavBar() {

  const { isLoaded, isSignedIn } = useUser()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/90 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Logo />
        <div className="flex items-center gap-x-6">
          <nav className="hidden md:flex gap-6">
            <Link
              href="#features"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full"
            >
              Features
            </Link>
            <Link
              href="#testimonials"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full"
            >
              Testimonials
            </Link>
          </nav>
          {isLoaded && (
            <Link href={`${isSignedIn ? "/dashboard" : "/sign-in"}`}>
              <Button
                size="sm"
                className="rounded-full gap-x-1.5 bg-primary hover:bg-primary/90 text-white font-medium shadow-sm"
              >
                {isSignedIn ? "Dashboard" : "Sign in"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
