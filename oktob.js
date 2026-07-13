// ====================================================
// OKTOB — Home Page Engine  (oktob.js v3)
// Features: i18n (AR/EN/FR), 4 Themes, Wired Buttons
// ====================================================
const API = "http://localhost:5000";
// ===================== i18n =====================
const translations = {
    ar: {
        browse: "استعراض",
        rankings: "التصنيفات",
        write: "اكتب",
        contest: "مسابقة 50K$",
        library: "مكتبتي",
        login: "دخول",
        register: "تسجيل",
        logout: "خروج",
        coins: "عملاتي",
        studio: "الاستوديو",
        searchPh: "ابحث عن رواية...",
        weeklyPick: "اختيار الأسبوع",
        readNow: "اقرأ الآن",
        addLibrary: "+ مكتبتي",
        becomeAuthor: "كن كاتباً",
        becomeAuthorDesc: "انشر رواياتك واوصل إلى آلاف القراء حول العالم.",
        startWriting: "ابدأ الكتابة",
        whyOktob: "لماذا أكتب؟",
        feat1: "نشر روايات بلا حدود",
        feat2: "محرر فصول احترافي",
        feat3: "ابنِ جمهورك الخاص",
        feat4: "اكسب من قصصك",
        weeklyLabel: "أسبوعياً",
        weeklyFeatured: "الروايات المميزة",
        viewAll: "عرض الكل",
        exploreGenres: "استكشف الأنواع",
        gFantasy: "فانتازيا",
        gRomance: "رومانسية",
        gMystery: "غموض",
        gAction: "أكشن",
        gScifi: "خيال علمي",
        gHorror: "رعب",
        footerTagline: "اقرأ قصصاً رائعة.\nانشر خيالك.",
        explore: "استكشف",
        genres: "الأنواع",
        authors: "الكتاب",
        dashboard: "لوحة التحكم",
        support: "الدعم",
        helpCenter: "مركز المساعدة",
        contact: "تواصل معنا",
        allRights: "جميع الحقوق محفوظة.",
        themeDark: "ليل داكن",
        themeGold: "ذهب الصحراء",
        themeEmerald: "حبر زمردي",
        themeRose: "وردة الفجر",
        loginRequired: "يرجى تسجيل الدخول أولاً.",
        addedToLib: "تمت الإضافة إلى مكتبتك! 📚",
        rankingsSoon: "التصنيفات قريباً! 🏆",
        contestSoon: "تفاصيل المسابقة قريباً! 🏅",
        noNovels: "لا توجد روايات بعد. كن أول من ينشر!",
        loadError: "تعذر تحميل الروايات.",
    },
    en: {
        browse: "Browse",
        rankings: "Rankings",
        write: "Write",
        contest: "Contest $50K",
        library: "Library",
        login: "Login",
        register: "Register",
        logout: "Logout",
        coins: "Coins",
        studio: "Studio",
        searchPh: "Search novels...",
        weeklyPick: "Weekly Pick",
        readNow: "Read Now",
        addLibrary: "+ Library",
        becomeAuthor: "Become an Author",
        becomeAuthorDesc: "Publish your novels and reach thousands of readers worldwide.",
        startWriting: "Start Writing",
        whyOktob: "Why Oktob?",
        feat1: "Publish Unlimited Novels",
        feat2: "Powerful Chapter Editor",
        feat3: "Build Your Audience",
        feat4: "Earn From Your Stories",
        weeklyLabel: "Weekly",
        weeklyFeatured: "Featured Novels",
        viewAll: "View All",
        exploreGenres: "Explore Genres",
        gFantasy: "Fantasy",
        gRomance: "Romance",
        gMystery: "Mystery",
        gAction: "Action",
        gScifi: "Sci-Fi",
        gHorror: "Horror",
        footerTagline: "Read amazing stories.\nPublish your imagination.",
        explore: "Explore",
        genres: "Genres",
        authors: "Authors",
        dashboard: "Dashboard",
        support: "Support",
        helpCenter: "Help Center",
        contact: "Contact Us",
        allRights: "All Rights Reserved.",
        themeDark: "Dark Night",
        themeGold: "Desert Gold",
        themeEmerald: "Emerald Ink",
        themeRose: "Rose Petal",
        loginRequired: "Please login first.",
        addedToLib: "Added to your library! 📚",
        rankingsSoon: "Rankings coming soon! 🏆",
        contestSoon: "Contest details coming soon! 🏅",
        noNovels: "No novels yet. Be the first to publish!",
        loadError: "Could not load novels from the server.",
    },
    fr: {
        browse: "Parcourir",
        rankings: "Classements",
        write: "Écrire",
        contest: "Concours 50K$",
        library: "Bibliothèque",
        login: "Connexion",
        register: "S'inscrire",
        logout: "Déconnexion",
        coins: "Pièces",
        studio: "Studio",
        searchPh: "Rechercher un roman...",
        weeklyPick: "Sélection de la semaine",
        readNow: "Lire maintenant",
        addLibrary: "+ Bibliothèque",
        becomeAuthor: "Devenir Auteur",
        becomeAuthorDesc: "Publiez vos romans et touchez des milliers de lecteurs dans le monde.",
        startWriting: "Commencer à écrire",
        whyOktob: "Pourquoi Oktob ?",
        feat1: "Publiez des romans sans limite",
        feat2: "Éditeur de chapitres puissant",
        feat3: "Créez votre audience",
        feat4: "Gagnez grâce à vos histoires",
        weeklyLabel: "Hebdomadaire",
        weeklyFeatured: "Romans en vedette",
        viewAll: "Voir tout",
        exploreGenres: "Explorer les genres",
        gFantasy: "Fantaisie",
        gRomance: "Romance",
        gMystery: "Mystère",
        gAction: "Action",
        gScifi: "Sci-Fi",
        gHorror: "Horreur",
        footerTagline: "Lisez des histoires incroyables.\nPubliez votre imagination.",
        explore: "Explorer",
        genres: "Genres",
        authors: "Auteurs",
        dashboard: "Tableau de bord",
        support: "Support",
        helpCenter: "Centre d'aide",
        contact: "Nous contacter",
        allRights: "Tous droits réservés.",
        themeDark: "Nuit sombre",
        themeGold: "Or du désert",
        themeEmerald: "Encre émeraude",
        themeRose: "Pétale de rose",
        loginRequired: "Veuillez vous connecter d'abord.",
        addedToLib: "Ajouté à votre bibliothèque ! 📚",
        rankingsSoon: "Classements bientôt disponibles ! 🏆",
        contestSoon: "Détails du concours bientôt ! 🏅",
        noNovels: "Aucun roman pour l'instant. Soyez le premier !",
        loadError: "Impossible de charger les romans.",
    }
};
let currentLang = localStorage.getItem("oktob_lang") || "ar";
let currentTheme = localStorage.getItem("oktob_theme") || "dark";
// Slider data
const sliderBooks = [
    {
        title: "Lord of Mysteries",
        titleAr: "سيد الأسرار",
        image: "lotm.jpg",
        descAr: "مع ظهور البخار والآلات، من يمكنه أن يصبح من أبعاد؟ في باطن التاريخ تكمن أسرار لا يُستهان بها.",
        descEn: "With the rising tide of steam power and machinery, who can become a Beyonder? Hidden beneath history lies an unspeakable mystery.",
        descFr: "Avec la montée de la vapeur et des machines, qui peut devenir un Au-Delà ? Sous l'histoire se cachent des mystères indicibles.",
        novelId: null
    },
    {
        title: "Infinite Cashback System",
        titleAr: "نظام الاسترداد اللانهائي",
        image: "a.jpg",
        descAr: "شاب يحصل على نظام استرداد غامض قادر على تغيير مصيره بالكامل.",
        descEn: "A young man obtains a mysterious cashback system capable of changing his entire destiny.",
        descFr: "Un jeune homme obtient un mystérieux système de remboursement capable de changer son destin.",
        novelId: null
    },
    {
        title: "The Scumbag's Guide To Heroism",
        titleAr: "دليل الأوغاد للبطولة",
        image: "b.jpg",
        descAr: "لم يرد أن يصبح بطلاً، لكن القدر يجره إلى معارك مستحيلة.",
        descEn: "He never wanted to become a hero, yet fate keeps dragging him into impossible battles.",
        descFr: "Il n'a jamais voulu devenir un héros, mais le destin continue de le traîner dans des batailles impossibles.",
        novelId: null
    }
];
let currentSlide = 0;
let sliderInterval;
let publicNovels = [];
// ===================== UTILS =====================
function t(key) {
    return (translations[currentLang] && translations[currentLang][key])
        || translations.en[key]
        || key;
}
function formatViews(n) {
    n = Number(n) || 0;
    if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
    if (n >= 1000)    return (n / 1000).toFixed(1) + "K";
    return String(n);
}
function coverUrl(cover_image) {
    if (!cover_image || cover_image === "default-cover.jpg") return "logo.png";
    if (cover_image.startsWith("http")) return cover_image;
    if (cover_image.startsWith("/uploads")) return `${API}${cover_image}`;
    return cover_image;
}
// ===================== TOAST =====================
function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icons = { success: "check-circle", error: "circle-xmark", info: "info-circle" };
    toast.innerHTML = `<i class="fa-solid fa-${icons[type] || 'info-circle'}"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = "toastIn 0.35s ease reverse";
        setTimeout(() => toast.remove(), 350);
    }, 3000);
}
// ===================== THEME =====================
function applyTheme(theme) {
    currentTheme = theme;
    localStorage.setItem("oktob_theme", theme);
    document.getElementById("htmlRoot").setAttribute("data-theme", theme);
    document.querySelectorAll(".dropdown-theme-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.theme === theme);
    });
}
// ===================== LANGUAGE =====================
function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem("oktob_lang", lang);
    const isRtl = lang === "ar";
    document.body.dir    = isRtl ? "rtl" : "ltr";
    document.getElementById("htmlRoot").lang = lang;
    // Translate data-i18n
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        const val = t(key);
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
            el.value = val;
        } else {
            el.textContent = val;
        }
    });
    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
    });
    // Logo text
    const logoAr = document.querySelector(".logo-ar");
    const logoEn = document.querySelector(".logo-en");
    if (logoAr && logoEn) {
        if (lang === "ar") {
            logoAr.style.display = "";
            logoEn.style.display = "none";
        } else {
            logoAr.style.display = "none";
            logoEn.style.display = "";
        }
    }
    // Active lang button
    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    // Update slider text for current slide
    updateSliderText(currentSlide);
    // Refresh auth navbar
    initNavbarAuth();
}
// ===================== SLIDER =====================
function updateSliderText(index) {
    const book = sliderBooks[index];
    const titleEl = document.getElementById("slider-title");
    const descEl  = document.getElementById("slider-desc");
    if (!titleEl || !descEl) return;
    titleEl.textContent = currentLang === "ar" ? (book.titleAr || book.title) : book.title;
    descEl.textContent  = currentLang === "ar" ? book.descAr : (currentLang === "fr" ? book.descFr : book.descEn);
}
function updateSlider(index) {
    currentSlide = index;
    const sliderImg = document.getElementById("slider-img");
    if (!sliderImg) return;
    sliderImg.style.opacity = "0";
    setTimeout(() => {
        sliderImg.src = sliderBooks[index].image;
        sliderImg.style.opacity = "1";
        updateSliderText(index);
    }, 220);
    document.querySelectorAll(".dot").forEach(dot => dot.classList.remove("active"));
    const dot = document.querySelector(`.dot[data-index="${index}"]`);
    if (dot) dot.classList.add("active");
}
function startSliderAuto() {
    clearInterval(sliderInterval);
    sliderInterval = setInterval(() => {
        updateSlider((currentSlide + 1) % sliderBooks.length);
    }, 5000);
}
// ===================== NOVELS =====================
async function fetchPublicNovels() {
    const grid = document.getElementById("booksGrid");
    if (!grid) return;
    try {
        const res = await fetch(`${API}/api/novels/all`);
        if (!res.ok) throw new Error("Failed");
        const novels = await res.json();
        publicNovels = novels;
        renderPublicNovels(novels);
    } catch {
        grid.innerHTML = `<p style="color:var(--text-muted); padding:20px; grid-column:1/-1;">${t("loadError")}</p>`;
    }
}
function renderPublicNovels(novels) {
    const grid = document.getElementById("booksGrid");
    if (!grid) return;
    if (!novels || novels.length === 0) {
        grid.innerHTML = `<p style="color:var(--text-muted); padding:20px; grid-column:1/-1;">${t("noNovels")}</p>`;
        return;
    }
    grid.innerHTML = "";
    novels.slice(0, 12).forEach(novel => {
        const card = document.createElement("a");
        card.href = `reader.html?id=${novel.id}`;
        card.className = "book-card";
        card.innerHTML = `
            <div class="book-cover">
                <img src="${coverUrl(novel.cover_image)}" alt="${novel.title}" loading="lazy">
            </div>
            <div class="book-info">
                <h3>${novel.title}</h3>
                <p class="genre">${novel.genre || ""}</p>
                <div class="book-stats">
                    <span>📖 ${novel.status || "Ongoing"}</span>
                    <span>👁 ${formatViews(novel.views)}</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}
