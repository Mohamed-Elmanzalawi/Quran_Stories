// UI strings in Arabic and English (English is the default). The Quran text itself is always Arabic.
const STRINGS = {
  ar: {
    site_title: "قصص القرآن",
    site_tagline: "قصص وعِبَر من القرآن الكريم بالعربية والإنجليزية، مع التفسير والتلاوة ومشهد متحرك لكل آية",
    start_reading: "ابدأ القصة",
    ayat: "آية",
    chapters: "فصل",
    meccan: "مكية",
    medinan: "مدنية",
    home: "الرئيسية",
    play_ayah: "استمع للآية",
    pause: "إيقاف",
    play_chapter: "استمع للفصل كاملًا",
    play_surah: "استمع للسورة كاملة",
    repeat: "تكرار الآية",
    next: "التالية",
    prev: "السابقة",
    tafsir: "التفسير الميسر",
    simple: "المعنى باختصار",
    translation: "الترجمة الإنجليزية",
    replay_anim: "إعادة المشهد",
    copy_link: "نسخ رابط الآية",
    copied: "تم النسخ ✓",
    scene_means: "إلامَ يرمز المشهد؟",
    reciter: "القارئ: عبد الباسط عبد الصمد",
    review_note: "المعنى المختصر مكتوب اعتمادًا على التفسير الميسر، وما زال قيد المراجعة.",
    credits: "المصادر: نص القرآن والترجمة والتفسير الميسر من Quran.com API · التلاوة من EveryAyah.com · الأنيميشن بـ GSAP",
    loading: "جارٍ التحميل…",
    load_error: "تعذّر تحميل البيانات. إذا فتحت الملف من الجهاز مباشرة، شغّل خادمًا محليًا (python3 -m http.server).",
    coming_soon: "قريبًا إن شاء الله",
    designed_by: "تصميم محمد المنزلاوي",
    audio_error: "تعذّر تحميل التلاوة، تحقّق من الاتصال وحاول مرة أخرى",
    explore: "استكشف القصص",
    stories_title: "القصص",
    verse_tr: "",
    lang_switch: "English",
    goto: "انتقل إلى",
    goto_ayah: "انتقل إلى آية:",
    goto_cta: "انتقل إلى فصل أو آية",
    show_ayat: "اعرض الآيات",
    hide_ayat: "إخفاء الآيات",
    new_content: "يوجد محتوى جديد في الموقع",
    refresh: "تحديث",
    goto_title: "انتقل إلى فصل أو آية",
    to_top: "إلى الأعلى",
    close: "إغلاق",
  },
  en: {
    site_title: "Quran Stories",
    site_tagline: "Stories and lessons from the Holy Quran in Arabic and English, with tafsir, recitation and an animated scene for every ayah",
    start_reading: "Start the story",
    ayat: "ayat",
    chapters: "chapters",
    meccan: "Meccan",
    medinan: "Medinan",
    home: "Home",
    play_ayah: "Listen",
    pause: "Pause",
    play_chapter: "Play this chapter",
    play_surah: "Play the whole surah",
    repeat: "Repeat ayah",
    next: "Next",
    prev: "Previous",
    tafsir: "Tafsir al-Muyassar (Arabic)",
    simple: "In simple words",
    translation: "Translation",
    replay_anim: "Replay scene",
    copy_link: "Copy link to ayah",
    copied: "Copied ✓",
    scene_means: "What does this scene show?",
    reciter: "Reciter: Abdul Basit Abdul Samad",
    review_note: "The simplified explanations are based on Tafsir al-Muyassar and are still under review.",
    credits: "Sources: Quran text, Saheeh International translation and Tafsir al-Muyassar via Quran.com API · Recitation from EveryAyah.com · Animation with GSAP",
    loading: "Loading…",
    load_error: "Couldn't load the data. If you opened the file directly, run a local server (python3 -m http.server).",
    coming_soon: "Coming soon, in sha Allah",
    designed_by: "Designed by Mohamed Elmanzalawi",
    audio_error: "Couldn't load the recitation — check your connection and try again",
    explore: "Explore the stories",
    stories_title: "The Stories",
    verse_tr: "“We relate to you the best of stories” — Yusuf 12:3",
    lang_switch: "عربي",
    goto: "Go to",
    goto_ayah: "Go to ayah:",
    goto_cta: "Go to a chapter or ayah",
    show_ayat: "Show the ayat",
    hide_ayat: "Hide the ayat",
    new_content: "There is new content on the site",
    refresh: "Refresh",
    goto_title: "Go to a chapter or ayah",
    to_top: "Back to top",
    close: "Close",
  },
};

// The reader's language choice is remembered on their device (localStorage, one tiny key).
// Storage can be unavailable (private browsing, blocked cookies), so every access is guarded.
const LANG_KEY = "qs-lang";
const store = {
  get() { try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; } },
  set(v) { try { localStorage.setItem(LANG_KEY, v); } catch (e) { /* not saved, still works for this visit */ } },
};

const I18N = {
  // Order: a ?lang= link (for this visit), the reader's saved choice, then English.
  // A link only becomes the saved choice if the reader never chose a language themselves.
  lang: (() => {
    const q = new URLSearchParams(location.search).get("lang");
    const saved = store.get();
    if (q === "ar" || q === "en") { if (!saved) store.set(q); return q; }
    return saved === "ar" || saved === "en" ? saved : "en";
  })(),
  t(key) {
    return (STRINGS[this.lang] && STRINGS[this.lang][key]) ?? STRINGS.en[key] ?? key;
  },
  // pick a field like obj.title_ar / obj.title_en
  pick(obj, base) {
    if (!obj) return "";
    return this.lang === "ar" ? obj[`${base}_ar`] : obj[`${base}_en`];
  },
  apply() {
    const html = document.documentElement;
    html.lang = this.lang === "ar" ? "ar" : "en";
    html.dir = this.lang === "ar" ? "rtl" : "ltr";
    // The reader chose Arabic on purpose: ask the browser (Chrome, Safari, Edge…) not to offer
    // to translate the page. In English, translation into other languages stays possible;
    // the Quran text itself is always marked translate="no".
    if (this.lang === "ar") html.setAttribute("translate", "no");
    else html.removeAttribute("translate");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = this.t(el.dataset.i18n);
    });
    // icon-only buttons get their name as a label for screen readers and a tooltip
    document.querySelectorAll("[data-i18n-label]").forEach((el) => {
      el.setAttribute("aria-label", this.t(el.dataset.i18nLabel));
      el.title = this.t(el.dataset.i18nLabel);
    });
  },
  set(lang) {
    this.lang = lang;
    store.set(lang);
    this.apply();
    document.dispatchEvent(new CustomEvent("langchange"));
  },
  toggle() {
    this.set(this.lang === "ar" ? "en" : "ar");
  },
};

window.I18N = I18N;
