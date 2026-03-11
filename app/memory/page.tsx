"use client"

import { useCallback, useState, useEffect } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  History,
  MessageCircle,
  Cloud,
  TrendingUp,
  Sprout,
  Calendar,
  Mic,
  MicOff,
  Plus,
  Edit,
  Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "@/lib/language-context"
import { useVoice } from "@/hooks/use-voice"
import { BottomNav } from "@/components/bottom-nav"
import { cn } from "@/lib/utils"

interface MemoryItem {
  id: string
  type: "question" | "decision" | "recommendation" | "weather"
  titleEn: string
  titleTa: string
  descEn: string
  descTa: string
  date: string
  icon: typeof MessageCircle
}

const defaultMemoryItems: MemoryItem[] = [
  {
    id: "1",
    type: "question",
    titleEn: "Asked about groundnut planting",
    titleTa: "நிலக்கடலை நடவு பற்றி கேட்டது",
    descEn: "Best time to plant groundnut in March",
    descTa: "மார்ச் மாதத்தில் நிலக்கடலை நடவு செய்ய சிறந்த நேரம்",
    date: "2024-03-08",
    icon: MessageCircle,
  },
  {
    id: "2",
    type: "decision",
    titleEn: "Decided to plant groundnut",
    titleTa: "நிலக்கடலை நடவு முடிவு",
    descEn: "Planted 2 acres of groundnut based on weather forecast",
    descTa: "வானிலை கணிப்பின் அடிப்படையில் 2 ஏக்கர் நிலக்கடலை நட்டது",
    date: "2024-03-07",
    icon: Sprout,
  },
]

const getTypeColor = (type: string) => {
  switch (type) {
    case "question":
      return "bg-primary/10 text-primary"
    case "decision":
      return "bg-accent/10 text-accent"
    case "recommendation":
      return "bg-secondary/20 text-secondary-foreground"
    case "weather":
      return "bg-blue-500/10 text-blue-600"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export default function MemoryPage() {
  const { language, t } = useLanguage()
  const [memoryItems, setMemoryItems] = useState<MemoryItem[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MemoryItem | null>(null)
  const [formData, setFormData] = useState({
    titleEn: "",
    titleTa: "",
    descEn: "",
    descTa: "",
    type: "question" as MemoryItem["type"],
  })

  useEffect(() => {
    const saved = localStorage.getItem("farmMemories")
    if (saved) {
      const parsed = JSON.parse(saved)
      setMemoryItems(parsed.map((item: any) => ({
        ...item,
        icon: item.type === "question" ? MessageCircle : item.type === "decision" ? Sprout : item.type === "weather" ? Cloud : TrendingUp
      })))
    } else {
      setMemoryItems(defaultMemoryItems)
    }
  }, [])

  const saveMemories = (items: MemoryItem[]) => {
    localStorage.setItem("farmMemories", JSON.stringify(items))
    setMemoryItems(items)
  }

  const handleAddMemory = () => {
    const newItem: MemoryItem = {
      id: Date.now().toString(),
      type: formData.type,
      titleEn: formData.titleEn,
      titleTa: formData.titleTa,
      descEn: formData.descEn,
      descTa: formData.descTa,
      date: new Date().toISOString().split("T")[0],
      icon: formData.type === "question" ? MessageCircle : formData.type === "decision" ? Sprout : formData.type === "weather" ? Cloud : TrendingUp,
    }
    saveMemories([newItem, ...memoryItems])
    setFormData({ titleEn: "", titleTa: "", descEn: "", descTa: "", type: "question" })
    setIsDialogOpen(false)
  }

  const handleEditMemory = () => {
    if (!editingItem) return
    const updated = memoryItems.map(item => 
      item.id === editingItem.id 
        ? { ...item, titleEn: formData.titleEn, titleTa: formData.titleTa, descEn: formData.descEn, descTa: formData.descTa, type: formData.type }
        : item
    )
    saveMemories(updated)
    setEditingItem(null)
    setFormData({ titleEn: "", titleTa: "", descEn: "", descTa: "", type: "question" })
    setIsDialogOpen(false)
  }

  const handleDeleteMemory = (id: string) => {
    if (confirm(t("delete") + "?")) {
      saveMemories(memoryItems.filter(item => item.id !== id))
    }
  }

  const openEditDialog = (item: MemoryItem) => {
    setEditingItem(item)
    setFormData({ titleEn: item.titleEn, titleTa: item.titleTa, descEn: item.descEn, descTa: item.descTa, type: item.type })
    setIsDialogOpen(true)
  }

  const handleVoiceResult = useCallback((transcript: string) => {
    console.log("Voice command:", transcript)
  }, [])

  const { isListening, startListening, stopListening } = useVoice({
    language: language === "en" ? "en-US" : "ta-IN",
    onResult: handleVoiceResult,
  })

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString(language === "en" ? "en-US" : "ta-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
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
              <h1 className="text-lg font-bold text-foreground">{t("farmMemory")}</h1>
              <p className="text-xs text-muted-foreground">{t("farmMemoryDesc")}</p>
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

      <main className="container mx-auto px-4 py-6 space-y-4">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full" onClick={() => { setEditingItem(null); setFormData({ titleEn: "", titleTa: "", descEn: "", descTa: "", type: "question" }); }}>
              <Plus className="h-5 w-5 mr-2" />
              {t("addMemory")}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingItem ? t("editMemory") : t("addMemory")}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Type</Label>
                <select className="w-full p-2 border rounded" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}>
                  <option value="question">Question</option>
                  <option value="decision">Decision</option>
                  <option value="weather">Weather</option>
                  <option value="recommendation">Recommendation</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Title (English)</Label>
                <Input value={formData.titleEn} onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Title (Tamil)</Label>
                <Input value={formData.titleTa} onChange={(e) => setFormData({ ...formData, titleTa: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Description (English)</Label>
                <Textarea value={formData.descEn} onChange={(e) => setFormData({ ...formData, descEn: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Description (Tamil)</Label>
                <Textarea value={formData.descTa} onChange={(e) => setFormData({ ...formData, descTa: e.target.value })} />
              </div>
              <Button onClick={editingItem ? handleEditMemory : handleAddMemory} className="w-full">{t("save")}</Button>
            </div>
          </DialogContent>
        </Dialog>

        <Card className="border-border bg-card shadow-md">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <History className="h-5 w-5 text-primary" />
              {language === "en" ? "Activity History" : "செயல்பாட்டு வரலாறு"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border" />

              <div className="space-y-4">
                {memoryItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div key={item.id} className="relative flex gap-4 pl-2">
                      {/* Timeline dot */}
                      <div
                        className={cn(
                          "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                          getTypeColor(item.type)
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 pb-4">
                        <div className="rounded-xl bg-muted/50 p-4">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-medium text-foreground">
                              {language === "en" ? item.titleEn : item.titleTa}
                            </h3>
                            <div className="flex gap-2">
                              <Button size="icon" variant="ghost" onClick={() => openEditDialog(item)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button size="icon" variant="ghost" onClick={() => handleDeleteMemory(item.id)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {language === "en" ? item.descEn : item.descTa}
                          </p>
                          <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>{formatDate(item.date)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  )
}
