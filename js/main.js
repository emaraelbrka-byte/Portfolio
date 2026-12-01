/* ===== لا تحتاج لتعديل هذا الملف — عدّل js/data.js بدلاً منه ===== */

const UI = {
  nav: {
    about: { ar: "عني", en: "About" },
    services: { ar: "خدماتي", en: "Services" },
    work: { ar: "أعمالي", en: "Work" },
    testimonials: { ar: "آراء العملاء", en: "Reviews" },
    contact: { ar: "تواصل", en: "Contact" },
  },
  hero: {
    available: { ar: "متاح لمشاريع جديدة", en: "Available for new projects" },
    hi: { ar: "مرحباً، أنا", en: "Hi, I'm" },
    hire: { ar: "وظّفني الآن", en: "Hire Me" },
    work: { ar: "شاهد أعمالي", en: "View My Work" },
    cv: { ar: "تحميل السيرة الذاتية", en: "Download CV" },
  },
  about: { eyebrow: { ar: "من أنا", en: "About Me" }, title: { ar: "شغفي هو بناء تجارب رقمية مميزة", en: "Passionate about crafting great digital experiences" } },
  services: { eyebrow: { ar: "ماذا أقدم", en: "What I Offer" }, title: { ar: "خدمات تساعد عملك على النمو", en: "Services that help your business grow" } },
  work: {
    eyebrow: { ar: "معرض الأعمال", en: "Portfolio" },
    title: { ar: "مشاريع أفتخر بها", en: "Projects I'm proud of" },
    all: { ar: "الكل", en: "All" },
    live: { ar: "معاينة مباشرة", en: "Live Preview" },
    code: { ar: "الكود المصدري", en: "Source Code" },
  },
  testimonials: { eyebrow: { ar: "آراء العملاء", en: "Testimonials" }, title: { ar: "ماذا يقول عملائي", en: "What my clients say" } },
  contact: {
    eyebrow: { ar: "لنعمل معاً", en: "Let's Work Together" },
    title: { ar: "لديك مشروع في ذهنك؟", en: "Have a project in mind?" },
    text: { ar: "راسلني وسأرد عليك خلال 24 ساعة بعرض مناسب لاحتياجاتك.", en: "Message me and I'll reply within 24 hours with a proposal tailored to your needs." },
    name: { ar: "اسمك", en: "Your name" },
    subject: { ar: "موضوع المشروع", en: "Project subject" },
    message: { ar: "تفاصيل المشروع والميزانية والمدة المتوقعة...", en: "Project details, budget and timeline..." },
    send: { ar: "إرسال الرسالة", en: "Send Message" },
  },
  footer: { rights: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" } },
};

const ICONS = {
  code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  pen: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
  bolt: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
  mobile: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  chart: '<path d="M18 20V10M12 20V4M6 20v-6"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
  whatsapp: '<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.5A8.5 8.5 0 1 1 21 11.5z"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.5 3.3 6.7 6.4 7A3.4 3.4 0 0 0 9 18.1V22"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>',
};
const svg = (name) => `<svg viewBox="0 0 24 24">${ICONS[name] || ICONS.code}</svg>`;

// روابط التواصل: الأيقونة إما SVG أو أحرف مختصرة
const CONTACT_META = {
  email:      { label: "Email",         icon: svg("mail"),     href: (v) => `mailto:${v}`, show: (v) => v },
  whatsapp:   { label: "WhatsApp",      icon: svg("whatsapp"), href: (v) => `https://wa.me/${v}`, show: (v) => "+" + v },
  upwork:     { label: "Upwork",        icon: "<b>Up</b>" },
  mostaql:    { label: { ar: "مستقل", en: "Mostaql" }, icon: "<b>M</b>" },
  khamsat:    { label: { ar: "خمسات", en: "Khamsat" }, icon: "<b>5</b>" },
  freelancer: { label: "Freelancer",    icon: "<b>F</b>" },
  linkedin:   { label: "LinkedIn",      icon: svg("linkedin") },
  github:     { label: "GitHub",        icon: svg("github") },
  behance:    { label: "Behance",       icon: "<b>Bē</b>" },
};

const GRADS = [
  ["#6c4cf5", "#00b8d9"], ["#f5576c", "#f093fb"], ["#11998e", "#38ef7d"],
  ["#fc4a1a", "#f7b733"], ["#4776e6", "#8e54e9"], ["#0f2027", "#2c5364"],
];

let lang = localGet("lang") || "ar";
let currentFilter = "all";

/* ---------- helpers ---------- */
function localGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function localSet(k, v) { try { localStorage.setItem(k, v); } catch {} }
const $ = (s) => document.querySelector(s);
const t = (v) => (v && typeof v === "object" ? v[lang] ?? v.en ?? "" : v ?? "");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const initials = (s) => s.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const getPath = (obj, path) => path.split(".").reduce((o, k) => o?.[k], obj);

function thumb(p, i) {
  if (p.image) return `<img src="${esc(p.image)}" alt="${esc(t(p.title))}" loading="lazy">`;
  const [a, b] = GRADS[i % GRADS.length];
  return `<div class="thumb-ph" style="--a:${a};--b:${b}"><span>${esc(t(p.title))}</span></div>`;
}

/* ---------- render ---------- */
function render() {
  const S = SITE;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = `${t(S.name)} — ${t(S.role)}`;
  $("#langBtn").textContent = lang === "ar" ? "EN" : "ع";

  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(getPath(UI, el.dataset.i18n))));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(getPath(UI, el.dataset.i18nPh))));

  // header / hero
  $("#logo").innerHTML = `${esc(t(S.name))}<span>.</span>`;
  $("#heroName").textContent = t(S.name);
  $("#heroRole").textContent = t(S.role);
  $("#heroTagline").textContent = t(S.tagline);
  $("#availBadge").style.display = S.available ? "" : "none";
  $("#heroPhoto").innerHTML = S.photo
    ? `<img src="${esc(S.photo)}" alt="${esc(t(S.name))}">`
    : `<span class="grad">${esc(initials(t(S.name)))}</span>`;
  const cv = $("#cvBtn");
  cv.style.display = S.cv ? "" : "none";
  if (S.cv) cv.href = S.cv;

  // contact links (used in hero + contact)
  const links = Object.entries(S.contact).filter(([k, v]) => v && CONTACT_META[k]);
  $("#heroSocials").innerHTML = links.map(([k, v]) => {
    const m = CONTACT_META[k];
    const href = m.href ? m.href(v) : v;
    return `<a href="${esc(href)}" target="_blank" rel="noopener" title="${esc(t(m.label))}">${m.icon}</a>`;
  }).join("");
  $("#contactLinks").innerHTML = links.map(([k, v]) => {
    const m = CONTACT_META[k];
    const href = m.href ? m.href(v) : v;
    const shown = m.show ? m.show(v) : "";
    return `<a href="${esc(href)}" target="_blank" rel="noopener"><span class="ci">${m.icon}</span>${esc(t(m.label))}${shown ? `<span class="val">${esc(shown)}</span>` : ""}</a>`;
  }).join("");

  // about
  $("#aboutText").textContent = t(S.about);
  $("#stats").innerHTML = S.stats.map((s) => `<div class="stat"><b class="grad">${esc(s.value)}</b><span>${esc(t(s.label))}</span></div>`).join("");
  $("#skills").innerHTML = S.skills.map((s) =>
    `<div><div class="skill-top"><span>${esc(s.name)}</span><span>${s.level}%</span></div><div class="bar"><i data-w="${s.level}"></i></div></div>`
  ).join("");

  // services
  $("#servicesList").innerHTML = S.services.map((s) =>
    `<div class="service reveal"><div class="ico">${svg(s.icon)}</div><h3>${esc(t(s.title))}</h3><p>${esc(t(s.text))}</p></div>`
  ).join("");

  // filters + projects
  const usedCats = [...new Set(S.projects.map((p) => p.category))];
  $("#filters").innerHTML = [["all", UI.work.all], ...usedCats.map((c) => [c, S.categories[c] || c])]
    .map(([k, label]) => `<button class="filter ${k === currentFilter ? "active" : ""}" data-filter="${esc(k)}">${esc(t(label))}</button>`)
    .join("");
  renderProjects();

  // testimonials
  $("#testimonialsList").innerHTML = S.testimonials.map((r) =>
    `<div class="testimonial reveal"><div class="stars">★★★★★</div><p>"${esc(t(r.text))}"</p>
      <div class="who"><div class="avatar">${esc(initials(r.name))}</div><div><b>${esc(r.name)}</b><span>${esc(t(r.from))}</span></div></div></div>`
  ).join("");
  $("#testimonials").style.display = S.testimonials.length ? "" : "none";

  $("#year").textContent = new Date().getFullYear();
  $("#footName").textContent = t(S.name);

  // marquee: عناوين الخدمات مكررة
  const words = S.services.map((s) => t(s.title));
  const line = Array(4).fill(words.join("  ✦  ")).join("  ✦  ") + "  ✦";
  $("#mq1").textContent = line;
  $("#mq2").textContent = line;

  renderMedia();
  observeReveal();
  bindProjects();
  if (motionOn) ScrollTrigger.refresh();
}

