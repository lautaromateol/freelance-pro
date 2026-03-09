"use client"
import Link from "next/link"
import { cloneElement } from "react"
import { SidebarMenuButton, SidebarMenuItem } from "./ui/sidebar"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

type Props = {
  href: string,
  icon: JSX.Element,
  label: string
}

export function NavItem({ href, icon, label }: Props) {

  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild>
        <Link
          href={href}
          className={cn(
            "flex items-center gap-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150",
            isActive
              ? "bg-sidebar-accent text-sidebar-active-foreground"
              : "text-sidebar-foreground hover:bg-sidebar-hover hover:text-sidebar-accent-foreground"
          )}
        >
          {cloneElement(icon, {
            className: cn(
              "h-4 w-4 shrink-0 transition-colors",
              isActive ? "text-sidebar-primary" : "text-sidebar-icon group-hover:text-sidebar-icon-hover"
            )
          })}
          <span>{label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}
