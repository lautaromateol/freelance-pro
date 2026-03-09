"use client"
import { SignUp } from "@clerk/nextjs";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center gap-y-4 w-full max-w-sm">
      <div className="w-full rounded-2xl border border-border bg-white shadow-card overflow-hidden">
        <SignUp appearance={{
          variables: {
            colorPrimary: "hsl(263, 67%, 44%)",
            borderRadius: "0.75rem",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          },
          elements: {
            rootBox: {
              width: "100%",
            },
            card: {
              boxShadow: "none",
              border: "none",
              borderRadius: "0",
              maxWidth: "none",
            },
            cardBox: {
              boxShadow: "none",
              border: "none",
              width: "100%",
            },
            footer: {
              display: "none",
            },
          }
        }} />
      </div>
      <p className="text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-semibold text-primary hover:underline underline-offset-4">
          Sign in now
        </Link>
      </p>
    </div>
  )
}
