/* =========================================================
   ✏️  عدّل بياناتك هنا فقط — كل محتوى الموقع موجود في هذا الملف
   كل نص له نسختان: ar (عربي) و en (إنجليزي)
   ========================================================= */

const SITE = {
  // ---------- المعلومات الأساسية ----------
  name: { ar: "محمد", en: "Mohamed" },
  role: { ar: "مطوّر ويب ومصمم واجهات", en: "Web Developer & UI Designer" },
  tagline: {
    ar: "أحوّل أفكارك إلى مواقع وتطبيقات سريعة، أنيقة، وجاهزة للعمل — بتسليم في الموعد وتواصل واضح.",
    en: "I turn your ideas into fast, elegant, production-ready websites and apps — delivered on time with clear communication.",
  },
  photo: "", // ضع مسار صورتك هنا مثل: "images/me.jpg" — اتركه فارغاً لعرض الأحرف الأولى
  cv: "",    // مسار ملف السيرة الذاتية مثل: "cv.pdf" — اتركه فارغاً لإخفاء الزر
  available: true, // يظهر شارة "متاح للعمل"

  // ---------- فيديو خلفية الواجهة (اختياري) ----------
  // ضع مسار فيديو مثل "videos/hero.mp4" ليظهر خلف القسم الأول ويتحرك مع التمرير
  heroVideo: "",

  // ---------- قسم العرض السينمائي (يتوسع مع التمرير) ----------
  // ضع صورة أو فيديو — إن تُركا فارغين يُعرض كولاج متحرك من مشاريعك
  showcase: {
    video: "", // مثل "videos/showreel.mp4" (الأولوية للفيديو)
    image: "", // مثل "images/showcase.jpg"
    title: { ar: "أعمال تتحدث عن نفسها", en: "Work that speaks for itself" },
    text: {
      ar: "كل مشروع مصمَّم بعناية ليترك انطباعاً لا يُنسى.",
      en: "Every project is crafted to leave a lasting impression.",
    },
  },

  about: {
    ar: "مطوّر ويب مستقل بخبرة في بناء مواقع الشركات، المتاجر الإلكترونية ولوحات التحكم. أهتم بالتفاصيل، بسرعة الأداء، وبتجربة المستخدم. عملت مع عملاء من عدة دول وأحرص على أن يكون كل مشروع قابلاً للتطوير والصيانة بسهولة.",
    en: "Freelance web developer experienced in building business websites, e-commerce stores and dashboards. I care about details, performance and user experience. I've worked with clients from multiple countries and make sure every project is easy to scale and maintain.",
  },

  // ---------- الأرقام (تظهر في قسم "عني") ----------
  stats: [
    { value: "3+",  label: { ar: "سنوات خبرة", en: "Years Experience" } },
    { value: "40+", label: { ar: "مشروع منجز", en: "Projects Done" } },
    { value: "25+", label: { ar: "عميل سعيد", en: "Happy Clients" } },
    { value: "100%", label: { ar: "نسبة الإنجاز", en: "Job Success" } },
  ],

  // ---------- المهارات ----------
  skills: [
    { name: "HTML / CSS", level: 95 },
    { name: "JavaScript", level: 90 },
    { name: "React", level: 85 },
    { name: "Node.js", level: 75 },
    { name: "WordPress", level: 80 },
    { name: "Figma", level: 70 },
  ],

  // ---------- الخدمات ----------
  services: [
    {
      icon: "code",
      title: { ar: "تطوير مواقع الويب", en: "Web Development" },
      text: { ar: "مواقع سريعة ومتجاوبة مع جميع الشاشات بأحدث التقنيات.", en: "Fast, fully responsive websites built with modern tech." },
    },
    {
      icon: "cart",
      title: { ar: "المتاجر الإلكترونية", en: "E-commerce Stores" },
      text: { ar: "متاجر متكاملة مع بوابات الدفع وإدارة المنتجات.", en: "Complete stores with payment gateways and product management." },
    },
    {
      icon: "pen",
      title: { ar: "تصميم الواجهات UI/UX", en: "UI/UX Design" },
      text: { ar: "تصاميم عصرية تركّز على سهولة الاستخدام وزيادة التحويل.", en: "Modern designs focused on usability and conversion." },
    },
    {
      icon: "bolt",
      title: { ar: "تحسين الأداء وSEO", en: "Performance & SEO" },
      text: { ar: "تسريع المواقع الحالية وتحسين ظهورها في محركات البحث.", en: "Speed up existing sites and improve search rankings." },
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
      title: { ar: "متجر أزياء إلكتروني", en: "Fashion E-commerce Store" },
      category: "store",
      image: "",
      description: {
        ar: "متجر كامل مع سلة مشتريات، دفع إلكتروني، ولوحة تحكم لإدارة الطلبات والمخزون.",
        en: "Full store with cart, online payments, and an admin dashboard for orders and inventory.",
      },
      tags: ["React", "Node.js", "Stripe"],
      liveUrl: "#",
      codeUrl: "",
    },
    {
      title: { ar: "موقع شركة عقارات", en: "Real Estate Company Website" },
      category: "web",
      image: "",
      description: {
        ar: "موقع تعريفي مع بحث متقدم في العقارات، خرائط تفاعلية، ونموذج حجز معاينة.",
        en: "Company site with advanced property search, interactive maps, and viewing booking form.",
      },
      tags: ["WordPress", "PHP", "Google Maps"],
      liveUrl: "#",
      codeUrl: "",
    },
    {
      title: { ar: "لوحة تحكم تحليلات", en: "Analytics Dashboard" },
      category: "app",
      image: "",
      description: {
        ar: "لوحة تحكم لعرض المبيعات والإحصائيات برسوم بيانية لحظية وتقارير قابلة للتصدير.",
        en: "Dashboard showing sales and stats with real-time charts and exportable reports.",
      },
      tags: ["Vue", "Chart.js", "Firebase"],
      liveUrl: "#",
      codeUrl: "#",
    },
    {
      title: { ar: "تصميم تطبيق توصيل", en: "Delivery App UI Design" },
      category: "design",
      image: "",
      description: {
        ar: "تصميم كامل لتطبيق توصيل طعام: 30+ شاشة، نظام ألوان، ونموذج أولي تفاعلي.",
        en: "Complete food-delivery app design: 30+ screens, design system, and interactive prototype.",
      },
      tags: ["Figma", "Prototype"],
      liveUrl: "#",
      codeUrl: "",
    },
    {
      title: { ar: "صفحة هبوط لمنتج SaaS", en: "SaaS Landing Page" },
      category: "web",
      image: "",
      description: {
        ar: "صفحة هبوط عالية التحويل مع حركات سلسة وتقييم 98 على Lighthouse.",
        en: "High-converting landing page with smooth animations and a 98 Lighthouse score.",
      },
      tags: ["HTML", "Tailwind", "GSAP"],
      liveUrl: "#",
      codeUrl: "#",
    },
    {
      title: { ar: "نظام حجز مواعيد", en: "Appointment Booking System" },
      category: "app",
      image: "",
      description: {
        ar: "نظام حجز لعيادات مع تذكير عبر واتساب وإدارة جداول الأطباء.",
        en: "Clinic booking system with WhatsApp reminders and doctor schedule management.",
      },
      tags: ["Laravel", "MySQL"],
      liveUrl: "#",
      codeUrl: "",
    },
  ],

  // ---------- آراء العملاء ----------
  testimonials: [
    {
      name: "Sarah M.",
      from: { ar: "مالكة متجر — كندا", en: "Store Owner — Canada" },
      text: {
        ar: "عمل احترافي جداً وتواصل ممتاز. تم التسليم قبل الموعد وبجودة فاقت توقعاتي.",
        en: "Very professional work and excellent communication. Delivered ahead of schedule and beyond my expectations.",
      },
    },
    {
      name: "خالد ع.",
      from: { ar: "مدير شركة — السعودية", en: "CEO — Saudi Arabia" },
      text: {
        ar: "فهم المطلوب من أول مرة ونفّذه بدقة. أنصح بالتعامل معه بشدة.",
        en: "Understood the requirements right away and executed them precisely. Highly recommended.",
      },
    },
    {
      name: "James R.",
      from: { ar: "مؤسس شركة ناشئة — بريطانيا", en: "Startup Founder — UK" },
      text: {
        ar: "أفضل مستقل تعاملت معه على Upwork. سأعود إليه في مشاريعي القادمة.",
        en: "Best freelancer I've hired on Upwork. Will definitely work together again.",
      },
    },
  ],

  // ---------- التواصل ----------
  // اترك أي رابط فارغاً "" لإخفائه
  contact: {
    email: "you@example.com",
    whatsapp: "201000000000", // رقمك بالصيغة الدولية بدون + أو أصفار بادئة
    upwork: "https://www.upwork.com/freelancers/",
    mostaql: "https://mostaql.com/u/",
    khamsat: "",
    freelancer: "",
    linkedin: "https://www.linkedin.com/in/",
    github: "https://github.com/",
    behance: "",
  },
};
