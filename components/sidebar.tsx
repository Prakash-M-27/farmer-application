"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Home, MessageCircle, Cloud, TrendingUp, User, Settings, Menu, X, Lock, Languages, LogOut, Database } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

const navItems = [
  { key: "home", href: "/", icon: Home },
  { key: "askAI", href: "/assistant", icon: MessageCircle },
  { key: "weather", href: "/climate", icon: Cloud },
  { key: "market", href: "/market", icon: TrendingUp },
  { key: "farmMemory", href: "/memory", icon: Database },
  { key: "profile", href: "/profile", icon: User },
]

const settingsItems = [
  { key: "changePassword", href: "/settings/change-password", icon: Lock },
  { key: "languageSettings", href: "/settings/language", icon: Languages },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userData")
    router.push("/login")
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold">{t("appTitle")}</h2>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
            const Icon = item.icon
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{t(item.key)}</span>
              </Link>
            )
          })}
        </div>

        <div className="pt-4 mt-4 border-t">
          <div className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-muted-foreground">
            <Settings className="h-4 w-4" />
            {t("settings")}
          </div>
          {settingsItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{t(item.key)}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      <div className="p-4 border-t">
        <Button
          variant="outline"
          className="w-full justify-start gap-3"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5" />
          {t("logout")}
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Sidebar */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-72">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 border-r bg-white/95 backdrop-blur-sm">
        <SidebarContent />
      </aside>
    </>
  )
}
