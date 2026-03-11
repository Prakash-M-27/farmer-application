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

export default function RegisterPage() {
  const router = useRouter()
  const [language, setLanguage] = useState<"en" | "ta">("en")
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    village: "",
    district: "",
    password: "",
    confirmPassword: "",
  })

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert(language === "en" ? "Passwords do not match!" : "கடவுச்சொற்கள் பொருந்தவில்லை!")
      return
    }
    localStorage.setItem("userLanguage", language)
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem("userData", JSON.stringify(formData))
    router.push("/")
  }

  const t = {
    en: {
      title: "Register for Uzhavan",
      subtitle: "Join Smart Farming",
      language: "Language",
      selectLanguage: "Select Language",
      english: "English",
      tamil: "Tamil",
      name: "Full Name",
      namePlaceholder: "Enter your full name",
      phone: "Phone Number",
      phonePlaceholder: "Enter your phone number",
      village: "Village",
      villagePlaceholder: "Enter your village name",
      district: "District",
      districtPlaceholder: "Enter your district",
      password: "Password",
      passwordPlaceholder: "Create a password",
      confirmPassword: "Confirm Password",
      confirmPasswordPlaceholder: "Re-enter your password",
      registerButton: "Register",
      haveAccount: "Already have an account?",
      login: "Login here",
    },
    ta: {
      title: "உழவன் பதிவு",
      subtitle: "ஸ்மார்ட் விவசாயத்தில் சேரவும்",
      language: "மொழி",
      selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
      english: "ஆங்கிலம்",
      tamil: "தமிழ்",
      name: "முழு பெயர்",
      namePlaceholder: "உங்கள் முழு பெயரை உள்ளிடவும்",
      phone: "தொலைபேசி எண்",
      phonePlaceholder: "உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்",
      village: "கிராமம்",
      villagePlaceholder: "உங்கள் கிராமத்தின் பெயரை உள்ளிடவும்",
      district: "மாவட்டம்",
      districtPlaceholder: "உங்கள் மாவட்டத்தை உள்ளிடவும்",
      password: "கடவுச்சொல்",
      passwordPlaceholder: "கடவுச்சொல்லை உருவாக்கவும்",
      confirmPassword: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
      confirmPasswordPlaceholder: "உங்கள் கடவுச்சொல்லை மீண்டும் உள்ளிடவும்",
      registerButton: "பதிவு செய்யவும்",
      haveAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
      login: "இங்கே உள்நுழையவும்",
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
          <form onSubmit={handleRegister} className="space-y-4">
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
              <Label>{text.name}</Label>
              <Input
                placeholder={text.namePlaceholder}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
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
              <Label>{text.village}</Label>
              <Input
                placeholder={text.villagePlaceholder}
                value={formData.village}
                onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>{text.district}</Label>
              <Input
                placeholder={text.districtPlaceholder}
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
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

            <div className="space-y-2">
              <Label>{text.confirmPassword}</Label>
              <Input
                type="password"
                placeholder={text.confirmPasswordPlaceholder}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
              />
            </div>

            <Button type="submit" className="w-full">
              {text.registerButton}
            </Button>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">{text.haveAccount} </span>
              <Link href="/login" className="text-primary hover:underline">
                {text.login}
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
