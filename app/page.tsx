"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  MessageCircle,
  Cloud,
  TrendingUp,
  Calculator,
  PieChart,
  History,
} from "lucide-react"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Sidebar } from "@/components/sidebar"
import { ModuleCard } from "@/components/module-card"
import BackgroundCarousel from "@/components/BackgroundCarousel"
import FeatureCarousel from "@/components/FeatureCarousel"
import { useLanguage } from "@/lib/language-context"
import { useVoice } from "@/hooks/use-voice"

const modules = [
  {
    titleKey: "voiceAssistant",
    descKey: "voiceAssistantDesc",
    href: "/assistant",
    icon: MessageCircle,
    variant: "primary" as const,
  },
  {
    titleKey: "climateEngine",
    descKey: "climateEngineDesc",
    href: "/climate",
    icon: Cloud,
    variant: "secondary" as const,
  },
  {
    titleKey: "marketIntel",
    descKey: "marketIntelDesc",
    href: "/market",
    icon: TrendingUp,
    variant: "accent" as const,
  },
  {
    titleKey: "breakEven",
    descKey: "breakEvenDesc",
    href: "/break-even",
    icon: Calculator,
    variant: "primary" as const,
  },
  {
    titleKey: "financialRisk",
    descKey: "financialRiskDesc",
    href: "/financial",
    icon: PieChart,
    variant: "secondary" as const,
  },
  {
    titleKey: "farmMemory",
    descKey: "farmMemoryDesc",
    href: "/memory",
    icon: History,
    variant: "accent" as const,
  },
]

const backgroundImages = [
  "/images/bg-farm-1.jpg",
  "/images/bg-farm-2.jpg",
  "/images/bg-farm-3.jpg",
  "/images/bg-farm-4.jpg",
]

const featureImages = [
  "/images/feature-1.jpg",
  "/images/feature-2.jpg",
  "/images/feature-3.jpg",
]

export default function HomePage() {
  const router = useRouter()
  const { language, t } = useLanguage()
  const [voiceMessage, setVoiceMessage] = useState("")
  const { speak } = useVoice({
    language: language === "en" ? "en-US" : "ta-IN",
  })

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [])

  const handleVoiceResult = (transcript: string) => {
    setVoiceMessage(transcript)
    const response =
      language === "en"
        ? `I heard: "${transcript}". Please navigate to the Voice Assistant module for detailed help.`
        : `நான் கேட்டேன்: "${transcript}". விரிவான உதவிக்கு குரல் உதவியாளர் தொகுதிக்குச் செல்லவும்.`
    speak(response)
  }

  return (
    <>
      <BackgroundCarousel images={backgroundImages} interval={4500} />
      <div className="flex min-h-screen bg-transparent">
        <Sidebar />
        <div className="flex-1 pb-20 md:pb-8">
          <Header onVoiceResult={handleVoiceResult} />
          <main className="container mx-auto px-4 py-6">
            <div className="mb-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {language === "en" ? "Welcome, Farmer!" : "வணக்கம், விவசாயி!"}
              </h2>
              <p className="text-muted-foreground">
                {language === "en"
                  ? "Choose a module to get started or use voice commands."
                  : "தொடங்க ஒரு தொகுதியைத் தேர்ந்தெடுக்கவும் அல்லது குரல் கட்டளைகளைப் பயன்படுத்தவும்."}
              </p>
            </div>

            {voiceMessage && (
              <div className="mb-6 rounded-xl bg-white/95 backdrop-blur-sm border border-primary/20 p-4 shadow-lg">
                <p className="text-sm text-muted-foreground mb-1">
                  {language === "en" ? "You said:" : "நீங்கள் சொன்னது:"}
                </p>
                <p className="text-foreground font-medium">{voiceMessage}</p>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {modules.map((module) => (
                <ModuleCard
                  key={module.titleKey}
                  titleKey={module.titleKey}
                  descKey={module.descKey}
                  href={module.href}
                  icon={module.icon}
                  variant={module.variant}
                />
              ))}
            </div>

            <div className="mt-8 rounded-xl bg-white/95 backdrop-blur-sm border border-border p-6 shadow-lg">
              <h3 className="font-bold text-foreground mb-4">
                {language === "en" ? "Featured Farming Solutions" : "சிறப்பு விவசாயத் தீர்வுகள்"}
              </h3>
              <FeatureCarousel images={featureImages} />
            </div>

            <div className="mt-6 rounded-xl bg-white/95 backdrop-blur-sm border border-border p-6 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Cloud className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">
                    {language === "en" ? "Today's Tip" : "இன்றைய குறிப்பு"}
                  </h3>
                  <p className="text-muted-foreground">{t("goodDayToPlant")}</p>
                </div>
              </div>
            </div>
          </main>
          <BottomNav />
        </div>
      </div>
    </>
  )
}

