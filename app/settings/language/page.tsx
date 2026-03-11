"use client"

import Link from "next/link"
import { ArrowLeft, Languages, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"
import { BottomNav } from "@/components/bottom-nav"
import { cn } from "@/lib/utils"

export default function LanguageSettingsPage() {
  const { language, setLanguage, t } = useLanguage()

  const handleLanguageChange = (lang: "en" | "ta") => {
    setLanguage(lang)
    localStorage.setItem("userLanguage", lang)
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <header className="sticky top-0 z-50 border-b border-border bg-card shadow-sm">
        <div className="flex h-16 items-center gap-4 px-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-lg font-bold">{t("languageSettings")}</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-md">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Languages className="h-5 w-5" />
              {t("selectLanguage")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <button
              onClick={() => handleLanguageChange("en")}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-lg border-2 transition-colors",
                language === "en"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🇬🇧</span>
                <span className="font-medium">English</span>
              </div>
              {language === "en" && <Check className="h-5 w-5 text-primary" />}
            </button>

            <button
              onClick={() => handleLanguageChange("ta")}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-lg border-2 transition-colors",
                language === "ta"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🇮🇳</span>
                <span className="font-medium">தமிழ்</span>
              </div>
              {language === "ta" && <Check className="h-5 w-5 text-primary" />}
            </button>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  )
}
