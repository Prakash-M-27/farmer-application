"use client"

import { useCallback } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Minus,
  Mic,
  MicOff,
  Scale,
  Truck,
  Building2,
  Users,
  MapPin,
  ShoppingCart,
  Store,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"
import { useVoice } from "@/hooks/use-voice"
import { BottomNav } from "@/components/bottom-nav"
import { cn } from "@/lib/utils"

interface CropPrice {
  nameKey: string
  currentPrice: number
  previousPrice: number
  unit: string
  icon: string
}

const cropPrices: CropPrice[] = [
  { nameKey: "rice", currentPrice: 2450, previousPrice: 2380, unit: "quintal", icon: "🌾" },
  { nameKey: "groundnut", currentPrice: 5800, previousPrice: 5600, unit: "quintal", icon: "🥜" },
  { nameKey: "millet", currentPrice: 2200, previousPrice: 2250, unit: "quintal", icon: "🌿" },
  { nameKey: "sugarcane", currentPrice: 350, previousPrice: 340, unit: "quintal", icon: "🎋" },
  { nameKey: "turmeric", currentPrice: 8500, previousPrice: 8200, unit: "quintal", icon: "🧡" },
]

interface MarginData {
  localTrader: number
  govtMandi: number
  transportCost: number
}

const marginData: MarginData = {
  localTrader: 5200,
  govtMandi: 5800,
  transportCost: 300,
}

interface NearbyMarket {
  nameEn: string
  nameTa: string
  distance: number
  type: "buy" | "sell"
  crops: string[]
}

const nearbyMarkets: NearbyMarket[] = [
  {
    nameEn: "Coimbatore Government Mandi",
    nameTa: "கோயம்புத்தூர் அரசு மண்டி",
    distance: 12,
    type: "sell",
    crops: ["rice", "groundnut", "turmeric"],
  },
  {
    nameEn: "Pollachi Agricultural Market",
    nameTa: "பொள்ளாச்சி விவசாய சந்தை",
    distance: 8,
    type: "sell",
    crops: ["groundnut", "millet", "sugarcane"],
  },
  {
    nameEn: "Tirupur Seed Market",
    nameTa: "திருப்பூர் விதை சந்தை",
    distance: 15,
    type: "buy",
    crops: ["rice", "groundnut", "millet"],
  },
  {
    nameEn: "Erode Wholesale Market",
    nameTa: "ஈரோடு மொத்த விற்பனை சந்தை",
    distance: 20,
    type: "sell",
    crops: ["turmeric", "rice"],
  },
]

export default function MarketPage() {
  const { language, t } = useLanguage()

  const handleVoiceResult = useCallback((transcript: string) => {
    console.log("Voice command:", transcript)
  }, [])

  const { isListening, startListening, stopListening } = useVoice({
    language: language === "en" ? "en-US" : "ta-IN",
    onResult: handleVoiceResult,
  })

  const getTrend = (current: number, previous: number) => {
    if (current > previous) return "up"
    if (current < previous) return "down"
    return "stable"
  }

  const getChangePercent = (current: number, previous: number) => {
    return (((current - previous) / previous) * 100).toFixed(1)
  }

  const profitDiff = marginData.govtMandi - marginData.localTrader - marginData.transportCost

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
              <h1 className="text-lg font-bold text-foreground">{t("marketIntel")}</h1>
              <p className="text-xs text-muted-foreground">{t("marketIntelDesc")}</p>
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
        {/* Crop Prices */}
        <Card className="border-border bg-card shadow-md">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <TrendingUp className="h-5 w-5 text-primary" />
              {language === "en" ? "Crop Prices" : "பயிர் விலைகள்"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {cropPrices.map((crop) => {
              const trend = getTrend(crop.currentPrice, crop.previousPrice)
              const changePercent = getChangePercent(crop.currentPrice, crop.previousPrice)

              return (
                <div
                  key={crop.nameKey}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted/50"
                >
                  <span className="text-2xl">{crop.icon}</span>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{t(crop.nameKey)}</p>
                    <p className="text-xs text-muted-foreground">
                      {t("previousPrice")}: ₹{crop.previousPrice.toLocaleString()}/{t("perQuintal")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-foreground">
                      ₹{crop.currentPrice.toLocaleString()}
                    </p>
                    <div
                      className={cn(
                        "flex items-center gap-1 text-xs font-medium",
                        trend === "up"
                          ? "text-primary"
                          : trend === "down"
                          ? "text-destructive"
                          : "text-muted-foreground"
                      )}
                    >
                      {trend === "up" && <TrendingUp className="h-3 w-3" />}
                      {trend === "down" && <TrendingDown className="h-3 w-3" />}
                      {trend === "stable" && <Minus className="h-3 w-3" />}
                      {trend !== "stable" && (
                        <span>
                          {trend === "up" ? "+" : ""}
                          {changePercent}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* Middleman Margin Analyzer */}
        <Card className="border-border bg-card shadow-md">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Scale className="h-5 w-5 text-accent" />
              {t("middlemanAnalyzer")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3">
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                    <Users className="h-5 w-5 text-accent" />
                  </div>
                  <span className="font-medium text-foreground">{t("localTrader")}</span>
                </div>
                <span className="text-lg font-bold text-foreground">
                  ₹{marginData.localTrader.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">{t("govtMandi")}</span>
                </div>
                <span className="text-lg font-bold text-primary">
                  ₹{marginData.govtMandi.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/20">
                    <Truck className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <span className="font-medium text-foreground">{t("transportCost")}</span>
                </div>
                <span className="text-lg font-bold text-foreground">
                  -₹{marginData.transportCost.toLocaleString()}
                </span>
              </div>
            </div>

            <div
              className={cn(
                "p-4 rounded-xl border-2",
                profitDiff > 0
                  ? "bg-primary/5 border-primary/20"
                  : "bg-destructive/5 border-destructive/20"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-foreground">{t("profitDiff")}</span>
                <span
                  className={cn(
                    "text-xl font-bold",
                    profitDiff > 0 ? "text-primary" : "text-destructive"
                  )}
                >
                  {profitDiff > 0 ? "+" : ""}₹{profitDiff.toLocaleString()}/{t("perQuintal")}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {language === "en"
                  ? profitDiff > 0
                    ? "Selling at Government Mandi is more profitable!"
                    : "Selling to local trader may be better after transport costs."
                  : profitDiff > 0
                  ? "அரசு மண்டியில் விற்பனை செய்வது அதிக லாபகரமானது!"
                  : "போக்குவரத்து செலவுகளுக்குப் பிறகு உள்ளூர் வியாபாரியிடம் விற்பனை சிறந்ததாக இருக்கலாம்."}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Nearby Markets */}
        <Card className="border-border bg-card shadow-md">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <MapPin className="h-5 w-5 text-accent" />
              {t("nearbyMarkets")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <Store className="h-5 w-5 text-primary" />
                {t("whereToSell")}
              </h3>
              {nearbyMarkets.filter(m => m.type === "sell").map((market, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-muted/50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        {language === "en" ? market.nameEn : market.nameTa}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {market.crops.map(c => t(c)).join(", ")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-primary">
                        {market.distance} {t("km")}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-4 border-t">
              <h3 className="font-semibold flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-accent" />
                {t("whereToBuy")}
              </h3>
              {nearbyMarkets.filter(m => m.type === "buy").map((market, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-muted/50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        {language === "en" ? market.nameEn : market.nameTa}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {market.crops.map(c => t(c)).join(", ")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-accent">
                        {market.distance} {t("km")}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  )
}
