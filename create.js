// ===================================================
// OKTOB AUTHOR STUDIO ENGINE (create.js) v3
// Features: i18n (AR/EN/FR), 4 Themes, Edit/Delete
// ===================================================
const API = "http://localhost:5000";
const token = localStorage.getItem("token");
// Security
if (!token) {
    window.location.replace("login.html");
}
// ===================== i18n =====================
const translations = {
    en: {
        dashboard: "Dashboard",
        newNovel: "New Novel",
        myNovels: "My Novels",
        drafts: "Drafts",
        statistics: "Statistics",
        settings: "Settings",
        authorDashboard: "Author Dashboard",
        novels: "Novels",
        chapters: "Chapters",
        views: "Views",
        createNovel: "Create Novel",
        editNovel: "Edit Novel",
        novelTitle: "Novel Title",
        novelTitlePh: "Enter your novel title",
        genre: "Genre",
        language: "Language",
        status: "Status",
        hashtags: "Hashtags",
        hashtagsPh: "#action, #magic",
        synopsis: "Synopsis",
        synopsisPh: "Describe your story...",
        coverImage: "Cover Image URL",
        coverPh: "https://... (optional)",
        cancel: "Cancel",
        delete: "Delete",
        confirmDelete: "Confirm Delete",
        deleteMsg: "Are you sure you want to delete this novel? This action cannot be undone.",
        noNovels: "You haven't created any novel yet.",
        fillFields: "Please fill all required fields.",
        noServer: "Cannot connect to server.",
        novelCreated: "Novel created successfully! 🎉",
        novelUpdated: "Novel updated successfully! ✏️",
        novelDeleted: "Novel deleted successfully! 🗑️",
        serverError: "Failed to connect to Oktob Server.",
        draftsTitle: "Drafts",
        noDrafts: "No drafts yet. Set a novel's status to Draft to see it here.",
        statsTitle: "Statistics",
        settingsTitle: "Settings",
        accountInfo: "Account Information",
        usernameLabel: "Username",
        displayNameLabel: "Display Name",
        roleLabel: "Role",
        interfaceLanguage: "Interface Language",
        logoutBtn: "Log Out",
        statTotalNovels: "Total Novels",
        statTotalChapters: "Total Chapters",
        statTotalViews: "Total Views",
        statAvgViews: "Average Views / Novel",
        perNovelBreakdown: "Per-Novel Breakdown",
        colTitle: "Title",
        colStatus: "Status",
        colChapters: "Chapters",
        colViews: "Views",
        backHome: "Back to Home",
        theme: "Theme",
        withdrawTitle: "Withdraw Coins",
        withdrawCoinsAvail: "Available Coins:",
        withdrawNote: "Note: Request will be pending — our team will contact you to perform the transfer.",
        withdrawAmount: "Coins to withdraw",
        sendRequest: "Send Request",
    },
    fr: {
        dashboard: "Tableau de bord",
        newNovel: "Nouveau Roman",
        myNovels: "Mes Romans",
        drafts: "Brouillons",
        statistics: "Statistiques",
        settings: "Paramètres",
        authorDashboard: "Tableau de Bord Auteur",
        novels: "Romans",
        chapters: "Chapitres",
        views: "Vues",
        createNovel: "Créer un Roman",
        editNovel: "Modifier le Roman",
        novelTitle: "Titre du Roman",
        novelTitlePh: "Entrez le titre du roman",
        genre: "Genre",
        language: "Langue",
        status: "Statut",
        hashtags: "Hashtags",
        hashtagsPh: "#action, #magie",
        synopsis: "Synopsis",
        synopsisPh: "Décrivez votre histoire...",
        coverImage: "URL de la Couverture",
        coverPh: "https://... (optionnel)",
        cancel: "Annuler",
        delete: "Supprimer",
        confirmDelete: "Confirmer la Suppression",
        deleteMsg: "Êtes-vous sûr de vouloir supprimer ce roman ? Cette action est irréversible.",
        noNovels: "Vous n'avez pas encore créé de roman.",
        fillFields: "Veuillez remplir tous les champs requis.",
        noServer: "Impossible de se connecter au serveur.",
        novelCreated: "Roman créé avec succès ! 🎉",
        novelUpdated: "Roman modifié avec succès ! ✏️",
        novelDeleted: "Roman supprimé avec succès ! 🗑️",
        serverError: "Échec de connexion au serveur Oktob.",
        draftsTitle: "Brouillons",
        noDrafts: "Aucun brouillon pour l'instant. Mettez un roman en statut Brouillon pour le voir ici.",
        statsTitle: "Statistiques",
        settingsTitle: "Paramètres",
        accountInfo: "Informations du compte",
        usernameLabel: "Nom d'utilisateur",
        displayNameLabel: "Nom affiché",
        roleLabel: "Rôle",
        interfaceLanguage: "Langue de l'interface",
        logoutBtn: "Déconnexion",
        statTotalNovels: "Total des romans",
        statTotalChapters: "Total des chapitres",
        statTotalViews: "Total des vues",
        statAvgViews: "Vues moyennes / roman",
        perNovelBreakdown: "Détail par roman",
        colTitle: "Titre",
        colStatus: "Statut",
        colChapters: "Chapitres",
        colViews: "Vues",
        backHome: "Retour à l'accueil",
        theme: "Thème",
        withdrawTitle: "Retirer des pièces",
        withdrawCoinsAvail: "Pièces disponibles :",
        withdrawNote: "Note : Demande en attente — notre équipe vous contactera pour effectuer le transfert.",
        withdrawAmount: "Pièces à retirer",
        sendRequest: "Envoyer la demande",
    },
    ar: {
        dashboard: "لوحة التحكم",
        newNovel: "رواية جديدة",
        myNovels: "رواياتي",
        drafts: "المسودات",
        statistics: "الإحصائيات",
        settings: "الإعدادات",
        authorDashboard: "لوحة تحكم الكاتب",
        novels: "روايات",
        chapters: "فصول",
        views: "مشاهدات",
        createNovel: "إنشاء رواية",
        editNovel: "تعديل الرواية",
        novelTitle: "عنوان الرواية",
        novelTitlePh: "أدخل عنوان الرواية",
        genre: "النوع",
        language: "اللغة",
        status: "الحالة",
        hashtags: "وسوم",
        hashtagsPh: "#أكشن، #خيال",
        synopsis: "الملخص",
        synopsisPh: "اكتب ملخص قصتك...",
        coverImage: "رابط صورة الغلاف",
        coverPh: "https://... (اختياري)",
        cancel: "إلغاء",
        delete: "حذف",
        confirmDelete: "تأكيد الحذف",
        deleteMsg: "هل أنت متأكد من حذف هذه الرواية؟ لا يمكن التراجع عن هذا الإجراء.",
        noNovels: "لم تقم بإنشاء أي رواية بعد.",
        fillFields: "يرجى ملء جميع الحقول المطلوبة.",
        noServer: "تعذر الاتصال بالخادم.",
        novelCreated: "تم إنشاء الرواية بنجاح! 🎉",
        novelUpdated: "تم تعديل الرواية بنجاح! ✏️",
        novelDeleted: "تم حذف الرواية بنجاح! 🗑️",
        serverError: "فشل الاتصال بخادم أكتب.",
        draftsTitle: "المسودات",
        noDrafts: "لا توجد مسودات بعد. غيّر حالة رواية إلى مسودة لتظهر هنا.",
        statsTitle: "الإحصائيات",
        settingsTitle: "الإعدادات",
        accountInfo: "معلومات الحساب",
        usernameLabel: "اسم المستخدم",
        displayNameLabel: "الاسم المعروض",
        roleLabel: "الدور",
        interfaceLanguage: "لغة الواجهة",
        logoutBtn: "تسجيل الخروج",
        statTotalNovels: "مجموع الروايات",
        statTotalChapters: "مجموع الفصول",
        statTotalViews: "مجموع المشاهدات",
        statAvgViews: "متوسط المشاهدات / رواية",
        perNovelBreakdown: "تفاصيل كل رواية",
        colTitle: "العنوان",
        colStatus: "الحالة",
        colChapters: "الفصول",
        colViews: "المشاهدات",
        backHome: "الرئيسية",
        theme: "المظهر",
        withdrawTitle: "تحويل الكوينز",
        withdrawCoinsAvail: "الكوينز المتاحة:",
        withdrawNote: "ملاحظة: الطلب سيكون معلقاً — سيتواصل معك الفريق لإتمام التحويل.",
        withdrawAmount: "كمية الكوينز للتحويل",
        sendRequest: "إرسال الطلب",
    }
};
let uiInitialized = false; // guards against calling view-render code before app state exists
let currentLang = localStorage.getItem("oktob_lang") || "ar";
let currentTheme = localStorage.getItem("oktob_theme") || "dark";
// ===================== THEME =====================
function applyTheme(theme) {
    currentTheme = theme;
    localStorage.setItem("oktob_theme", theme);
    document.body.setAttribute("data-theme", theme);
    document.getElementById("htmlRoot").setAttribute("data-theme", theme);
    document.querySelectorAll(".theme-dot-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.theme === theme);
    });
}
function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || key;
}
function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem("oktob_lang", lang);
    // Direction
    const isRtl = lang === "ar";
    document.body.dir = isRtl ? "rtl" : "ltr";
    document.getElementById("htmlRoot").lang = lang;
    // Translate all elements
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        el.placeholder = t(key);
    });
    // Active button
    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    // Refresh the currently active section title/content (Drafts/Stats/Settings
    // aren't driven by data-i18n attributes, so they need an explicit refresh).
    if (uiInitialized) {
        renderCurrentView();
    }
}
document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.onclick = () => applyLang(btn.dataset.lang);
});
// Theme dot buttons
document.querySelectorAll(".theme-dot-btn").forEach(btn => {
    btn.onclick = () => applyTheme(btn.dataset.theme);
});
// Apply saved theme & lang on load
applyTheme(currentTheme);
applyLang(currentLang);
// ===================== State =====================
const popup = document.getElementById("popup");
const deletePopup = document.getElementById("deletePopup");
const container = document.getElementById("novelsContainer");
const counter = document.getElementById("novelsCount");
let currentNovels = [];
let editingNovelId = null;
let deletingNovelId = null;
const coverFileInput = document.getElementById("cover_image_file");
const coverPreview = document.getElementById("coverPreview");
let coverFile = null;
let existingCoverUrl = "";
let currentView = "dashboard";
let novelChapterCounts = {}; // { novelId: chapterCount }
const sectionTitle = document.getElementById("sectionTitle");
const chaptersCountEl = document.getElementById("chaptersCount");
const viewsCountEl = document.getElementById("viewsCount");
const coinsCountEl = document.getElementById("coinsCount");
const withdrawPopup = document.getElementById("withdrawPopup");
let currentCoins = 0;
function coverUrl(cover_image) {
    if (!cover_image || cover_image === "default-cover.jpg") return "";
    if (cover_image.startsWith("http")) return cover_image;
    if (cover_image.startsWith("/uploads")) return `${API}${cover_image}`;
    return cover_image;
}
coverFileInput.addEventListener("change", () => {
    const file = coverFileInput.files[0];
    if (!file) {
        coverFile = null;
        return;
    }
    coverFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
        coverPreview.src = e.target.result;
        coverPreview.style.display = "block";
    };
    reader.readAsDataURL(file);
});
// Uploads the selected cover file (if any) and returns the URL to save.
// If no new file was picked, keeps whatever cover the novel already had.
async function uploadCoverIfNeeded() {
    if (!coverFile) return existingCoverUrl;
    const formData = new FormData();
    formData.append("cover", coverFile);
    const response = await fetch(`${API}/api/upload/cover`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData
    });
    const data = await response.json();
    if (!response.ok || !data.success) {
        throw new Error(data.message || "Cover upload failed");
    }
    return data.url; // e.g. "/uploads/cover_169999.png"
}
// ===================== Popup =====================
function openCreatePopup() {
    editingNovelId = null;
    document.getElementById("popupTitle").textContent = t("createNovel");
    document.getElementById("createNovel").querySelector("span").textContent = t("createNovel");
    clearPopup();
    popup.style.display = "flex";
}
function openEditPopup(novel) {
    editingNovelId = novel.id;
    document.getElementById("popupTitle").textContent = t("editNovel");
    document.getElementById("createNovel").querySelector("span").textContent = t("editNovel");
    document.getElementById("title").value = novel.title || "";
    document.getElementById("synopsis").value = novel.description || "";
    document.getElementById("genre").value = novel.genre || "Fantasy";
    document.getElementById("novelLanguage").value = novel.language || "English";
    document.getElementById("novelStatus").value = novel.status || "Ongoing";
    document.getElementById("hashtags").value = novel.hashtags || "";
    existingCoverUrl = novel.cover_image || "";
    if (existingCoverUrl && existingCoverUrl !== "default-cover.jpg") {
        coverPreview.src = coverUrl(existingCoverUrl);
        coverPreview.style.display = "block";
    } else {
        coverPreview.style.display = "none";
    }
    coverFile = null;
    coverFileInput.value = "";
    popup.style.display = "flex";
}
function clearPopup() {
    document.getElementById("title").value = "";
    document.getElementById("synopsis").value = "";
    document.getElementById("genre").value = "Fantasy";
    document.getElementById("novelLanguage").value = "English";
    document.getElementById("novelStatus").value = "Ongoing";
    document.getElementById("hashtags").value = "";
    coverFileInput.value = "";
    coverPreview.src = "";
    coverPreview.style.display = "none";
    coverFile = null;
    existingCoverUrl = "";
}
document.getElementById("newNovelBtn").onclick = openCreatePopup;
document.getElementById("newNovelTop").onclick = openCreatePopup;
document.getElementById("popupClose").onclick = () => {
    popup.style.display = "none";
};
document.getElementById("cancelBtn").onclick = () => {
    popup.style.display = "none";
};
popup.onclick = (e) => {
    if (e.target === popup) popup.style.display = "none";
};
// Delete popup
document.getElementById("deletePopupClose").onclick = () => {
    deletePopup.style.display = "none";
};
document.getElementById("cancelDeleteBtn").onclick = () => {
    deletePopup.style.display = "none";
};
deletePopup.onclick = (e) => {
    if (e.target === deletePopup) deletePopup.style.display = "none";
};
// Withdraw popup
document.getElementById("withdrawBtn").onclick = () => {
    document.getElementById("withdrawAvailableCoins").textContent = currentCoins;
    document.getElementById("withdrawAmount").value = "";
    withdrawPopup.style.display = "flex";
};
document.getElementById("withdrawPopupClose").onclick = () => {
    withdrawPopup.style.display = "none";
};
document.getElementById("cancelWithdrawBtn").onclick = () => {
    withdrawPopup.style.display = "none";
};
withdrawPopup.onclick = (e) => {
    if (e.target === withdrawPopup) withdrawPopup.style.display = "none";
};
document.getElementById("confirmWithdrawBtn").onclick = async () => {
    const amount = Number(document.getElementById("withdrawAmount").value);
    if (!amount || amount <= 0) {
        alert("3afak dkhel amount s7i7.");
        return;
    }
    try {
        const response = await fetch(`${API}/api/wallet/withdraw`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ amount })
        });
        const data = await response.json();
        if (!response.ok) {
            alert(data.message || "Chi mochkil sra.");
            return;
        }
        alert(data.message);
        withdrawPopup.style.display = "none";
    } catch (err) {
        console.error(err);
        alert("Ma9dertch nconnecti m3a server.");
    }
};
// ===================== Coins Balance =====================
async function loadCoinsBalance() {
    try {
        const response = await fetch(`${API}/api/wallet/balance`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) return;
        const data = await response.json();
        currentCoins = data.coins || 0;
        if (coinsCountEl) coinsCountEl.textContent = formatCompactNumber(currentCoins);
    } catch (err) {
        console.error("Failed to load coins balance:", err);
    }
}
loadCoinsBalance();
// ===================== Toast =====================
function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fa-solid fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'circle-xmark' : 'info-circle'}"></i> ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = "toastIn 0.3s ease reverse";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
// ===================== Load Novels =====================
async function fetchNovelsFromDB() {
    try {
        const response = await fetch(`${API}/api/novels/my`, {
            method: "GET",
            headers: { Authorization: `Bearer ${token}` }
        });
        if (response.status === 401 || response.status === 403) {
            localStorage.clear();
            window.location.href = "login.html";
            return;
        }
        if (!response.ok) throw new Error("Failed to load novels");
        const novels = await response.json();
        currentNovels = novels;
        renderCurrentView();
        updateOverviewStats();
    } catch (err) {
        console.error(err);
        container.innerHTML = `<p class="empty" style="color:#ef4444">${t("serverError")}</p>`;
    }
}
// ===================== Overview Stats (Chapters / Views cards) =====================
async function updateOverviewStats() {
    // Views: already available on each novel row, sum locally (no extra request)
    const totalViews = currentNovels.reduce((sum, n) => sum + (Number(n.views) || 0), 0);
    if (viewsCountEl) viewsCountEl.textContent = formatCompactNumber(totalViews);
    // Chapters: no aggregate endpoint exists, so fetch each novel's chapter list (public endpoint) and sum.
    try {
        const counts = await Promise.all(
            currentNovels.map(n =>
                fetch(`${API}/api/chapters/${n.id}`)
                    .then(r => (r.ok ? r.json() : []))
                    .then(list => { novelChapterCounts[n.id] = list.length; return list.length; })
                    .catch(() => { novelChapterCounts[n.id] = 0; return 0; })
            )
        );
        const totalChapters = counts.reduce((a, b) => a + b, 0);
        if (chaptersCountEl) chaptersCountEl.textContent = formatCompactNumber(totalChapters);
        // If the Statistics view is currently open, refresh it now that counts are in.
        if (currentView === "stats") renderStatsView();
    } catch (err) {
        console.error("Failed to load chapter counts:", err);
    }
}
function formatCompactNumber(n) {
    n = Number(n) || 0;
    if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
    if (n >= 1000) return (n / 1000).toFixed(1) + "K";
    return String(n);
}
// ===================== Render =====================
function renderNovels(novels, emptyMsgKey = "noNovels") {
    counter.textContent = currentNovels.length;
    container.innerHTML = "";
    if (novels.length === 0) {
        container.innerHTML = `<p class="empty">${t(emptyMsgKey)}</p>`;
        return;
    }
    novels.forEach(novel => {
        const statusClass = `badge-status-${novel.status || 'Ongoing'}`;
        const statusLabel = novel.status || "Ongoing";
        const langLabel = novel.language || "";
        const card = document.createElement("div");
        card.className = "novel-card";
        card.innerHTML = `
            <div class="novel-actions">
                <button class="btn-action btn-edit" title="Edit" onclick="handleEdit(event, ${novel.id})">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button class="btn-action btn-delete" title="Delete" onclick="handleDelete(event, ${novel.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
            <h3>${novel.title}</h3>
            <div class="novel-badges">
                <span class="badge ${statusClass}">${statusLabel}</span>
                ${langLabel ? `<span class="badge badge-lang">${langLabel}</span>` : ""}
                <span class="badge" style="background:#f3f4f6;color:#6b7280">${novel.genre}</span>
            </div>
            <p>${novel.description || ""}</p>
        `;
        card.addEventListener("click", () => openNovel(novel.id));
        container.appendChild(card);
    });
}
// ===================== Sidebar Navigation =====================
const navItems = {
    dashboard: document.getElementById("navDashboard"),
    myNovels: document.getElementById("navMyNovels"),
    drafts: document.getElementById("navDrafts"),
    stats: document.getElementById("navStats"),
    settings: document.getElementById("navSettings")
};
function setActiveNav(view) {
    Object.entries(navItems).forEach(([key, el]) => {
        if (el) el.classList.toggle("active", key === view);
    });
}
function switchView(view) {
    currentView = view;
    setActiveNav(view);
    renderCurrentView();
}
navItems.dashboard.onclick = () => switchView("dashboard");
navItems.myNovels.onclick = () => switchView("myNovels");
navItems.drafts.onclick = () => switchView("drafts");
navItems.stats.onclick = () => switchView("stats");
navItems.settings.onclick = () => switchView("settings");
function renderCurrentView() {
    switch (currentView) {
        case "drafts":
            sectionTitle.textContent = t("draftsTitle");
            renderNovels(currentNovels.filter(n => n.status === "Draft"), "noDrafts");
            break;
        case "stats":
            sectionTitle.textContent = t("statsTitle");
            renderStatsView();
            break;
        case "settings":
            sectionTitle.textContent = t("settingsTitle");
            renderSettingsView();
            break;
        case "myNovels":
        case "dashboard":
        default:
            sectionTitle.textContent = t("myNovels");
            renderNovels(currentNovels);
            break;
    }
}
// ===================== Statistics View =====================
function renderStatsView() {
    counter.textContent = currentNovels.length;
    const totalNovels = currentNovels.length;
    const totalViews = currentNovels.reduce((sum, n) => sum + (Number(n.views) || 0), 0);
    const totalChapters = Object.values(novelChapterCounts).reduce((a, b) => a + b, 0);
    const avgViews = totalNovels > 0 ? Math.round(totalViews / totalNovels) : 0;
    if (totalNovels === 0) {
        container.innerHTML = `<p class="empty">${t("noNovels")}</p>`;
        return;
    }
    const rows = currentNovels.map(n => `
        <tr>
            <td>${n.title}</td>
            <td><span class="badge badge-status-${n.status || 'Ongoing'}">${n.status || 'Ongoing'}</span></td>
            <td>${novelChapterCounts[n.id] ?? "…"}</td>
            <td>${formatCompactNumber(n.views)}</td>
        </tr>
    `).join("");
    container.innerHTML = `
        <div class="stats-summary" style="display:flex; gap:16px; flex-wrap:wrap; margin-bottom:24px;">
            <div class="card" style="flex:1; min-width:160px;">
                <div class="card-info"><h2>${totalNovels}</h2><p>${t("statTotalNovels")}</p></div>
            </div>
            <div class="card" style="flex:1; min-width:160px;">
                <div class="card-info"><h2>${totalChapters}</h2><p>${t("statTotalChapters")}</p></div>
            </div>
            <div class="card" style="flex:1; min-width:160px;">
                <div class="card-info"><h2>${formatCompactNumber(totalViews)}</h2><p>${t("statTotalViews")}</p></div>
            </div>
            <div class="card" style="flex:1; min-width:160px;">
                <div class="card-info"><h2>${formatCompactNumber(avgViews)}</h2><p>${t("statAvgViews")}</p></div>
            </div>
        </div>
        <h3 style="margin-bottom:12px;">${t("perNovelBreakdown")}</h3>
        <table class="stats-table" style="width:100%; border-collapse:collapse;">
            <thead>
                <tr style="text-align:${document.body.dir === 'rtl' ? 'right' : 'left'}; border-bottom:1px solid var(--border);">
                    <th style="padding:10px 8px;">${t("colTitle")}</th>
                    <th style="padding:10px 8px;">${t("colStatus")}</th>
                    <th style="padding:10px 8px;">${t("colChapters")}</th>
                    <th style="padding:10px 8px;">${t("colViews")}</th>
                </tr>
            </thead>
            <tbody>${rows}</tbody>
        </table>
    `;
}
// ===================== Settings View =====================
function renderSettingsView() {
    counter.textContent = currentNovels.length;
    let user = {};
    try { user = JSON.parse(localStorage.getItem("user")) || {}; } catch (e) { /* ignore */ }
    container.innerHTML = `
        <div class="popup-box" style="box-shadow:none; max-width:480px; padding:0;">
            <h3 style="margin-bottom:16px;">${t("accountInfo")}</h3>
            <div class="form-group full">
                <label>${t("usernameLabel")}</label>
                <input type="text" value="${user.username || ''}" disabled />
            </div>
            <div class="form-group full">
                <label>${t("displayNameLabel")}</label>
                <input type="text" value="${user.display_name || user.username || ''}" disabled />
            </div>
            <div class="form-group full">
                <label>${t("roleLabel")}</label>
                <input type="text" value="${user.role || 'user'}" disabled />
            </div>
            <div class="form-group full">
                <label>${t("interfaceLanguage")}</label>
                <div class="lang-switcher" style="justify-content:flex-start;">
                    <button class="lang-btn ${currentLang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
                    <button class="lang-btn ${currentLang === 'fr' ? 'active' : ''}" data-lang="fr">FR</button>
                    <button class="lang-btn ${currentLang === 'ar' ? 'active' : ''}" data-lang="ar">ع</button>
                </div>
            </div>
            <button id="settingsLogoutBtn" class="btn-danger" style="margin-top:10px;">
                <i class="fa-solid fa-right-from-bracket"></i> <span>${t("logoutBtn")}</span>
            </button>
        </div>
    `;
    // Re-bind the language buttons rendered inside this view
    container.querySelectorAll(".lang-btn").forEach(btn => {
        btn.onclick = () => {
            applyLang(btn.dataset.lang);
            renderSettingsView(); // refresh labels in the new language
        };
    });
    document.getElementById("settingsLogoutBtn").onclick = () => {
        localStorage.clear();
        window.location.href = "oktob.html";
    };
}
// ===================== Edit Novel =====================
function handleEdit(e, id) {
    e.stopPropagation();
    const novel = currentNovels.find(n => n.id === id);
    if (novel) openEditPopup(novel);
}
// ===================== Delete Novel =====================
function handleDelete(e, id) {
    e.stopPropagation();
    deletingNovelId = id;
    deletePopup.style.display = "flex";
}
document.getElementById("confirmDeleteBtn").onclick = async () => {
    if (!deletingNovelId) return;
    try {
        const response = await fetch(`${API}/api/novels/${deletingNovelId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) {
            const data = await response.json();
            showToast(data.message || "Failed to delete", "error");
            return;
        }
        deletePopup.style.display = "none";
        deletingNovelId = null;
        showToast(t("novelDeleted"), "success");
        fetchNovelsFromDB();
    } catch (err) {
        console.error(err);
        showToast(t("noServer"), "error");
    }
};
// ===================== Create / Update Novel =====================
document.getElementById("createNovel").onclick = async () => {
    const title = document.getElementById("title").value.trim();
    const synopsis = document.getElementById("synopsis").value.trim();
    const genre = document.getElementById("genre").value;
    const language = document.getElementById("novelLanguage").value;
    const status = document.getElementById("novelStatus").value;
    const hashtags = document.getElementById("hashtags").value.trim();
    if (!title || !synopsis) {
        showToast(t("fillFields"), "error");
        return;
    }
    const createBtn = document.getElementById("createNovel");
    const originalLabel = createBtn.innerHTML;
    try {
        createBtn.disabled = true;
        createBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>...</span>`;
        const cover_image = await uploadCoverIfNeeded();
        const body = { title, description: synopsis, genre, language, status, hashtags, cover_image };
        const isEdit = editingNovelId !== null;
        const url = isEdit ? `${API}/api/novels/${editingNovelId}` : `${API}/api/novels`;
        const method = isEdit ? "PUT" : "POST";
        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(body)
        });
        const data = await response.json();
        if (!response.ok) {
            showToast(data.message || "Error", "error");
            return;
        }
        popup.style.display = "none";
        clearPopup();
        showToast(isEdit ? t("novelUpdated") : t("novelCreated"), "success");
        fetchNovelsFromDB();
    } catch (err) {
        console.error(err);
        showToast(err.message || t("noServer"), "error");
    } finally {
        createBtn.disabled = false;
        createBtn.innerHTML = originalLabel;
    }
};
// ===================== Open Novel =====================
function openNovel(id) {
    const novel = currentNovels.find(n => n.id === id);
    if (novel) {
        localStorage.setItem("selectedNovel", JSON.stringify(novel));
    }
    localStorage.setItem("selectedNovelId", id);
    window.location.href = "novel.html";
}
// ===================== Start =====================
uiInitialized = true;
window.onload = fetchNovelsFromDB;
console.log("Oktob Author Studio v3 Loaded ✓");
