import { ArrowLeftRight, Banknote, BarChart3, Calendar, Folders, LayoutGrid, Users } from "lucide-react"
import { NavItem } from "./nav-item"
import { UserCard } from "./user-card"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarSeparator } from "./ui/sidebar"
import { SignOutButton } from "./sign-out-button"
import { Logo } from "./logo"

const routes = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: <BarChart3 />
  },
  {
    label: "Accounts",
    href: "/dashboard/accounts",
    icon: <Banknote />
  },
  {
    label: "Categories",
    href: "/dashboard/categories",
    icon: <LayoutGrid />
  },
  {
    label: "Clients",
    href: "/dashboard/clients",
    icon: <Users />
  },
  {
    label: "Transactions",
    href: "/dashboard/transactions",
    icon: <ArrowLeftRight />
  },
  {
    label: "Projects",
    href: "/dashboard/projects",
    icon: <Folders />
  }
]

export function AppSidebar() {

  return (
    <Sidebar className="border-r-0">
      <SidebarHeader className="pb-0">
        {/* Brand */}
        <div className="flex items-center px-3 pt-4 pb-2">
          <Logo textClassName="text-sidebar-foreground" />
        </div>
        {/* User */}
        <UserCard />
        <SidebarSeparator className="bg-sidebar-border mt-3" />
      </SidebarHeader>
      <SidebarContent className="pt-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-muted-foreground px-3 mb-1">
            Platform
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-y-0.5">
              {routes.map((route) => (
                <NavItem
                  key={route.href}
                  label={route.label}
                  icon={route.icon}
                  href={route.href}
                />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator className="bg-sidebar-border my-2" />
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-muted-foreground px-3 mb-1">
            Others
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <NavItem
                label="Calendar"
                icon={<Calendar />}
                href="/dashboard/calendar"
              />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border pt-2 pb-3">
        <SignOutButton />
      </SidebarFooter>
    </Sidebar>
  )
}
