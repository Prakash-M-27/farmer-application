"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Mic, MicOff, Send, ImageIcon, FileText, ArrowLeft, Volume2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"
import { useVoice } from "@/hooks/use-voice"
import { cn } from "@/lib/utils"
import { BottomNav } from "@/components/bottom-nav"

interface Message {
  id: string
  type: "user" | "ai"
  text: string
  timestamp: Date
}

const aiResponses: Record<string, { en: string; ta: string }> = {
  default: {
    en: "I understand you're asking about farming. Let me help you with that. Based on current conditions, I recommend checking the Climate module for weather updates and the Market module for the latest prices.",
    ta: "நீங்கள் விவசாயம் பற்றி கேட்கிறீர்கள் என்று புரிகிறது. அதில் நான் உங்களுக்கு உதவுகிறேன். தற்போதைய நிலைமைகளின் அடிப்படையில், வானிலை புதுப்பிப்புகளுக்கு காலநிலை தொகுதியையும், சமீபத்திய விலைகளுக்கு சந்தை தொகுதியையும் பார்க்க பரிந்துரைக்கிறேன்.",
  },
  weather: {
    en: "The weather today looks favorable for farming. Temperature is around 28°C with 65% humidity. There's a 20% chance of light rain in the evening. This is good weather for most crops!",
    ta: "இன்றைய வானிலை விவசாயத்திற்கு சாதகமாக உள்ளது. வெப்பநிலை சுமார் 28°C, 65% ஈரப்பதம். மாலையில் 20% இலேசான மழை வாய்ப்பு உள்ளது. இது பெரும்பாலான பயிர்களுக்கு நல்ல வானிலை!",
  },
  price: {
    en: "Current market prices: Rice is at Rs. 2,450 per quintal, Groundnut at Rs. 5,800 per quintal. Prices have increased by 5% this week. Consider selling at the government mandi for better rates.",
    ta: "தற்போதைய சந்தை விலைகள்: அரிசி ஒரு குவிண்டாலுக்கு ரூ. 2,450, நிலக்கடலை ஒரு குவிண்டாலுக்கு ரூ. 5,800. இந்த வாரம் விலைகள் 5% உயர்ந்துள்ளன. சிறந்த விலைக்கு அரசு மண்டியில் விற்பனை செய்யுங்கள்.",
  },
  planting: {
    en: "Today is a good day to plant groundnut. The soil moisture is optimal and weather conditions are favorable. Make sure to use certified seeds and apply appropriate fertilizers for best results.",
    ta: "இன்று நிலக்கடலை விதைக்க நல்ல நாள். மண் ஈரப்பதம் சரியான அளவில் உள்ளது மற்றும் வானிலை நிலைகள் சாதகமாக உள்ளன. சிறந்த முடிவுகளுக்கு சான்றளிக்கப்பட்ட விதைகளைப் பயன்படுத்தி, பொருத்தமான உரங்களைப் பயன்படுத்துங்கள்.",
  },
}

function getAIResponse(message: string, lang: "en" | "ta"): string {
  const lowerMessage = message.toLowerCase()
  if (lowerMessage.includes("weather") || lowerMessage.includes("வானிலை") || lowerMessage.includes("மழை")) {
    return aiResponses.weather[lang]
  }
  if (lowerMessage.includes("price") || lowerMessage.includes("விலை") || lowerMessage.includes("market") || lowerMessage.includes("சந்தை")) {
    return aiResponses.price[lang]
  }
  if (lowerMessage.includes("plant") || lowerMessage.includes("விதை") || lowerMessage.includes("sow") || lowerMessage.includes("crop")) {
    return aiResponses.planting[lang]
  }
  return aiResponses.default[lang]
}

export default function AssistantPage() {
  const { language, t } = useLanguage()
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const docInputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Add initial greeting
    const greeting: Message = {
      id: "greeting",
      type: "ai",
      text: t("aiGreeting"),
      timestamp: new Date(),
    }
    setMessages([greeting])
  }, [language, t])

  const handleVoiceResult = useCallback((transcript: string) => {
    if (transcript.trim()) {
      addUserMessage(transcript)
    }
  }, [])

  const { isListening, isSpeaking, startListening, stopListening, speak } = useVoice({
    language: language === "en" ? "en-US" : "ta-IN",
    onResult: handleVoiceResult,
  })

  const addUserMessage = (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      text,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])

    // Generate AI response
    setTimeout(() => {
      const aiResponse = getAIResponse(text, language)
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        text: aiResponse,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
      speak(aiResponse)
    }, 500)
  }

  const handleSend = () => {
    if (inputText.trim()) {
      addUserMessage(inputText)
      setInputText("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20 md:pb-4">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card shadow-sm">
        <div className="flex h-16 items-center gap-4 px-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="shrink-0">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-foreground">{t("voiceAssistant")}</h1>
            <p className="text-xs text-muted-foreground">{t("voiceAssistantDesc")}</p>
          </div>
          {isSpeaking && (
            <div className="flex items-center gap-1 text-primary">
              <Volume2 className="h-5 w-5 animate-pulse" />
            </div>
          )}
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex",
              message.type === "user" ? "justify-end" : "justify-start"
            )}
          >
            <Card
              className={cn(
                "max-w-[85%] px-4 py-3 shadow-sm",
                message.type === "user"
                  ? "bg-primary text-primary-foreground rounded-2xl rounded-br-md"
                  : "bg-card border-border rounded-2xl rounded-bl-md"
              )}
            >
              <p className="text-sm leading-relaxed">{message.text}</p>
              <p
                className={cn(
                  "text-xs mt-2",
                  message.type === "user"
                    ? "text-primary-foreground/70"
                    : "text-muted-foreground"
                )}
              >
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </Card>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="sticky bottom-16 md:bottom-0 border-t border-border bg-card p-4">
        <div className="flex flex-col gap-3">
          {/* Voice Button */}
          <Button
            onClick={isListening ? stopListening : startListening}
            variant={isListening ? "destructive" : "outline"}
            className={cn(
              "h-14 w-full gap-3 text-base font-semibold rounded-xl transition-all",
              isListening && "animate-pulse ring-4 ring-destructive/30"
            )}
          >
            {isListening ? (
              <>
                <MicOff className="h-6 w-6" />
                {t("listening")}
              </>
            ) : (
              <>
                <Mic className="h-6 w-6" />
                {t("tapToSpeak")}
              </>
            )}
          </Button>

          {/* Text Input */}
          <div className="flex gap-2">
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t("typeMessage")}
                className="flex-1 rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button
                onClick={handleSend}
                disabled={!inputText.trim()}
                size="icon"
                className="h-12 w-12 rounded-xl shrink-0"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Upload Buttons */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1 gap-2 h-10"
              onClick={() => fileInputRef.current?.click()}
            >
              <ImageIcon className="h-4 w-4" />
              <span className="text-sm">{t("uploadImage")}</span>
            </Button>
            <Button
              variant="outline"
              className="flex-1 gap-2 h-10"
              onClick={() => docInputRef.current?.click()}
            >
              <FileText className="h-4 w-4" />
              <span className="text-sm">{t("uploadDocument")}</span>
            </Button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) {
                addUserMessage(
                  language === "en"
                    ? `[Uploaded image: ${file.name}]`
                    : `[பதிவேற்றிய படம்: ${file.name}]`
                )
              }
            }}
          />
          <input
            ref={docInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) {
                addUserMessage(
                  language === "en"
                    ? `[Uploaded document: ${file.name}]`
                    : `[பதிவேற்றிய ஆவணம்: ${file.name}]`
                )
              }
            }}
          />
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