// ===================== AUTH NAVBAR =====================
function initNavbarAuth() {
    const token = localStorage.getItem("token");
    const dropdown = document.getElementById("userMenuDropdown");
    if (!dropdown) return;

    let user = {};
    try { user = JSON.parse(localStorage.getItem("user")) || {}; } catch(e) {}
    const usernameDisplay = user.display_name || user.username || "Author";
    const userRole = user.role || "Author";

    let dropdownHtml = "";

    if (token) {
        dropdownHtml = `
            <div class="dropdown-user-header">
                <span class="username">${usernameDisplay}</span>
                <span class="user-role">${userRole}</span>
            </div>
            <a href="#" class="dropdown-link" id="dropdownLibrary">
                <i class="fa-solid fa-bookmark"></i>
                <span data-i18n="library">${t("library")}</span>
            </a>
            <a href="topup.html" class="dropdown-link" style="color:var(--accent);">
                <i class="fa-solid fa-coins"></i>
                <span data-i18n="coins">${t("coins")}</span>
            </a>
            <a href="create.html" class="dropdown-link" style="color:var(--primary);">
                <i class="fa-solid fa-pen-nib"></i>
                <span data-i18n="studio">${t("studio")}</span>
            </a>
        `;
    } else {
        dropdownHtml = `
            <a href="login.html" class="dropdown-link">
                <i class="fa-solid fa-right-to-bracket"></i>
                <span data-i18n="login">${t("login")}</span>
            </a>
            <a href="register.html" class="dropdown-link">
                <i class="fa-solid fa-user-plus"></i>
                <span data-i18n="register">${t("register")}</span>
            </a>
        `;
    }

    // Add Languages and Themes switchers inside the dropdown menu
    dropdownHtml += `
        <div class="dropdown-divider"></div>
        <div class="dropdown-section-title">${currentLang === 'ar' ? 'اللغة' : (currentLang === 'fr' ? 'Langue' : 'Language')}</div>
        <div class="dropdown-lang-row">
            <button class="dropdown-lang-btn ${currentLang === 'ar' ? 'active' : ''}" data-lang="ar">ع</button>
            <button class="dropdown-lang-btn ${currentLang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
            <button class="dropdown-lang-btn ${currentLang === 'fr' ? 'active' : ''}" data-lang="fr">FR</button>
        </div>
        <div class="dropdown-divider"></div>
        <div class="dropdown-section-title">${currentLang === 'ar' ? 'المظهر' : (currentLang === 'fr' ? 'Thème' : 'Theme')}</div>
        <div class="dropdown-theme-grid">
            <button class="dropdown-theme-btn ${currentTheme === 'dark' ? 'active' : ''}" data-theme="dark">
                <span class="theme-dot" style="background:#1e2235"></span>
                <span data-i18n="themeDark">${t("themeDark")}</span>
            </button>
            <button class="dropdown-theme-btn ${currentTheme === 'gold' ? 'active' : ''}" data-theme="gold">
                <span class="theme-dot" style="background:#c9922a"></span>
                <span data-i18n="themeGold">${t("themeGold")}</span>
            </button>
            <button class="dropdown-theme-btn ${currentTheme === 'emerald' ? 'active' : ''}" data-theme="emerald">
                <span class="theme-dot" style="background:#065f46"></span>
                <span data-i18n="themeEmerald">${t("themeEmerald")}</span>
            </button>
            <button class="dropdown-theme-btn ${currentTheme === 'rose' ? 'active' : ''}" data-theme="rose">
                <span class="theme-dot" style="background:#db2777"></span>
                <span data-i18n="themeRose">${t("themeRose")}</span>
            </button>
        </div>
    `;

    if (token) {
        dropdownHtml += `
            <div class="dropdown-divider"></div>
            <a href="#" class="dropdown-link logout-link" id="dropdownLogout">
                <i class="fa-solid fa-right-from-bracket"></i>
                <span data-i18n="logout">${t("logout")}</span>
            </a>
        `;
    }

    dropdown.innerHTML = dropdownHtml;

    // Bind event listeners for elements inside the dropdown
    if (token) {
        const logoutBtn = document.getElementById("dropdownLogout");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", e => {
                e.preventDefault();
                localStorage.clear();
                window.location.reload();
            });
        }
        const libBtn = document.getElementById("dropdownLibrary");
        if (libBtn) {
            libBtn.addEventListener("click", e => {
                e.preventDefault();
                showToast(t("library") + " — Coming Soon", "info");
            });
        }
    }

    // Bind language buttons inside dropdown
    dropdown.querySelectorAll(".dropdown-lang-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            e.stopPropagation();
            applyLang(btn.dataset.lang);
        });
    });

    // Bind theme buttons inside dropdown
    dropdown.querySelectorAll(".dropdown-theme-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            e.stopPropagation();
            applyTheme(btn.dataset.theme);
        });
    });
}
// ===================== BUTTON WIRING =====================
function wireButtons() {
    // Read Now → reader page for current slider novel
    const readNowBtn = document.getElementById("readNowBtn");
    if (readNowBtn) {
        readNowBtn.addEventListener("click", () => {
            const book = sliderBooks[currentSlide];
            if (book.novelId) {
                window.location.href = `reader.html?id=${book.novelId}`;
            } else if (publicNovels.length > 0) {
                window.location.href = `reader.html?id=${publicNovels[0].id}`;
            } else {
                showToast(t("loadError"), "info");
            }
        });
    }
    // Library Add → API or login
    const libraryAddBtn = document.getElementById("libraryAddBtn");
    if (libraryAddBtn) {
        libraryAddBtn.addEventListener("click", async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                showToast(t("loginRequired"), "error");
                setTimeout(() => window.location.href = "login.html", 1200);
                return;
            }
            // Try to add current slider novel or first public novel
            const book = sliderBooks[currentSlide];
            const novelId = book.novelId || (publicNovels[0] && publicNovels[0].id);
            if (!novelId) { showToast(t("loadError"), "error"); return; }
            try {
                await fetch(`${API}/api/library/${novelId}`, {
                    method: "POST",
                    headers: { Authorization: `Bearer ${token}` }
                });
                showToast(t("addedToLib"), "success");
            } catch {
                showToast(t("addedToLib"), "success"); // optimistic
            }
        });
    }
    // Browse → scroll to featured
    const navBrowse = document.getElementById("navBrowse");
    if (navBrowse) {
        navBrowse.addEventListener("click", e => {
            e.preventDefault();
            document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
        });
    }
    // View All → scroll to featured
    const viewAllBtn = document.getElementById("viewAllBtn");
    if (viewAllBtn) {
        viewAllBtn.addEventListener("click", e => {
            e.preventDefault();
            document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
        });
    }
    // Rankings
    const navRankings = document.getElementById("navRankings");
    if (navRankings) {
        navRankings.addEventListener("click", e => {
            e.preventDefault();
            showToast(t("rankingsSoon"), "info");
        });
    }
    // Contest
    const navContest = document.getElementById("navContest");
    if (navContest) {
        navContest.addEventListener("click", e => {
            e.preventDefault();
            showToast(t("contestSoon"), "info");
        });
    }
    // Library (guest navbar)
    const navLibrary = document.getElementById("navLibrary");
    if (navLibrary) {
        navLibrary.addEventListener("click", e => {
            e.preventDefault();
            const token = localStorage.getItem("token");
            if (!token) {
                showToast(t("loginRequired"), "error");
                setTimeout(() => window.location.href = "login.html", 1200);
            } else {
                showToast(t("library") + " — Coming Soon", "info");
            }
        });
    }
    // Search
    const searchBtn   = document.getElementById("searchBtn");
    const searchInput = document.getElementById("searchInput");
    function doSearch() {
        const val = searchInput?.value.trim();
        if (!val) return;
        document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
        const filtered = publicNovels.filter(n =>
            n.title.toLowerCase().includes(val.toLowerCase()) ||
            (n.genre || "").toLowerCase().includes(val.toLowerCase())
        );
        renderPublicNovels(filtered.length ? filtered : publicNovels);
    }
    if (searchBtn)   searchBtn.addEventListener("click", doSearch);
    if (searchInput) searchInput.addEventListener("keypress", e => { if (e.key === "Enter") doSearch(); });
    // Genre cards
    document.querySelectorAll(".genre-card").forEach(card => {
        card.addEventListener("click", e => {
            e.preventDefault();
            const genre = card.dataset.genre;
            document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
            const filtered = publicNovels.filter(n => (n.genre || "").toLowerCase() === genre.toLowerCase());
            renderPublicNovels(filtered.length ? filtered : publicNovels);
        });
    });
    // Dots
    document.querySelectorAll(".dot").forEach(dot => {
        dot.addEventListener("click", () => {
            updateSlider(Number(dot.dataset.index));
            startSliderAuto();
        });
    });
    // User Menu dropdown toggle
    const userMenuBtn = document.getElementById("userMenuBtn");
    const userMenuDropdown = document.getElementById("userMenuDropdown");
    if (userMenuBtn && userMenuDropdown) {
        userMenuBtn.addEventListener("click", e => {
            e.stopPropagation();
            userMenuDropdown.classList.toggle("open");
        });
        document.addEventListener("click", e => {
            if (!userMenuDropdown.contains(e.target) && !userMenuBtn.contains(e.target)) {
                userMenuDropdown.classList.remove("open");
            }
        });
    }
    // Navbar scroll shadow
    const navbar = document.getElementById("navbar");
    if (navbar) {
        window.addEventListener("scroll", () => {
            navbar.classList.toggle("scrolled", window.scrollY > 30);
        });
    }
}
// ===================== INIT =====================
document.addEventListener("DOMContentLoaded", () => {
    // Apply saved theme & lang
    applyTheme(currentTheme);
    applyLang(currentLang);
    // Wire everything
    wireButtons();
    // Slider
    updateSlider(0);
    startSliderAuto();
    // Fetch novels
    fetchPublicNovels();
    // Slider image transition
    const sliderImg = document.getElementById("slider-img");
    if (sliderImg) sliderImg.style.transition = "opacity 0.22s";
});
console.log("Oktob v3 — Arabic Literary Platform Loaded ✓");