/* ---------- hero video + showcase media ---------- */
const videoTag = (src) => `<video src="${esc(src)}" autoplay muted loop playsinline preload="metadata"></video>`;
let mediaRendered = false;
function renderMedia() {
  const S = SITE, sc = S.showcase || {};
  $("#showcaseTitle").textContent = t(sc.title);
  $("#showcaseText").textContent = t(sc.text);
  // بطاقات زجاجية عائمة بأسماء المشاريع (عند عدم وجود صورة/فيديو)
  $("#showcaseFloat").innerHTML = sc.video || sc.image ? "" : S.projects.slice(0, 4)
    .map((p, i) => `<span class="fl fl${i + 1}"><i style="background:linear-gradient(135deg,${GRADS[i % GRADS.length].join(",")})"></i>${esc(t(p.title))}</span>`)
    .join("");
  if (mediaRendered) return; // الوسائط لا تتغير مع اللغة — لا نعيد تحميل الفيديو
  mediaRendered = true;

  if (S.heroVideo) {
    $("#heroBg").innerHTML = videoTag(S.heroVideo);
    $("#home").classList.add("has-video");
  }

  if (sc.video) $("#showcaseMedia").innerHTML = videoTag(sc.video);
  else if (sc.image) $("#showcaseMedia").innerHTML = `<img src="${esc(sc.image)}" alt="">`;
  else $("#showcaseMedia").innerHTML = `<div class="aurora"><i></i><i></i><i></i><b></b></div>`;

  // تشغيل الفيديو فقط عندما يكون ظاهراً
  const vio = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())));
  document.querySelectorAll("video").forEach((v) => vio.observe(v));
}

