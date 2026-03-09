"use client"
import { useClerk } from "@clerk/nextjs";
import { Button } from "./ui/button";
import { LogOut } from "lucide-react";

export function SignOutButton() {

  const { signOut } = useClerk()

  return (
    <Button
      variant="ghost"
      className="w-full justify-start gap-x-2 text-sidebar-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
      onClick={() => signOut({ redirectUrl: "/sign-in" })}
    >
      <LogOut className="h-4 w-4" />
      Sign out
    </Button>
  )
}
