"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sprout } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const [language, setLanguage] = useState<"en" | "ta">("en")
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
  })

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem("userLanguage", language)
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem("userData", JSON.stringify(formData))
    router.push("/")
  }

  const t = {
    en: {
      title: "Login to Uzhavan",
      subtitle: "Smart Farming Assistant",
      language: "Language",
      selectLanguage: "Select Language",
      english: "English",
      tamil: "Tamil",
      phone: "Phone Number",
      phonePlaceholder: "Enter your phone number",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      loginButton: "Login",
      noAccount: "Don't have an account?",
      register: "Register here",
    },
    ta: {
      title: "உழவன் உள்நுழைவு",
      subtitle: "ஸ்மார்ட் விவசாய உதவியாளர்",
      language: "மொழி",
      selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
      english: "ஆங்கிலம்",
      tamil: "தமிழ்",
      phone: "தொலைபேசி எண்",
      phonePlaceholder: "உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்",
      password: "கடவுச்சொல்",
      passwordPlaceholder: "உங்கள் கடவுச்சொல்லை உள்ளிடவும்",
      loginButton: "உள்நுழைய",
      noAccount: "கணக்கு இல்லையா?",
      register: "இங்கே பதிவு செய்யவும்",
    },
  }

  const text = t[language]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center">
              <Sprout className="h-10 w-10 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">{text.title}</CardTitle>
          <p className="text-sm text-muted-foreground">{text.subtitle}</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label>{text.language}</Label>
              <Select value={language} onValueChange={(val: "en" | "ta") => setLanguage(val)}>
                <SelectTrigger>
                  <SelectValue placeholder={text.selectLanguage} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">{text.english}</SelectItem>
                  <SelectItem value="ta">{text.tamil}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>{text.phone}</Label>
              <Input
                type="tel"
                placeholder={text.phonePlaceholder}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>{text.password}</Label>
              <Input
                type="password"
                placeholder={text.passwordPlaceholder}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>

            <Button type="submit" className="w-full">
              {text.loginButton}
            </Button>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">{text.noAccount} </span>
              <Link href="/register" className="text-primary hover:underline">
                {text.register}
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
