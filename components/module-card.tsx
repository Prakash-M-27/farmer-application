"use client"

import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

interface ModuleCardProps {
  titleKey: string
  descKey: string
  href: string
  icon: LucideIcon
  variant?: "primary" | "secondary" | "accent"
}

export function ModuleCard({
  titleKey,
  descKey,
  href,
  icon: Icon,
  variant = "primary",
}: ModuleCardProps) {
  const { t } = useLanguage()

  const iconBgColors = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/20 text-secondary-foreground",
    accent: "bg-accent/10 text-accent",
  }

  return (
    <Card className="group relative overflow-hidden border-border bg-white/95 backdrop-blur-sm shadow-md transition-all hover:shadow-lg hover:-translate-y-1">
      <CardContent className="p-6">
        <div className="flex flex-col gap-4">
          <div
            className={cn(
              "flex h-14 w-14 items-center justify-center rounded-2xl",
              iconBgColors[variant]
            )}
          >
            <Icon className="h-7 w-7" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-foreground">{t(titleKey)}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t(descKey)}
            </p>
          </div>

          <Link href={href}>
            <Button className="w-full gap-2 mt-2 font-semibold">
              {t("open")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

