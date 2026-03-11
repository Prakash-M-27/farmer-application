"use client"

import { useCallback } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  User,
  MapPin,
  Phone,
  Sprout,
  Settings,
  HelpCircle,
  LogOut,
  Mic,
  MicOff,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"
import { useVoice } from "@/hooks/use-voice"
import { BottomNav } from "@/components/bottom-nav"
import { cn } from "@/lib/utils"

const profileData = {
  name: { en: "Rajan Kumar", ta: "ராஜன் குமார்" },
  location: { en: "Madurai, Tamil Nadu", ta: "மதுரை, தமிழ்நாடு" },
  phone: "+91 98765 43210",
  crops: { en: "Groundnut, Rice, Sugarcane", ta: "நிலக்கடலை, அரிசி, கரும்பு" },
  landSize: { en: "5 Acres", ta: "5 ஏக்கர்" },
}

const menuItems = [
  { icon: Settings, labelEn: "Settings", labelTa: "அமைப்புகள்", href: "#" },
  { icon: HelpCircle, labelEn: "Help & Support", labelTa: "உதவி & ஆதரவு", href: "#" },
  { icon: LogOut, labelEn: "Logout", labelTa: "வெளியேறு", href: "#" },
]

export default function ProfilePage() {
  const { language, t } = useLanguage()

  const handleVoiceResult = useCallback((transcript: string) => {
    console.log("Voice command:", transcript)
  }, [])

  const { isListening, startListening, stopListening } = useVoice({
    language: language === "en" ? "en-US" : "ta-IN",
    onResult: handleVoiceResult,
  })

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card shadow-sm">
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="shrink-0">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-lg font-bold text-foreground">{t("profile")}</h1>
            </div>
          </div>
          <Button
            size="icon"
            variant={isListening ? "destructive" : "default"}
            className={cn(
              "h-12 w-12 rounded-full shadow-lg",
              isListening && "animate-pulse ring-4 ring-destructive/30"
            )}
            onClick={isListening ? stopListening : startListening}
          >
            {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Profile Card */}
        <Card className="border-border bg-card shadow-md overflow-hidden">
          <div className="h-24 bg-gradient-to-r from-primary to-primary/70" />
          <CardContent className="relative pt-0 pb-6">
            <div className="flex flex-col items-center -mt-12">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-card bg-primary shadow-lg">
                <User className="h-12 w-12 text-primary-foreground" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-foreground">
                {language === "en" ? profileData.name.en : profileData.name.ta}
              </h2>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                <MapPin className="h-4 w-4" />
                <span>{language === "en" ? profileData.location.en : profileData.location.ta}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Info Cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-border bg-card shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/20">
                  <Phone className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    {language === "en" ? "Phone" : "தொலைபேசி"}
                  </p>
                  <p className="font-medium text-foreground">{profileData.phone}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Sprout className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    {language === "en" ? "Land Size" : "நில அளவு"}
                  </p>
                  <p className="font-medium text-foreground">
                    {language === "en" ? profileData.landSize.en : profileData.landSize.ta}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Crops */}
        <Card className="border-border bg-card shadow-sm">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">
              {language === "en" ? "Primary Crops" : "முதன்மை பயிர்கள்"}
            </p>
            <div className="flex flex-wrap gap-2">
              {(language === "en" ? profileData.crops.en : profileData.crops.ta)
                .split(", ")
                .map((crop) => (
                  <span
                    key={crop}
                    className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                  >
                    {crop}
                  </span>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Menu Items */}
        <Card className="border-border bg-card shadow-sm">
          <CardContent className="p-0">
            {menuItems.map((item, index) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.labelEn}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between p-4 hover:bg-muted/50 transition-colors",
                    index !== menuItems.length - 1 && "border-b border-border"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        "h-5 w-5",
                        item.labelEn === "Logout" ? "text-destructive" : "text-muted-foreground"
                      )}
                    />
                    <span
                      className={cn(
                        "font-medium",
                        item.labelEn === "Logout" ? "text-destructive" : "text-foreground"
                      )}
                    >
                      {language === "en" ? item.labelEn : item.labelTa}
                    </span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </Link>
              )
            })}
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  )
}
