# 🚀 Tech Hub - مركز التقنية

منصة تقنية حديثة وشاملة موجهة للمبرمجين والعاملين في مجال التكنولوجيا. توفر توصيات منتقاة، خرائط طريق تفاعلية، محتوى تقني متنوع، وشات بوت ذكي يساعدك في رحلتك التقنية.

**الموقع الحي:** [Tech Hub](https://3000-i2aykhmqbn18748vjjvwf-5722ed3e.sg1.manus.computer)

**المستودع:** [GitHub - tech-hub](https://github.com/ahmedghareb22/tech-hub)

---

## ✨ المميزات الرئيسية

### 📚 محتوى تقني منتقى
- **توصيات مخصصة**: أدوات، مكتبات، مقالات، وكورسات موصى بها حسب التخصص والمستوى
- **خرائط طريق تفاعلية**: مسارات تعليمية منظمة لـ Frontend, Backend, DevOps, AI, Mobile, وغيرها
- **مقالات وفيديوهات**: محتوى تقني عالي الجودة مع إمكانية البحث والتصفية

### 🤖 شات بوت ذكي
- محادثات ذكية مع Manus LLM API
- قبول الروابط والملفات للمساعدة المخصصة
- توصيات تقنية مباشرة بناءً على احتياجاتك
- محفوظات المحادثات

### 👥 مجتمع فعال
- منطقة كتابة مجتمعية للمستخدمين
- إمكانية نشر مقالاتك التقنية الخاصة
- تفاعل مع محتوى المجتمع

### 🎛️ لوحة تحكم الإدارة
- إضافة وتعديل وإخفاء المحتوى
- إدارة التوصيات والخرائط والمقالات والفيديوهات
- التحكم في المحتوى المميز والمنشور

### 🌍 دعم متعدد اللغات
- **عربي وإنجليزي** مع تبديل فوري
- واجهة محسّنة لـ RTL (اللغات من اليمين لليسار)
- محتوى ثنائي اللغة

### 🎨 تصميم عصري
- **وضع داكن وفاتح** قابل للتبديل
- أنيميشنات احترافية مع Framer Motion
- تصميم مستجيب يعمل على جميع الأجهزة
- ألوان متناسقة وتدرجات جميلة

---

## 🛠️ التقنيات المستخدمة

### Frontend
- **React 19** - مكتبة واجهات المستخدم
- **Vite** - أداة البناء السريعة
- **Tailwind CSS 4** - نظام التصميم
- **Framer Motion** - الأنيميشنات
- **shadcn/ui** - مكونات واجهة المستخدم
- **Wouter** - التوجيه (Routing)

### Backend
- **Express.js** - خادم الويب
- **tRPC** - نقل البيانات الآمن من النوع (Type-safe RPC)
- **Drizzle ORM** - إدارة قاعدة البيانات
- **Node.js** - بيئة التشغيل

### قاعدة البيانات
- **TiDB** - قاعدة بيانات MySQL متوافقة
- **MySQL 2** - مشغل قاعدة البيانات

### المكتبات الإضافية
- **Manus LLM API** - للشات بوت الذكي
- **Manus OAuth** - للمصادقة
- **Recharts** - الرسوم البيانية
- **Date-fns** - معالجة التواريخ

---

## 📁 هيكل المشروع

```
tech-hub/
├── client/                    # الواجهة الأمامية (React)
│   ├── src/
│   │   ├── pages/            # الصفحات الرئيسية
│   │   │   ├── Home.tsx
│   │   │   ├── Chat.tsx
│   │   │   ├── Recommendations.tsx
│   │   │   ├── Roadmaps.tsx
│   │   │   ├── Articles.tsx
│   │   │   ├── Videos.tsx
│   │   │   ├── Community.tsx
│   │   │   └── Admin.tsx
│   │   ├── components/       # المكونات المشتركة
│   │   │   ├── Navigation.tsx
│   │   │   ├── AIChatBox.tsx
│   │   │   └── DashboardLayout.tsx
│   │   ├── contexts/         # React Contexts
│   │   │   ├── ThemeContext.tsx
│   │   │   └── LanguageContext.tsx
│   │   ├── lib/              # المكتبات المساعدة
│   │   ├── App.tsx           # التطبيق الرئيسي
│   │   └── index.css         # الأنماط العامة
│   └── index.html
│
├── server/                    # الخادم الخلفي (Node.js)
│   ├── routers.ts            # tRPC routers
│   ├── db.ts                 # دوال قاعدة البيانات
│   └── _core/                # الأساسيات
│       ├── index.ts
│       ├── context.ts
│       ├── llm.ts            # تكامل LLM
│       └── oauth.ts          # تكامل OAuth
│
├── drizzle/                   # إدارة قاعدة البيانات
│   ├── schema.ts             # تعريف الجداول
│   ├── migrations/           # ملفات الترحيل
│   └── meta/                 # بيانات التعريب
│
├── shared/                    # الكود المشترك
│   ├── const.ts              # الثوابت
│   └── types.ts              # الأنواع المشتركة
│
└── package.json              # إدارة الحزم
```

---

## 🚀 البدء السريع

### المتطلبات
- Node.js 18+
- pnpm أو npm
- متغيرات البيئة المطلوبة

### التثبيت

```bash
# استنساخ المستودع
git clone https://github.com/ahmedghareb22/tech-hub.git
cd tech-hub

# تثبيت الحزم
pnpm install

# إعداد متغيرات البيئة
cp .env.example .env.local
# عدّل .env.local بقيمك الخاصة
```

### تشغيل التطوير

```bash
# تشغيل الخادم والعميل معاً
pnpm run dev

# سيكون الموقع متاحاً على http://localhost:3000
```

### البناء للإنتاج

```bash
# بناء المشروع
pnpm run build

# تشغيل الإصدار الإنتاجي
pnpm run start
```

---

## 🗄️ قاعدة البيانات

### الجداول الرئيسية

#### `users`
- معلومات المستخدمين
- الدور (admin/user)
- بيانات OAuth

#### `articles`
- المقالات التقنية
- دعم العربية والإنجليزية
- إحصائيات المشاهدات والإعجابات

#### `videos`
- الفيديوهات التعليمية
- روابط YouTube
- الفئات والعلامات

#### `recommendations`
- التوصيات المنتقاة
- التخصصات والمستويات
- التقييمات

#### `roadmaps`
- خرائط الطريق التفاعلية
- العقد والمسارات
- الترتيب والألوان

#### `chat_sessions`
- جلسات الشات
- سجل المحادثات
- معرف المستخدم

---

## 🔌 API Endpoints

جميع الـ endpoints تستخدم tRPC تحت `/api/trpc`

### المصادقة
- `auth.me` - الحصول على بيانات المستخدم الحالي
- `auth.logout` - تسجيل الخروج

### المحتوى
- `content.getFeaturedArticles` - المقالات المميزة
- `content.getFeaturedVideos` - الفيديوهات المميزة
- `content.getFeaturedRecommendations` - التوصيات المميزة
- `content.getFeaturedRoadmaps` - خرائط الطريق المميزة

### التوصيات
- `recommendations.getAll` - جميع التوصيات
- `recommendations.getByLevel` - التوصيات حسب المستوى
- `recommendations.getBySpecialization` - التوصيات حسب التخصص

### الشات
- `chat.startSession` - بدء جلسة شات جديدة
- `chat.sendMessage` - إرسال رسالة
- `chat.getHistory` - الحصول على السجل

### الإدارة
- `admin.createArticle` - إنشاء مقالة
- `admin.updateArticle` - تعديل مقالة
- `admin.deleteArticle` - حذف مقالة
- (وغيرها للفيديوهات والتوصيات والخرائط)

---

## 🔐 المصادقة والأمان

- **Manus OAuth**: مصادقة آمنة عبر Manus
- **JWT Tokens**: توكنات آمنة للجلسات
- **Role-based Access**: تحكم بناءً على الأدوار (admin/user)
- **HTTPS**: جميع الاتصالات مشفرة

---

## 🌐 الترجمة والتعريب

المشروع يدعم العربية والإنجليزية بشكل كامل:

```typescript
// استخدام اللغة في المكونات
import { useLanguage } from '@/contexts/LanguageContext';

const { language, setLanguage, t } = useLanguage();

// التبديل بين اللغات
<button onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}>
  {language === 'en' ? 'العربية' : 'English'}
</button>
```

---

## 🎨 المواضيع (Dark/Light Mode)

```typescript
import { useTheme } from '@/contexts/ThemeContext';

const { theme, toggleTheme } = useTheme();

<button onClick={toggleTheme}>
  {theme === 'dark' ? '☀️' : '🌙'}
</button>
```

---

## 📊 الأنيميشنات

المشروع يستخدم Framer Motion للأنيميشنات السلسة:

```typescript
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  محتوى متحرك
</motion.div>
```

---

## 🧪 الاختبارات

```bash
# تشغيل الاختبارات
pnpm run test

# الاختبارات موجودة في ملفات .test.ts
```

---

## 📝 متغيرات البيئة

```env
# قاعدة البيانات
DATABASE_URL=mysql://user:password@host:port/database

# OAuth
VITE_APP_ID=your_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://login.manus.im

# LLM
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your_api_key

# الأمان
JWT_SECRET=your_secret_key

# معلومات المالك
OWNER_OPEN_ID=your_open_id
OWNER_NAME=Your Name
```

---

## 🚀 النشر والاستضافة

المشروع جاهز للنشر على:
- **Manus** - الاستضافة المدمجة
- **Vercel** - للـ Frontend
- **Railway** - للـ Backend
- **Render** - خيار شامل

---

## 📚 الموارد والمراجع

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [tRPC](https://trpc.io)
- [Drizzle ORM](https://orm.drizzle.team)
- [Framer Motion](https://www.framer.com/motion)

---

## 🤝 المساهمة

نرحب بالمساهمات! يرجى:

1. عمل Fork للمستودع
2. إنشاء فرع للميزة (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push إلى الفرع (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

---

## 📄 الترخيص

هذا المشروع مرخص تحت MIT License - انظر ملف [LICENSE](LICENSE) للتفاصيل.

---

## 👤 المؤلف

**Ahmed Ghareb**
- GitHub: [@ahmedghareb22](https://github.com/ahmedghareb22)
- البريد الإلكتروني: ahmed2003ghareb@gmail.com

---

## 🙏 شكر وتقدير

شكر خاص لـ:
- فريق Manus على الأدوات والخدمات
- مجتمع React والـ Web Development
- جميع المساهمين والمستخدمين

---

## 📞 الدعم والتواصل

إذا واجهت أي مشاكل أو لديك اقتراحات:
- 📧 البريد الإلكتروني: ahmed2003ghareb@gmail.com
- 🐛 أبلغ عن الأخطاء: [Issues](https://github.com/ahmedghareb22/tech-hub/issues)
- 💬 النقاشات: [Discussions](https://github.com/ahmedghareb22/tech-hub/discussions)

---

## 🎯 الخطط المستقبلية

- [ ] إضافة نظام التصنيفات المتقدمة
- [ ] تطبيق الهاتف المحمول (React Native)
- [ ] تكامل مع منصات أخرى (Dev.to, Medium)
- [ ] نظام الإشعارات المتقدم
- [ ] تحليلات مفصلة للمستخدمين
- [ ] نظام التعليقات والمناقشات
- [ ] ميزة الحفظ والمفضلة

---

**آخر تحديث:** 29 يونيو 2026

---

<div align="center">

صُنع بـ ❤️ باستخدام React و Tailwind CSS و tRPC

⭐ إذا أعجبك المشروع، لا تنسَ إضافة نجمة!

</div>
