"use client"

import { Sprout, Mic, MicOff, Volume2, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { useVoice } from "@/hooks/use-voice"
import { cn } from "@/lib/utils"

interface HeaderProps {
  onVoiceResult?: (transcript: string) => void
}

export function Header({ onVoiceResult }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage()
  const { isListening, isSpeaking, startListening, stopListening } = useVoice({
    language: language === "en" ? "en-US" : "ta-IN",
    onResult: onVoiceResult,
  })

  const handleLanguageChange = (lang: "en" | "ta") => {
    setLanguage(lang)
    localStorage.setItem("userLanguage", lang)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Sprout className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="text-lg font-bold text-foreground hidden sm:block">
            {t("appTitle")}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {isSpeaking && (
            <div className="flex items-center gap-1 text-secondary">
              <Volume2 className="h-4 w-4 animate-pulse" />
            </div>
          )}

          <div className="flex rounded-full border border-border bg-muted p-1">
            <button
              onClick={() => handleLanguageChange("en")}
              className={cn(
                "rounded-full px-3 py-1 text-sm font-medium transition-all",
                language === "en"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              EN
            </button>
            <button
              onClick={() => handleLanguageChange("ta")}
              className={cn(
                "rounded-full px-3 py-1 text-sm font-medium transition-all",
                language === "ta"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              தமிழ்
            </button>
          </div>

          <Button
            size="icon"
            variant={isListening ? "destructive" : "default"}
            className={cn(
              "h-12 w-12 rounded-full shadow-lg transition-all",
              isListening && "animate-pulse ring-4 ring-destructive/30"
            )}
            onClick={isListening ? stopListening : startListening}
          >
            {isListening ? (
              <MicOff className="h-6 w-6" />
            ) : (
              <Mic className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}
