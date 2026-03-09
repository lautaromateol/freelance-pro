"use client"
import Image from "next/image"
import { useUser } from "@clerk/nextjs"
import { Skeleton } from "./ui/skeleton"

export function UserCard() {

  const { isLoaded, user } = useUser()

  if (!isLoaded) {
    return (
      <div className="flex items-center gap-x-3 px-3 mt-4 mb-2">
        <Skeleton className="rounded-full size-9 shrink-0 bg-sidebar-accent" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="w-24 h-3 bg-sidebar-accent" />
          <Skeleton className="w-32 h-3 bg-sidebar-accent" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-x-3 px-3 mt-4 mb-2">
      <div className="relative shrink-0">
        <Image
          src={user?.imageUrl || ""}
          alt={user?.firstName || ""}
          width={36}
          height={36}
          className="rounded-full ring-2 ring-sidebar-primary/40"
        />
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-sidebar-background" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-sidebar-foreground truncate">
          {user?.firstName} {user?.lastName}
        </p>
        <p className="text-xs text-sidebar-muted-foreground truncate">
          {user?.emailAddresses[0].emailAddress}
        </p>
      </div>
    </div>
  )
}