/* =========================================================
   الحركة مع التمرير — GSAP + ScrollTrigger + Lenis
   ========================================================= */
const motionOn = !!(window.gsap && window.ScrollTrigger) && !matchMedia("(prefers-reduced-motion: reduce)").matches;
let lenis = null;
let projectTriggers = [];

function setupMotion() {
  if (!motionOn) return;
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("motion");

  // تمرير ناعم
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    // روابط القائمة تنتقل بنعومة
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      const id = a?.getAttribute("href");
      if (!id || id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: id === "#home" ? 0 : -72, duration: 1.6 });
    });
  }
}

function initScenes() {
  if (!motionOn) return;
  const isMobile = matchMedia("(max-width: 800px)").matches;

  // 1) دخول الواجهة عند فتح الصفحة
  gsap.timeline({ defaults: { ease: "power4.out" } })
    .from(".hero-blobs i", { scale: 0, opacity: 0, duration: 2, stagger: 0.2 }, 0)
    .from(".hero-text > *", { y: 70, opacity: 0, duration: 1.2, stagger: 0.1 }, 0.1)
    .from(".hero-photo", { scale: 0.5, opacity: 0, rotate: -25, duration: 1.6, ease: "expo.out" }, 0.25)
    .from(".header", { y: -80, opacity: 0, duration: 1 }, 0.2);

  // 2) الواجهة أثناء التمرير: طبقات تتحرك بسرعات مختلفة
  const hero = { trigger: "#home", start: "top top", end: "bottom top", scrub: true };
  gsap.to("#heroTextPar", { yPercent: -40, opacity: 0, ease: "none", scrollTrigger: hero });
  gsap.to("#heroFloat", { y: () => innerHeight * 0.3, scale: 0.7, rotate: -12, opacity: 0, ease: "none", scrollTrigger: hero });
  gsap.to(".hero-blobs .b1", { y: 300, x: 120, ease: "none", scrollTrigger: hero });
  gsap.to(".hero-blobs .b2", { y: -200, x: -100, ease: "none", scrollTrigger: hero });
  gsap.to(".hero-blobs .b3", { y: 400, scale: 1.4, ease: "none", scrollTrigger: hero });
  gsap.to("#heroBg video", { yPercent: 25, scale: 1.2, ease: "none", scrollTrigger: hero });
  gsap.to("#scrollHint", { opacity: 0, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "+=200", scrub: true } });

  // 3) العرض السينمائي: الإطار يكبر حتى يملأ الشاشة
  gsap.timeline({ scrollTrigger: { trigger: "#showcase", start: "top top", end: "bottom bottom", scrub: 1.2 } })
    .fromTo("#showcaseFrame",
      { clipPath: isMobile ? "inset(20% 6% 20% 6% round 28px)" : "inset(14% 22% 14% 22% round 40px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1 })
    .fromTo("#showcaseMedia", { scale: 1.5 }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0)
    // العنوان ظاهر من البداية صغيراً ثم يكبر مع الإطار
    .fromTo("#showcaseTitle", { scale: 0.5 }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0)
    .fromTo("#showcaseText", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" }, 0.65)
    // البطاقات العائمة تنتشر للخارج
    .fromTo(".fl1", { x: 0, y: 0 }, { x: () => -innerWidth * 0.14, y: () => -innerHeight * 0.04, ease: "power2.inOut", duration: 1 }, 0)
    .fromTo(".fl2", { x: 0, y: 0 }, { x: () => innerWidth * 0.14, y: () => -innerHeight * 0.05, ease: "power2.inOut", duration: 1 }, 0)
    .fromTo(".fl3", { x: 0, y: 0 }, { x: () => -innerWidth * 0.15, y: () => innerHeight * 0.1, ease: "power2.inOut", duration: 1 }, 0)
    .fromTo(".fl4", { x: 0, y: 0 }, { x: () => innerWidth * 0.13, y: () => innerHeight * 0.12, ease: "power2.inOut", duration: 1 }, 0)
    .to({}, { duration: 0.25 }); // ثبات قصير قبل المتابعة

  // 4) شريط النص: صفّان يتحركان بعكس بعضهما
  const mq = { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true };
  gsap.fromTo("#mq1", { x: 0 }, { x: () => -innerWidth * 0.7, ease: "none", scrollTrigger: mq });
  gsap.fromTo("#mq2", { x: () => -innerWidth * 0.7 }, { x: 0, ease: "none", scrollTrigger: mq });

  // 5) عناوين الأقسام تنزلق مع خفوت بسيط
  gsap.utils.toArray(".section-head h2").forEach((h) => {
    gsap.fromTo(h, { y: 40 }, { y: -20, ease: "none", scrollTrigger: { trigger: h, start: "top bottom", end: "bottom top", scrub: true } });
  });

  ScrollTrigger.refresh();
}

// صور المشاريع: ظهور متتابع + بارالاكس داخل الإطار (يُعاد بعد الفلترة)
function bindProjects() {
  if (!motionOn) return;
  projectTriggers.forEach((st) => st.kill());
  projectTriggers = [];
  const cards = gsap.utils.toArray(".project");
  gsap.set(cards, { opacity: 0, y: 90, scale: 0.94 });
  projectTriggers.push(...ScrollTrigger.batch(cards, {
    start: "top 92%",
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, scale: 1, duration: 1.1, stagger: 0.12, ease: "power3.out", clearProps: "transform" }),
  }));
  cards.forEach((card) => {
    const media = card.querySelector(".thumb > *");
    const tw = gsap.fromTo(media, { yPercent: -9 }, {
      yPercent: 9, ease: "none",
      scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
    });
    projectTriggers.push(tw.scrollTrigger);
  });
  ScrollTrigger.refresh();
}

