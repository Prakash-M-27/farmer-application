"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Thermometer,
  Droplets,
  CloudRain,
  Sprout,
  Mic,
  MicOff,
  SlidersHorizontal,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"
import { useVoice } from "@/hooks/use-voice"
import { BottomNav } from "@/components/bottom-nav"
import { cn } from "@/lib/utils"

interface CropSuitability {
  nameKey: string
  score: number
  icon: string
}

const crops: CropSuitability[] = [
  { nameKey: "groundnut", score: 82, icon: "🥜" },
  { nameKey: "rice", score: 75, icon: "🌾" },
  { nameKey: "millet", score: 68, icon: "🌿" },
  { nameKey: "sugarcane", score: 55, icon: "🎋" },
  { nameKey: "turmeric", score: 70, icon: "🧡" },
]

export default function ClimatePage() {
  const { language, t } = useLanguage()
  const [temperature, setTemperature] = useState(28)
  const [humidity, setHumidity] = useState(65)
  const [rainfall, setRainfall] = useState(20)
  const [showSimulation, setShowSimulation] = useState(false)
  const [simTemp, setSimTemp] = useState(28)
  const [simRainfall, setSimRainfall] = useState(20)

  const handleVoiceResult = useCallback((transcript: string) => {
    // Voice command handling
    console.log("Voice command:", transcript)
  }, [])

  const { isListening, startListening, stopListening, speak } = useVoice({
    language: language === "en" ? "en-US" : "ta-IN",
    onResult: handleVoiceResult,
  })

  const calculateSuitability = (basescore: number, tempDiff: number, rainDiff: number) => {
    const tempImpact = Math.abs(tempDiff) * 2
    const rainImpact = Math.abs(rainDiff) * 0.5
    const newScore = Math.max(0, Math.min(100, basescore - tempImpact - rainImpact))
    return Math.round(newScore)
  }

  const getScoreColor = (score: number) => {
    if (score >= 70) return "text-primary"
    if (score >= 50) return "text-yellow-600"
    return "text-destructive"
  }

  const getScoreBg = (score: number) => {
    if (score >= 70) return "bg-primary/10"
    if (score >= 50) return "bg-yellow-100"
    return "bg-destructive/10"
  }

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
              <h1 className="text-lg font-bold text-foreground">{t("climateEngine")}</h1>
              <p className="text-xs text-muted-foreground">{t("climateEngineDesc")}</p>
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
        {/* Weather Cards */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="border-border bg-card shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="flex justify-center mb-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
                  <Thermometer className="h-6 w-6 text-destructive" />
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{temperature}°C</p>
              <p className="text-xs text-muted-foreground">{t("temperature")}</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="flex justify-center mb-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20">
                  <Droplets className="h-6 w-6 text-secondary-foreground" />
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{humidity}%</p>
              <p className="text-xs text-muted-foreground">{t("humidity")}</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="flex justify-center mb-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <CloudRain className="h-6 w-6 text-primary" />
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{rainfall}%</p>
              <p className="text-xs text-muted-foreground">{t("rainfall")}</p>
            </CardContent>
          </Card>
        </div>

        {/* Crop Suitability */}
        <Card className="border-border bg-card shadow-md">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sprout className="h-5 w-5 text-primary" />
              {t("cropSuitability")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {crops.map((crop) => {
              const score = showSimulation
                ? calculateSuitability(crop.score, simTemp - temperature, simRainfall - rainfall)
                : crop.score

              return (
                <div
                  key={crop.nameKey}
                  className="flex items-center gap-4 p-3 rounded-xl bg-muted/50"
                >
                  <span className="text-2xl">{crop.icon}</span>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{t(crop.nameKey)}</p>
                    <div className="mt-1 h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          score >= 70 ? "bg-primary" : score >= 50 ? "bg-yellow-500" : "bg-destructive"
                        )}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                  <div className={cn("text-lg font-bold", getScoreColor(score))}>
                    {score}%
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* What-If Simulation */}
        <Card className="border-border bg-card shadow-md">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <SlidersHorizontal className="h-5 w-5 text-secondary-foreground" />
                {t("whatIfSimulation")}
              </CardTitle>
              <Button
                variant={showSimulation ? "default" : "outline"}
                size="sm"
                onClick={() => setShowSimulation(!showSimulation)}
              >
                {showSimulation
                  ? language === "en"
                    ? "Active"
                    : "செயலில்"
                  : language === "en"
                  ? "Enable"
                  : "இயக்கு"}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-foreground">
                    {t("temperature")}
                  </label>
                  <span className="text-sm font-bold text-foreground">{simTemp}°C</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="45"
                  value={simTemp}
                  onChange={(e) => setSimTemp(Number(e.target.value))}
                  disabled={!showSimulation}
                  className="w-full h-3 rounded-full appearance-none bg-muted cursor-pointer disabled:opacity-50 accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>15°C</span>
                  <span>45°C</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-foreground">
                    {t("rainfall")} (%)
                  </label>
                  <span className="text-sm font-bold text-foreground">{simRainfall}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={simRainfall}
                  onChange={(e) => setSimRainfall(Number(e.target.value))}
                  disabled={!showSimulation}
                  className="w-full h-3 rounded-full appearance-none bg-muted cursor-pointer disabled:opacity-50 accent-secondary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            {showSimulation && (
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-foreground">
                  {language === "en"
                    ? `Simulating: ${simTemp}°C temperature with ${simRainfall}% rainfall probability. Check crop suitability above for updated predictions.`
                    : `உருவகப்படுத்துதல்: ${simTemp}°C வெப்பநிலை ${simRainfall}% மழை நிகழ்தகவுடன். புதுப்பிக்கப்பட்ட கணிப்புகளுக்கு மேலே பயிர் பொருத்தத்தை சரிபார்க்கவும்.`}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  )
}
