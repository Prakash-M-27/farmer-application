"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { ArrowLeft, Calculator, AlertTriangle, CheckCircle, Mic, MicOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"
import { useVoice } from "@/hooks/use-voice"
import { BottomNav } from "@/components/bottom-nav"
import { cn } from "@/lib/utils"

export default function BreakEvenPage() {
  const { language, t } = useLanguage()
  const [loanAmount, setLoanAmount] = useState("")
  const [interestRate, setInterestRate] = useState("")
  const [expenses, setExpenses] = useState("")
  const [expectedYield, setExpectedYield] = useState("")
  const [result, setResult] = useState<number | null>(null)

  const currentMarketPrice = 5800 // Groundnut price per quintal

  const handleVoiceResult = useCallback((transcript: string) => {
    console.log("Voice command:", transcript)
  }, [])

  const { isListening, startListening, stopListening } = useVoice({
    language: language === "en" ? "en-US" : "ta-IN",
    onResult: handleVoiceResult,
  })

  const calculateBreakEven = () => {
    const loan = parseFloat(loanAmount) || 0
    const interest = parseFloat(interestRate) || 0
    const farmExpenses = parseFloat(expenses) || 0
    const yieldQty = parseFloat(expectedYield) || 1

    const totalLoanWithInterest = loan * (1 + interest / 100)
    const totalCost = totalLoanWithInterest + farmExpenses
    const minPrice = totalCost / yieldQty

    setResult(Math.round(minPrice))
  }

  const isWarning = result !== null && result > currentMarketPrice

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
              <h1 className="text-lg font-bold text-foreground">{t("breakEven")}</h1>
              <p className="text-xs text-muted-foreground">{t("breakEvenDesc")}</p>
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
              <Calculator className="h-5 w-5 text-primary" />
              {t("breakEven")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  {t("loanAmount")} (₹)
                </label>
                <input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  placeholder="50000"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  {t("interestRate")} (%)
                </label>
                <input
                  type="number"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  placeholder="12"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  {t("expenses")} (₹)
                </label>
                <input
                  type="number"
                  value={expenses}
                  onChange={(e) => setExpenses(e.target.value)}
                  placeholder="30000"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  {t("expectedYield")} ({language === "en" ? "quintals" : "குவிண்டால்கள்"})
                </label>
                <input
                  type="number"
                  value={expectedYield}
                  onChange={(e) => setExpectedYield(e.target.value)}
                  placeholder="20"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <Button onClick={calculateBreakEven} className="w-full h-12 text-base font-semibold">
                {t("calculate")}
              </Button>
            </div>
          </CardContent>
        </Card>

        {result !== null && (
          <Card
            className={cn(
              "border-2 shadow-md",
              isWarning ? "border-destructive/50 bg-destructive/5" : "border-primary/50 bg-primary/5"
            )}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-full",
                    isWarning ? "bg-destructive/10" : "bg-primary/10"
                  )}
                >
                  {isWarning ? (
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                  ) : (
                    <CheckCircle className="h-6 w-6 text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground mb-1">{t("minSellingPrice")}</h3>
                  <p className="text-3xl font-bold text-foreground">
                    ₹{result.toLocaleString()}/{t("perQuintal")}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {language === "en"
                      ? `Current market price: ₹${currentMarketPrice.toLocaleString()}/quintal`
                      : `தற்போதைய சந்தை விலை: ₹${currentMarketPrice.toLocaleString()}/குவிண்டால்`}
                  </p>
                </div>
              </div>

              {isWarning && (
                <div className="mt-4 p-4 rounded-xl bg-destructive/10 border border-destructive/20">
                  <p className="text-sm font-medium text-destructive">{t("warning")}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
