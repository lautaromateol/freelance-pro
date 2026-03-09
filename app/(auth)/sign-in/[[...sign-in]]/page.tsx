"use client";
import { SignIn } from "@clerk/nextjs";
import Link from "next/link";

export default function SignInPage() {
  return (
    <div className="flex flex-col items-center gap-y-4 w-full max-w-sm">
      <div className="w-full rounded-2xl border border-border bg-white shadow-card overflow-hidden">
        <SignIn appearance={{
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
        Don&apos;t have an account?{" "}
        <Link href="/sign-up" className="font-semibold text-primary hover:underline underline-offset-4">
          Sign up now
        </Link>
      </p>
    </div>
  )
}