// شريط التقدم أعلى الصفحة
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#scrollProgress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}
addEventListener("scroll", updateProgress, { passive: true });


function renderProjects() {
  $("#projects").innerHTML = SITE.projects
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => currentFilter === "all" || p.category === currentFilter)
    .map(({ p, i }, n) =>
      `<article class="project" data-i="${i}" style="animation-delay:${n * 60}ms" tabindex="0">
        <div class="thumb">${thumb(p, i)}</div>
        <div class="project-body">
          <span class="project-cat">${esc(t(SITE.categories[p.category]) || p.category)}</span>
          <h3>${esc(t(p.title))}</h3>
          <p>${esc(t(p.description))}</p>
          <div class="tags">${p.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>
        </div>
      </article>`
    ).join("");
}

/* ---------- modal ---------- */
function openModal(i) {
  const p = SITE.projects[i];
  const btn = (url, label, cls, icon) =>
    url ? `<a class="btn ${cls}" href="${esc(url)}" target="_blank" rel="noopener">${icon}${esc(label)}</a>` : "";
  $("#modalBody").innerHTML = `
    <div class="thumb">${thumb(p, i)}</div>
    <div class="modal-content">
      <span class="project-cat">${esc(t(SITE.categories[p.category]) || p.category)}</span>
      <h3>${esc(t(p.title))}</h3>
      <p>${esc(t(p.description))}</p>
      <div class="tags">${p.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>
      <div class="modal-actions">
        ${btn(p.liveUrl, t(UI.work.live), "btn-primary", svg("external"))}
        ${btn(p.codeUrl, t(UI.work.code), "btn-ghost", svg("github"))}
      </div>
    </div>`;
  $("#modal").classList.add("open");
  $("#modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lenis?.stop();
}
function closeModal() {
  $("#modal").classList.remove("open");
  $("#modal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lenis?.start();
}

/* ---------- scroll reveal + skill bars ---------- */
let io;
function observeReveal() {
  io?.disconnect();
  io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      e.target.querySelectorAll?.(".bar i").forEach((b) => (b.style.width = b.dataset.w + "%"));
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.classList.contains("visible")) {
      el.querySelectorAll(".bar i").forEach((b) => (b.style.width = b.dataset.w + "%"));
    } else io.observe(el);
  });
}

