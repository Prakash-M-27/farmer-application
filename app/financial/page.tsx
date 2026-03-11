"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  PieChart,
  Sprout,
  Beaker,
  Users,
  Droplets,
  Mic,
  MicOff,
  TrendingUp,
  TrendingDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"
import { useVoice } from "@/hooks/use-voice"
import { BottomNav } from "@/components/bottom-nav"
import { cn } from "@/lib/utils"

export default function FinancialPage() {
  const { language, t } = useLanguage()
  const [seedCost, setSeedCost] = useState("")
  const [fertilizerCost, setFertilizerCost] = useState("")
  const [laborCost, setLaborCost] = useState("")
  const [waterCost, setWaterCost] = useState("")
  const [expectedRevenue, setExpectedRevenue] = useState("")
  const [result, setResult] = useState<{
    totalExpense: number
    revenue: number
    profitOrLoss: number
  } | null>(null)

  const handleVoiceResult = useCallback((transcript: string) => {
    console.log("Voice command:", transcript)
  }, [])

  const { isListening, startListening, stopListening } = useVoice({
    language: language === "en" ? "en-US" : "ta-IN",
    onResult: handleVoiceResult,
  })

  const calculateRisk = () => {
    const seed = parseFloat(seedCost) || 0
    const fertilizer = parseFloat(fertilizerCost) || 0
    const labor = parseFloat(laborCost) || 0
    const water = parseFloat(waterCost) || 0
    const revenue = parseFloat(expectedRevenue) || 0

    const totalExpense = seed + fertilizer + labor + water
    const profitOrLoss = revenue - totalExpense

    setResult({ totalExpense, revenue, profitOrLoss })
  }

  const isProfit = result !== null && result.profitOrLoss >= 0

  const costInputs = [
    { key: "seedCost", value: seedCost, setter: setSeedCost, icon: Sprout, color: "text-primary" },
    { key: "fertilizerCost", value: fertilizerCost, setter: setFertilizerCost, icon: Beaker, color: "text-secondary-foreground" },
    { key: "laborCost", value: laborCost, setter: setLaborCost, icon: Users, color: "text-accent" },
    { key: "waterCost", value: waterCost, setter: setWaterCost, icon: Droplets, color: "text-blue-500" },
  ]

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
              <h1 className="text-lg font-bold text-foreground">{t("financialRisk")}</h1>
              <p className="text-xs text-muted-foreground">{t("financialRiskDesc")}</p>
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
        <Card className="border-border bg-card shadow-md">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <PieChart className="h-5 w-5 text-primary" />
              {language === "en" ? "Enter Costs" : "செலவுகளை உள்ளிடவும்"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {costInputs.map(({ key, value, setter, icon: Icon, color }) => (
              <div key={key} className="flex items-center gap-3">
                <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted", color)}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <label className="text-sm font-medium text-foreground mb-1 block">
                    {t(key)} (₹)
                  </label>
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    placeholder="0"
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
            ))}

            <div className="pt-4 border-t border-border">
              <label className="text-sm font-medium text-foreground mb-2 block">
                {t("expectedRevenue")} (₹)
              </label>
              <input
                type="number"
                value={expectedRevenue}
                onChange={(e) => setExpectedRevenue(e.target.value)}
                placeholder="150000"
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <Button onClick={calculateRisk} className="w-full h-12 text-base font-semibold">
              {t("calculate")}
            </Button>
          </CardContent>
        </Card>

        {result !== null && (
          <Card className="border-border bg-card shadow-md">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">
                {language === "en" ? "Analysis Results" : "பகுப்பாய்வு முடிவுகள்"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                <span className="font-medium text-foreground">{t("totalExpense")}</span>
                <span className="text-lg font-bold text-foreground">
                  ₹{result.totalExpense.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                <span className="font-medium text-foreground">{t("expectedRevenue")}</span>
                <span className="text-lg font-bold text-foreground">
                  ₹{result.revenue.toLocaleString()}
                </span>
              </div>

              <div
                className={cn(
                  "p-4 rounded-xl border-2",
                  isProfit
                    ? "bg-primary/5 border-primary/20"
                    : "bg-destructive/5 border-destructive/20"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isProfit ? (
                      <TrendingUp className="h-5 w-5 text-primary" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-destructive" />
                    )}
                    <span className="font-medium text-foreground">
                      {isProfit ? t("estimatedProfit") : t("estimatedLoss")}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "text-xl font-bold",
                      isProfit ? "text-primary" : "text-destructive"
                    )}
                  >
                    {isProfit ? "+" : "-"}₹{Math.abs(result.profitOrLoss).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Visual breakdown */}
              <div className="pt-4">
                <p className="text-sm font-medium text-muted-foreground mb-3">
                  {language === "en" ? "Cost Breakdown" : "செலவு பிரிப்பு"}
                </p>
                <div className="h-4 rounded-full bg-muted overflow-hidden flex">
                  {costInputs.map(({ key, value }, index) => {
                    const cost = parseFloat(value) || 0
                    const percentage = result.totalExpense > 0 ? (cost / result.totalExpense) * 100 : 0
                    const colors = ["bg-primary", "bg-secondary", "bg-accent", "bg-blue-500"]
                    return (
                      <div
                        key={key}
                        className={cn("h-full transition-all", colors[index])}
                        style={{ width: `${percentage}%` }}
                      />
                    )
                  })}
                </div>
                <div className="flex flex-wrap gap-3 mt-3">
                  {costInputs.map(({ key }, index) => {
                    const colors = ["bg-primary", "bg-secondary", "bg-accent", "bg-blue-500"]
                    return (
                      <div key={key} className="flex items-center gap-2">
                        <div className={cn("h-3 w-3 rounded-full", colors[index])} />
                        <span className="text-xs text-muted-foreground">{t(key)}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
