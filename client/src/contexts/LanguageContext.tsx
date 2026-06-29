import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "ar";

interface Translations {
  [key: string]: {
    en: string;
    ar: string;
  };
}

const translations: Translations = {
  // Navigation
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.recommendations": { en: "Recommendations", ar: "التوصيات" },
  "nav.roadmaps": { en: "Roadmaps", ar: "خرائط الطريق" },
  "nav.articles": { en: "Articles", ar: "المقالات" },
  "nav.videos": { en: "Videos", ar: "الفيديوهات" },
  "nav.community": { en: "Community", ar: "المجتمع" },
  "nav.chat": { en: "Chat", ar: "الدردشة" },

  // Home
  "home.hero.title": {
    en: "Master Tech with AI-Powered Guidance",
    ar: "أتقن التقنية مع التوجيه المدعوم بالذكاء الاصطناعي",
  },
  "home.hero.subtitle": {
    en: "Personalized recommendations, interactive roadmaps, and expert insights for developers",
    ar: "توصيات مخصصة وخرائط طريق تفاعلية ورؤى الخبراء للمبرمجين",
  },
  "home.featured": { en: "Featured Content", ar: "المحتوى المميز" },
  "home.recommendations": { en: "Top Recommendations", ar: "أفضل التوصيات" },
  "home.roadmaps": { en: "Learning Paths", ar: "مسارات التعلم" },

  // Recommendations
  "rec.frontend": { en: "Frontend", ar: "الواجهة الأمامية" },
  "rec.backend": { en: "Backend", ar: "الخادم" },
  "rec.devops": { en: "DevOps", ar: "ديفوبس" },
  "rec.ai": { en: "AI & ML", ar: "الذكاء الاصطناعي" },
  "rec.mobile": { en: "Mobile", ar: "الهاتف المحمول" },
  "rec.security": { en: "Security", ar: "الأمان" },
  "rec.data": { en: "Data Science", ar: "علوم البيانات" },
  "rec.beginner": { en: "Beginner", ar: "مبتدئ" },
  "rec.intermediate": { en: "Intermediate", ar: "متوسط" },
  "rec.advanced": { en: "Advanced", ar: "متقدم" },

  // Chat
  "chat.title": { en: "Tech Hub Assistant", ar: "مساعد مركز التقنية" },
  "chat.placeholder": {
    en: "Ask me about tools, best practices, or share a link...",
    ar: "اسألني عن الأدوات والممارسات الفضلى أو شارك رابطاً...",
  },
  "chat.send": { en: "Send", ar: "إرسال" },

  // Admin
  "admin.dashboard": { en: "Admin Dashboard", ar: "لوحة التحكم" },
  "admin.articles": { en: "Manage Articles", ar: "إدارة المقالات" },
  "admin.videos": { en: "Manage Videos", ar: "إدارة الفيديوهات" },
  "admin.recommendations": { en: "Manage Recommendations", ar: "إدارة التوصيات" },
  "admin.roadmaps": { en: "Manage Roadmaps", ar: "إدارة خرائط الطريق" },

  // Common
  "common.loading": { en: "Loading...", ar: "جاري التحميل..." },
  "common.error": { en: "An error occurred", ar: "حدث خطأ" },
  "common.save": { en: "Save", ar: "حفظ" },
  "common.delete": { en: "Delete", ar: "حذف" },
  "common.edit": { en: "Edit", ar: "تعديل" },
  "common.cancel": { en: "Cancel", ar: "إلغاء" },
  "common.logout": { en: "Logout", ar: "تسجيل الخروج" },
  "common.login": { en: "Login", ar: "تسجيل الدخول" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("language") as Language) || "en";
    }
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