/* ---------- events ---------- */
function setTheme(th) {
  document.documentElement.dataset.theme = th;
  localSet("theme", th);
}
setTheme(localGet("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

$("#themeBtn").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
$("#langBtn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; localSet("lang", lang); render(); };
$("#menuBtn").onclick = () => $("#navLinks").classList.toggle("open");
$("#navLinks").onclick = (e) => { if (e.target.tagName === "A") $("#navLinks").classList.remove("open"); };

$("#filters").onclick = (e) => {
  const b = e.target.closest(".filter");
  if (!b) return;
  currentFilter = b.dataset.filter;
  document.querySelectorAll(".filter").forEach((x) => x.classList.toggle("active", x === b));
  renderProjects();
  bindProjects();
};
$("#projects").onclick = (e) => { const c = e.target.closest(".project"); if (c) openModal(+c.dataset.i); };
$("#projects").onkeydown = (e) => { const c = e.target.closest(".project"); if (c && e.key === "Enter") openModal(+c.dataset.i); };
$("#modalClose").onclick = closeModal;
$("#modal").onclick = (e) => { if (e.target.id === "modal") closeModal(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// نموذج التواصل: يفتح برنامج البريد برسالة جاهزة
$("#contactForm").onsubmit = (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get("message")}\n\n— ${f.get("name")}`;
  location.href = `mailto:${SITE.contact.email}?subject=${encodeURIComponent(f.get("subject"))}&body=${encodeURIComponent(body)}`;
};

// header shadow + active nav link
const sections = [...document.querySelectorAll("main section[id]")];
addEventListener("scroll", () => {
  $("#header").classList.toggle("scrolled", scrollY > 20);
  const y = scrollY + 120;
  const cur = sections.filter((s) => s.offsetTop <= y).pop();
  document.querySelectorAll(".nav-links a").forEach((a) => a.classList.toggle("active", cur && a.getAttribute("href") === "#" + cur.id));
}, { passive: true });

setupMotion();
render();
initScenes();
updateProgress();
