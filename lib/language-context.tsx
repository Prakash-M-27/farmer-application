"use client"

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"

type Language = "en" | "ta"

interface Translations {
  [key: string]: {
    en: string
    ta: string
  }
}

export const translations: Translations = {
  appTitle: {
    en: "Smart Farmer Voice Assistant",
    ta: "ஸ்மார்ட் விவசாயி குரல் உதவியாளர்",
  },
  home: {
    en: "Home",
    ta: "முகப்பு",
  },
  askAI: {
    en: "Ask AI",
    ta: "AI கேள்",
  },
  weather: {
    en: "Weather",
    ta: "வானிலை",
  },
  market: {
    en: "Market",
    ta: "சந்தை",
  },
  profile: {
    en: "Profile",
    ta: "சுயவிவரம்",
  },
  voiceAssistant: {
    en: "Voice Assistant",
    ta: "குரல் உதவியாளர்",
  },
  voiceAssistantDesc: {
    en: "Ask questions by speaking",
    ta: "பேசி கேள்விகள் கேளுங்கள்",
  },
  climateEngine: {
    en: "Climate Smart Decision",
    ta: "காலநிலை திட்டமிடல்",
  },
  climateEngineDesc: {
    en: "Weather-based crop planning",
    ta: "வானிலை அடிப்படையில் பயிர் திட்டமிடல்",
  },
  marketIntel: {
    en: "Market Intelligence",
    ta: "சந்தை நுண்ணறிவு",
  },
  marketIntelDesc: {
    en: "Live crop prices and trends",
    ta: "நேரடி பயிர் விலைகள்",
  },
  breakEven: {
    en: "Break-Even Calculator",
    ta: "லாப-நஷ்ட கணக்கீடு",
  },
  breakEvenDesc: {
    en: "Calculate minimum selling price",
    ta: "குறைந்தபட்ச விற்பனை விலை",
  },
  financialRisk: {
    en: "Financial Risk Analyzer",
    ta: "நிதி ஆபத்து பகுப்பாய்வு",
  },
  financialRiskDesc: {
    en: "Analyze farming expenses",
    ta: "விவசாய செலவுகளை பகுப்பாய்வு செய்",
  },
  farmMemory: {
    en: "Farm Memory",
    ta: "பண்ணை நினைவகம்",
  },
  farmMemoryDesc: {
    en: "View past activities",
    ta: "கடந்த செயல்பாடுகளைக் காண்க",
  },
  open: {
    en: "Open",
    ta: "திற",
  },
  temperature: {
    en: "Temperature",
    ta: "வெப்பநிலை",
  },
  humidity: {
    en: "Humidity",
    ta: "ஈரப்பதம்",
  },
  rainfall: {
    en: "Rainfall",
    ta: "மழை",
  },
  cropSuitability: {
    en: "Crop Suitability",
    ta: "பயிர் பொருத்தம்",
  },
  whatIfSimulation: {
    en: "What-If Climate Simulation",
    ta: "என்ன-ஆனால் காலநிலை உருவகப்படுத்துதல்",
  },
  currentPrice: {
    en: "Current Price",
    ta: "தற்போதைய விலை",
  },
  previousPrice: {
    en: "Previous Price",
    ta: "முந்தைய விலை",
  },
  middlemanAnalyzer: {
    en: "Middleman Margin Analyzer",
    ta: "இடைத்தரகர் விளிம்பு பகுப்பாய்வி",
  },
  localTrader: {
    en: "Local Trader",
    ta: "உள்ளூர் வியாபாரி",
  },
  govtMandi: {
    en: "Government Mandi",
    ta: "அரசு மண்டி",
  },
  transportCost: {
    en: "Transport Cost",
    ta: "போக்குவரத்து செலவு",
  },
  profitDiff: {
    en: "Profit Difference",
    ta: "லாப வேறுபாடு",
  },
  loanAmount: {
    en: "Loan Amount",
    ta: "கடன் தொகை",
  },
  interestRate: {
    en: "Interest Rate",
    ta: "வட்டி விகிதம்",
  },
  expenses: {
    en: "Farming Expenses",
    ta: "விவசாய செலவுகள்",
  },
  expectedYield: {
    en: "Expected Crop Yield",
    ta: "எதிர்பார்க்கப்படும் பயிர் விளைச்சல்",
  },
  calculate: {
    en: "Calculate",
    ta: "கணக்கிடு",
  },
  minSellingPrice: {
    en: "Minimum Selling Price",
    ta: "குறைந்தபட்ச விற்பனை விலை",
  },
  warning: {
    en: "Warning: Market price is lower than break-even!",
    ta: "எச்சரிக்கை: சந்தை விலை நஷ்டமின்மை விலையை விட குறைவு!",
  },
  seedCost: {
    en: "Seed Cost",
    ta: "விதை செலவு",
  },
  fertilizerCost: {
    en: "Fertilizer Cost",
    ta: "உர செலவு",
  },
  laborCost: {
    en: "Labor Cost",
    ta: "உழைப்பு செலவு",
  },
  waterCost: {
    en: "Water Cost",
    ta: "நீர் செலவு",
  },
  totalExpense: {
    en: "Total Expense",
    ta: "மொத்த செலவு",
  },
  expectedRevenue: {
    en: "Expected Revenue",
    ta: "எதிர்பார்க்கப்படும் வருவாய்",
  },
  estimatedProfit: {
    en: "Estimated Profit",
    ta: "மதிப்பிடப்பட்ட லாபம்",
  },
  estimatedLoss: {
    en: "Estimated Loss",
    ta: "மதிப்பிடப்பட்ட நஷ்டம்",
  },
  tapToSpeak: {
    en: "Tap to speak",
    ta: "பேச தட்டவும்",
  },
  listening: {
    en: "Listening...",
    ta: "கேட்கிறது...",
  },
  typeMessage: {
    en: "Type your message...",
    ta: "உங்கள் செய்தியை தட்டச்சு செய்யவும்...",
  },
  send: {
    en: "Send",
    ta: "அனுப்பு",
  },
  uploadImage: {
    en: "Upload Image",
    ta: "படத்தை பதிவேற்று",
  },
  uploadDocument: {
    en: "Upload Document",
    ta: "ஆவணத்தை பதிவேற்று",
  },
  groundnut: {
    en: "Groundnut",
    ta: "நிலக்கடலை",
  },
  rice: {
    en: "Rice",
    ta: "அரிசி",
  },
  millet: {
    en: "Millet",
    ta: "தினை",
  },
  sugarcane: {
    en: "Sugarcane",
    ta: "கரும்பு",
  },
  turmeric: {
    en: "Turmeric",
    ta: "மஞ்சள்",
  },
  suitabilityScore: {
    en: "Suitability",
    ta: "பொருத்தம்",
  },
  goodDayToPlant: {
    en: "Today is a good day to plant groundnut.",
    ta: "இன்று நிலக்கடலை விதைக்க நல்ல நாள்.",
  },
  aiGreeting: {
    en: "Hello! I am your Smart Farmer Assistant. How can I help you today?",
    ta: "வணக்கம்! நான் உங்கள் ஸ்மார்ட் விவசாயி உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
  },
  perKg: {
    en: "per kg",
    ta: "ஒரு கிலோவுக்கு",
  },
  perQuintal: {
    en: "per quintal",
    ta: "ஒரு குவிண்டாலுக்கு",
  },
  settings: {
    en: "Settings",
    ta: "அமைப்புகள்",
  },
  changePassword: {
    en: "Change Password",
    ta: "கடவுச்சொல்லை மாற்று",
  },
  languageSettings: {
    en: "Language Settings",
    ta: "மொழி அமைப்புகள்",
  },
  selectLanguage: {
    en: "Select Language",
    ta: "மொழியைத் தேர்ந்தெடுக்கவும்",
  },
  currentPassword: {
    en: "Current Password",
    ta: "தற்போதைய கடவுச்சொல்",
  },
  newPassword: {
    en: "New Password",
    ta: "புதிய கடவுச்சொல்",
  },
  confirmNewPassword: {
    en: "Confirm New Password",
    ta: "புதிய கடவுச்சொல்லை உறுதிப்படுத்தவும்",
  },
  updatePassword: {
    en: "Update Password",
    ta: "கடவுச்சொல்லை புதுப்பிக்கவும்",
  },
  passwordMismatch: {
    en: "Passwords do not match!",
    ta: "கடவுச்சொற்கள் பொருந்தவில்லை!",
  },
  passwordChanged: {
    en: "Password changed successfully!",
    ta: "கடவுச்சொல் வெற்றிகரமாக மாற்றப்பட்டது!",
  },
  logout: {
    en: "Logout",
    ta: "வெளியேறு",
  },
  addMemory: {
    en: "Add Memory",
    ta: "நினைவகத்தைச் சேர்க்கவும்",
  },
  editMemory: {
    en: "Edit Memory",
    ta: "நினைவகத்தைத் திருத்து",
  },
  deleteMemory: {
    en: "Delete Memory",
    ta: "நினைவகத்தை நீக்கு",
  },
  title: {
    en: "Title",
    ta: "தலைப்பு",
  },
  description: {
    en: "Description",
    ta: "விளக்கம்",
  },
  save: {
    en: "Save",
    ta: "சேமி",
  },
  cancel: {
    en: "Cancel",
    ta: "ரத்து செய்",
  },
  edit: {
    en: "Edit",
    ta: "திருத்து",
  },
  delete: {
    en: "Delete",
    ta: "நீக்கு",
  },
  nearbyMarkets: {
    en: "Nearby Markets",
    ta: "அருகிலுள்ள சந்தைகள்",
  },
  whereToBuy: {
    en: "Where to Buy",
    ta: "எங்கு வாங்குவது",
  },
  whereToSell: {
    en: "Where to Sell",
    ta: "எங்கு விற்பது",
  },
  distance: {
    en: "Distance",
    ta: "தூரம்",
  },
  km: {
    en: "km",
    ta: "கி.மீ",
  },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("userLanguage") as Language
    if (savedLanguage) {
      setLanguage(savedLanguage)
    }
  }, [])

  const t = useCallback(
    (key: string): string => {
      const translation = translations[key]
      if (!translation) return key
      return translation[language]
    },
    [language]
  )

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
