import { Toaster } from "sonner"
import { AppSidebar } from "@/components/app-sidebar"
import { AccountFilter } from "@/components/account-filter"
import { DateFilter } from "@/components/date-filter"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { DialogProvider } from "@/providers/dialog-provider"
import { SheetProvider } from "@/providers/sheet-provider"
import { SidebarProvider } from "@/providers/sidebar-provider"

type Props = {
  children: React.ReactNode
}

export default function DashboardLayout({ children }: Props) {
  return (
    <SidebarProvider>
      <div className="w-full min-h-screen flex bg-secondary/50">
        <AppSidebar />
        <div className="flex w-full flex-col">
          {/* Top bar */}
          <header className="sticky top-0 z-40 flex items-center gap-x-3 border-b border-border bg-white/90 backdrop-blur-md px-4 lg:px-6 h-14">
            <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-x-2 flex-wrap">
              <DateFilter />
              <AccountFilter />
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 p-4 lg:p-6">
            <Toaster richColors />
            <SheetProvider />
            <DialogProvider />
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
