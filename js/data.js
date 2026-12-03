/* =========================================================
   ✏️  عدّل بياناتك هنا فقط — كل محتوى الموقع موجود في هذا الملف
   كل نص له نسختان: ar (عربي) و en (إنجليزي)
   ========================================================= */

const SITE = {
  // ---------- المعلومات الأساسية ----------
  name: { ar: "محمد عمارة", en: "Mohamed Emara" },
  role: { ar: "مطوّر واجهات أمامية", en: "Frontend Developer" },
  tagline: {
    ar: "أبني واجهات ويب متجاوبة وسريعة باستخدام HTML و CSS و JavaScript و React — وأبحث عن فرصة للعمل والتعلّم ضمن فريق.",
    en: "I build fast, responsive web interfaces with HTML, CSS, JavaScript and React — looking for a role where I can learn and grow with a team.",
  },
  photo: "", // ضع مسار صورتك هنا مثل: "images/me.jpg" — اتركه فارغاً لعرض الأحرف الأولى
  cv: "",    // مسار ملف السيرة الذاتية مثل: "cv.pdf" — اتركه فارغاً لإخفاء الزر
  available: true, // يظهر شارة "متاح للعمل"

  // ---------- فيديو خلفية الواجهة (اختياري) ----------
  // ضع مسار فيديو مثل "videos/hero.mp4" ليظهر خلف القسم الأول ويتحرك مع التمرير
  heroVideo: "",

  about: {
    ar: "مطوّر واجهات أمامية من الإسكندرية، مصر. تعلّمت ذاتياً لأكثر من سنة ونصف HTML و CSS و JavaScript، وأتعلّم React حالياً، وبنيت مشاريع شخصية لتطوير مهاراتي. حاصل على بكالوريوس نظم المعلومات الإدارية (MIS)، ولدي خبرة سابقة في الأتمتة باستخدام AutoIt و Python. أبحث عن وظيفة Junior أو تدريب لاكتساب خبرة عملية حقيقية والنمو ضمن فريق.",
    en: "Frontend developer from Alexandria, Egypt. Over 1.5 years of self-study in HTML, CSS and JavaScript, currently learning React, with personal projects built to sharpen my skills. I hold a Bachelor's in Management Information Systems (MIS) and have previous experience in automation with AutoIt and Python. Looking for a junior frontend role or an internship to gain real-world experience and grow with a team.",
  },

  // ---------- الأرقام (تظهر في قسم "عني") ----------
  stats: [
    { value: "1+",  label: { ar: "سنوات خبرة", en: "Years Experience" } },
    { value: "2+",  label: { ar: "مشروع منجز", en: "Projects Done" } },
  ],

  // ---------- المهارات ----------
  skills: [
    { name: "HTML / CSS", level: 90 },
    { name: "JavaScript", level: 80 },
    { name: "React", level: 60 },
    { name: "Git / GitHub", level: 75 },
    { name: "Node.js", level: 50 },
  ],

  // ---------- أدوات وتقنيات أخرى (تظهر كوسوم تحت المهارات) ----------
  tools: ["Responsive Design", "DOM", "GitHub Pages", "VS Code", "Chrome DevTools", "Python", "AutoIt", "C++"],

  // ---------- مسيرتي (من السيرة الذاتية) ----------
  experience: [
    {
      title: { ar: "تعلّم ذاتي: تطوير الواجهات الأمامية", en: "Self-Learning: Frontend Development" },
      place: { ar: "تفرّغ كامل", en: "Full-time" },
      period: { ar: "حتى الآن", en: "Present" },
      points: [
        { ar: "دراسة HTML و CSS و JavaScript و React بتفرّغ كامل وبناء مشاريع عملية.", en: "Studying HTML, CSS, JavaScript and React full-time and building projects." },
      ],
    },
    {
      title: { ar: "مشاريع أتمتة (AutoIt)", en: "Automation Projects (AutoIt)" },
      place: { ar: "عمل مع فريق", en: "Team work" },
      period: { ar: "2020 – 2022", en: "2020 – 2022" },
      points: [
        { ar: "بناء سكربتات تجمع البيانات من موقع ويب كل 2–3 أيام لصالح فريق.", en: "Built scripts that scraped data from a website every 2–3 days for a team." },
        { ar: "أتمتة مهام المتصفح مثل فتح الصفحات وتنزيل الملفات.", en: "Automated browser tasks such as opening pages and downloading files." },
      ],
    },
  ],

  education: [
    {
      title: { ar: "بكالوريوس نظم المعلومات الإدارية (MIS)", en: "Bachelor of Management Information Systems (MIS)" },
      place: { ar: "المعهد العالي للعلوم الإدارية والحاسبات — الكيلو 47", en: "Higher Institute of Administrative Sciences and Computers, Km 47" },
      period: { ar: "يونيو 2021", en: "June 2021" },
    },
  ],

  courses: [
    { name: "JavaScript Bootcamp", by: "Elzero Web School" },
    { name: "React JS", by: "Tarmeez Academy" },
    { name: "Python", by: "Elzero Web School" },
    { name: "Programming Foundations (C++)", by: "Programming Advices" },
  ],

  languages: [
    { name: { ar: "العربية", en: "Arabic" }, level: { ar: "اللغة الأم", en: "Native" } },
    { name: { ar: "الإنجليزية", en: "English" }, level: { ar: "متوسط", en: "Intermediate" } },
  ],

  // ---------- الخدمات ----------
  services: [
    {
      icon: "code",
      title: { ar: "تطوير مواقع الويب", en: "Web Development" },
      text: { ar: "مواقع سريعة ومتجاوبة مع جميع الشاشات بأحدث التقنيات.", en: "Fast, fully responsive websites built with modern tech." },
    },
    {
      icon: "terminal",
      title: { ar: "سكربتات الأتمتة", en: "Automation Scripts" },
      text: { ar: "سكربتات بـ Python و AutoIt لجمع البيانات من المواقع (Web Scraping) وأتمتة المهام المتكررة في المتصفح لتوفير وقتك.", en: "Python and AutoIt scripts for web scraping and automating repetitive browser tasks to save you time." },
    },
  ],

  // ---------- الأعمال ----------
  // category: يجب أن تطابق أحد مفاتيح categories بالأسفل
  // image: مسار الصورة مثل "images/project1.jpg" — اتركه فارغاً لعرض خلفية ملوّنة
  categories: {
    web:    { ar: "مواقع", en: "Websites" },
    store:  { ar: "متاجر", en: "Stores" },
    app:    { ar: "تطبيقات", en: "Apps" },
    design: { ar: "تصميم", en: "Design" },
  },

  projects: [
    {
      title: { ar: "تطبيق الطقس", en: "Weather App" },
      category: "app",
      image: "",
      description: {
        ar: "ابحث عن أي مدينة لترى الطقس الحالي وتوقعات 5 أيام من بيانات حيّة، مع التبديل بين °C و°F، أيقونات حسب حالة الطقس، رسالة خطأ واضحة للمدن غير الموجودة، وتصميم متجاوب.",
        en: "Search any city to see the current weather and a 5-day forecast from live data, switch between °C and °F, weather icons based on API codes, clear errors for unknown cities, and a responsive layout.",
      },
      tags: ["React", "JavaScript", "CSS", "Open-Meteo API"],
      liveUrl: "https://emaraelbrka-byte.github.io/weather",
      codeUrl: "https://github.com/emaraelbrka-byte/weather",
    },
    {
      title: { ar: "أكاديمية Octopus للسباحة", en: "Octopus Sports Academy" },
      category: "web",
      image: "",
      description: {
        ar: "تطبيق ويب لأكاديمية سباحة: يبحث المستخدم عن الكمبوند ويسجّل ويحجز حصة، مع تسجيل دخول وتأكيد بالبريد وعدّاد تنازلي للحصة، وتسجيل حضور بكود QR يتغيّر كل 90 ثانية.",
        en: "Web app for a swimming academy: users find their condo, sign up and book a class, with login, email verification, a class countdown, and QR-code check-in that changes every 90 seconds.",
      },
      tags: ["JavaScript", "Node.js", "Express", "PostgreSQL"],
      liveUrl: "",
      codeUrl: "https://github.com/emaraelbrka-byte/Octopus_Sports_Academy",
    },
  ],

  // ---------- آراء العملاء ----------
  // أضف آراء عملاء حقيقية هنا لاحقاً — القسم يختفي تلقائياً وهو فارغ
  testimonials: [],

  // ---------- التواصل ----------
  // اترك أي رابط فارغاً "" لإخفائه
  contact: {
    email: "emara.elbrka@gmail.com",
    whatsapp: "201042083541", // رقمك بالصيغة الدولية بدون + أو أصفار بادئة
    upwork: "https://www.upwork.com/freelancers/",
    mostaql: "https://mostaql.com/u/",
    khamsat: "",
    freelancer: "",
    linkedin: "https://www.linkedin.com/in/",
    github: "https://github.com/emaraelbrka-byte",
    behance: "",
  },
};
