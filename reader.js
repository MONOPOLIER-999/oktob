// =============================================
// OKTOB READER — reader.js
// Features: Reading progress, themes, font settings,
//           chapter list, prev/next navigation
// =============================================
const API = "http://localhost:5000";
const token = localStorage.getItem("token");
function coverUrl(cover_image) {
    if (!cover_image || cover_image === "default-cover.jpg") return "";
    if (cover_image.startsWith("http")) return cover_image;
    if (cover_image.startsWith("/uploads")) return `${API}${cover_image}`;
    return cover_image;
}
// ─── URL Params ───
const params = new URLSearchParams(window.location.search);
const novelId = params.get("id");
// ─── State ───
let chapters = [];
let currentChapterIndex = -1;
let currentNovelAuthorId = null;  // set when novel info loads
let fontSize = parseInt(localStorage.getItem("reader_fontSize") || "18");
let lineHeight = parseFloat(localStorage.getItem("reader_lineHeight") || "1.9");
let currentTheme = localStorage.getItem("reader_theme") || "theme-light";
let currentFont = localStorage.getItem("reader_font") || "Merriweather";
// ─── Decode current user from JWT ───
function getLoggedInUserId() {
    if (!token) return null;
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.id || payload.user_id || payload.sub || null;
    } catch (e) { return null; }
}
const loggedInUserId = getLoggedInUserId();
// ─── DOM References ───
const body = document.body;
const chapterContent = document.getElementById("chapterContent");
const chapterTitle = document.getElementById("chapterTitle");
const chapterDate = document.getElementById("chapterDate");
const chapListContainer = document.getElementById("chapListContainer");
const chaptersPanel = document.getElementById("chaptersPanel");
const settingsPanel = document.getElementById("settingsPanel");
const overlay = document.getElementById("overlay");
const prevBtn = document.getElementById("prevChapBtn");
const nextBtn = document.getElementById("nextChapBtn");
const chapterNav = document.getElementById("chapterNav");
const chapPosition = document.getElementById("chapPosition");
const progressBar = document.getElementById("progressBar");
const navChapterLabel = document.getElementById("navChapterLabel");
const fontSizeLabel = document.getElementById("fontSizeLabel");
const lineHeightSlider = document.getElementById("lineHeightSlider");
// ─── Apply Saved Settings ───
function applySettings() {
    body.className = currentTheme;
    chapterContent.style.fontSize = fontSize + "px";
    chapterContent.style.lineHeight = lineHeight;
    chapterContent.style.fontFamily = currentFont + ", Georgia, serif";
    fontSizeLabel.textContent = fontSize + "px";
    lineHeightSlider.value = lineHeight;
    document.querySelectorAll(".theme-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.theme === currentTheme);
    });
    document.querySelectorAll(".font-family-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.font === currentFont);
    });
}
applySettings();
// ─── Theme Buttons ───
document.querySelectorAll(".theme-btn").forEach(btn => {
    btn.onclick = () => {
        currentTheme = btn.dataset.theme;
        localStorage.setItem("reader_theme", currentTheme);
        applySettings();
    };
});
// ─── Font Family Buttons ───
document.querySelectorAll(".font-family-btn").forEach(btn => {
    btn.onclick = () => {
        currentFont = btn.dataset.font;
        localStorage.setItem("reader_font", currentFont);
        applySettings();
    };
});
// ─── Font Size ───
document.getElementById("fontPlus").onclick = () => {
    if (fontSize >= 28) return;
    fontSize += 1;
    localStorage.setItem("reader_fontSize", fontSize);
    applySettings();
};
document.getElementById("fontMinus").onclick = () => {
    if (fontSize <= 12) return;
    fontSize -= 1;
    localStorage.setItem("reader_fontSize", fontSize);
    applySettings();
};
// ─── Line Height ───
lineHeightSlider.oninput = () => {
    lineHeight = parseFloat(lineHeightSlider.value);
    localStorage.setItem("reader_lineHeight", lineHeight);
    chapterContent.style.lineHeight = lineHeight;
};
// ─── Settings Toggle ───
document.getElementById("settingsToggle").onclick = (e) => {
    e.stopPropagation();
    settingsPanel.classList.toggle("open");
};
document.addEventListener("click", (e) => {
    if (!settingsPanel.contains(e.target) && e.target.id !== "settingsToggle") {
        settingsPanel.classList.remove("open");
    }
});
// ─── Chapters Panel Toggle ───
function openChaptersPanel() {
    chaptersPanel.classList.add("open");
    overlay.classList.add("open");
}
function closeChaptersPanel() {
    chaptersPanel.classList.remove("open");
    overlay.classList.remove("open");
}
document.getElementById("chaptersToggle").onclick = openChaptersPanel;
document.getElementById("closeChapts").onclick = closeChaptersPanel;
overlay.onclick = closeChaptersPanel;
document.getElementById("openChaptersBtn")?.addEventListener("click", openChaptersPanel);
// ─── Reading Progress Bar ───
window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = window.scrollY;
    const pct = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
    progressBar.style.width = pct + "%";
});
// ─── Auto-hide Navbar ───
let lastScrollY = 0;
window.addEventListener("scroll", () => {
    const nav = document.getElementById("readerNav");
    if (window.scrollY < 60) {
        nav.classList.remove("hidden");
    } else if (window.scrollY > lastScrollY + 10) {
        nav.classList.add("hidden");
    } else if (window.scrollY < lastScrollY - 10) {
        nav.classList.remove("hidden");
    }
    lastScrollY = window.scrollY;
}, { passive: true });
// ─── Load Novel Info ───
async function loadNovelInfo() {
    // Try from localStorage first (from create.html)
    const savedNovel = localStorage.getItem("selectedNovel");
    if (savedNovel) {
        try {
            const novel = JSON.parse(savedNovel);
            displayNovelInfo(novel);
        } catch (e) { /* ignore */ }
    }
    // Also fetch from server if novelId is available
    if (novelId) {
        try {
            const res = await fetch(`${API}/api/novels/${novelId}`);
            if (res.ok) {
                const novel = await res.json();
                displayNovelInfo(novel);
            }
        } catch (e) {
            console.error("Could not fetch novel info:", e);
        }
    }
}
function displayNovelInfo(novel) {
    document.getElementById("novelTitleMain").textContent = novel.title || "Untitled";
    document.getElementById("navNovelTitle").textContent = novel.title || "Untitled";
    document.getElementById("novelAuthor").innerHTML = `<i class="fa-solid fa-user-pen"></i> ${novel.author_name || "Unknown Author"}`;
    // Store author id for chapter action checks
    if (novel.author_id) currentNovelAuthorId = novel.author_id;
    // Gift button — reader y9der y3ti coins l writer li bgha
    const giftBtn = document.getElementById("giftAuthorBtn");
    if (novel.author_id && token) {
        giftBtn.style.display = "inline-flex";
        giftBtn.onclick = () => sendGiftToAuthor(novel.author_id, novel.id || novelId);
    } else {
        giftBtn.style.display = "none";
    }
    const coverImg = document.getElementById("novelCoverImg");
    if (novel.cover_image && novel.cover_image !== "default-cover.jpg") {
        coverImg.src = coverUrl(novel.cover_image);
    } else {
        document.getElementById("novelCoverThumb").style.display = "none";
    }
    document.getElementById("novelSynopsisReader").textContent = novel.description || "";
    document.title = `${novel.title} — Oktob Reader`;
    // Badges
    const badgesContainer = document.getElementById("metaBadges");
    badgesContainer.innerHTML = "";
    if (novel.genre) badgesContainer.innerHTML += `<span class="reader-badge">${novel.genre}</span>`;
    if (novel.status) badgesContainer.innerHTML += `<span class="reader-badge">${novel.status}</span>`;
    if (novel.language) badgesContainer.innerHTML += `<span class="reader-badge">${novel.language}</span>`;
}
// ─── Gift Coins l Author ───
async function sendGiftToAuthor(writerId, currentNovelId) {
    if (!token) {
        alert("Khass tkoun connecté (login) bach t9der t3ti coins.");
        return;
    }
    const amountStr = prompt("Ch7al mn coins bghiti t3ti l had l-writer? (masalan: 50)");
    if (!amountStr) return;
    const amount = Number(amountStr);
    if (!amount || amount <= 0) {
        alert("3afak dkhel number s7i7.");
        return;
    }
    try {
        const res = await fetch(`${API}/api/wallet/gift`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ writer_id: writerId, amount, novel_id: currentNovelId })
        });
        const data = await res.json();
        if (!res.ok) {
            alert(data.message || "Ma9dertch nsift gift.");
            return;
        }
        alert(data.message || "Gift t-sifta b sa7! 🎁");
    } catch (err) {
        console.error(err);
        alert("Ma9dertch nconnecti m3a server.");
    }
}
// ─── Load Chapters List ───
async function loadChapters() {
    const id = novelId || localStorage.getItem("selectedNovelId");
    if (!id) {
        chapListContainer.innerHTML = `<p class="panel-loading">No novel selected.</p>`;
        return;
    }
    try {
        const res = await fetch(`${API}/api/chapters/${id}`);
        if (!res.ok) throw new Error("Failed");
        chapters = await res.json();
        renderChapterList();
        chapterNav.style.display = chapters.length > 0 ? "flex" : "none";
    } catch (err) {
        chapListContainer.innerHTML = `<p class="panel-loading" style="color:#ef4444">Failed to load chapters.</p>`;
    }
}
function renderChapterList() {
    if (chapters.length === 0) {
        chapListContainer.innerHTML = `<p class="panel-loading">No chapters published yet.</p>`;
        return;
    }
    const isAuthor = loggedInUserId && currentNovelAuthorId &&
        String(loggedInUserId) === String(currentNovelAuthorId);
    chapListContainer.innerHTML = "";
    chapters.forEach((chap, index) => {
        const item = document.createElement("div");
        item.className = `chap-item${index === currentChapterIndex ? " active" : ""}`;
        item.dataset.index = index;
        const authorBtns = isAuthor ? `
            <div class="chap-author-actions">
                <button class="chap-action-btn edit-btn" title="Edit chapter" data-chap-id="${chap.id}" data-chap-index="${index}">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button class="chap-action-btn delete-btn" title="Delete chapter" data-chap-id="${chap.id}" data-chap-index="${index}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>` : "";
        item.innerHTML = `
            <span class="chap-item-num">Ch.${chap.chapter_number}</span>
            <span class="chap-item-title">${chap.title}</span>
            <span class="chap-item-date">${new Date(chap.created_at).toLocaleDateString()}</span>
            ${authorBtns}
        `;
        // Click on item (not on action buttons) -> load chapter
        item.addEventListener("click", (e) => {
            if (e.target.closest(".chap-author-actions")) return;
            loadChapterContent(index);
            closeChaptersPanel();
        });
        if (isAuthor) {
            item.querySelector(".edit-btn")?.addEventListener("click", (e) => {
                e.stopPropagation();
                openEditChapterModal(chap);
            });
            item.querySelector(".delete-btn")?.addEventListener("click", (e) => {
                e.stopPropagation();
                openDeleteChapterModal(chap, index);
            });
        }
        chapListContainer.appendChild(item);
    });
}
// ─── Load Chapter Content ───
async function loadChapterContent(index) {
    if (index < 0 || index >= chapters.length) return;
    currentChapterIndex = index;
    const chap = chapters[index];
    // Update nav
    navChapterLabel.textContent = `Chapter ${chap.chapter_number}: ${chap.title}`;
    chapterTitle.textContent = `Chapter ${chap.chapter_number}: ${chap.title}`;
    chapterDate.textContent = new Date(chap.created_at).toLocaleDateString("en-US", {
        year: "numeric", month: "long", day: "numeric"
    });
    // Prev/Next
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === chapters.length - 1;
    chapPosition.textContent = `${index + 1} / ${chapters.length}`;
    chapterNav.style.display = "flex";
    // Loading state
    chapterContent.innerHTML = `
        <div class="reading-loading">
            <div class="spinner"></div>
            <p>Loading chapter...</p>
        </div>
    `;
    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Update chapter list active state
    document.querySelectorAll(".chap-item").forEach((el, i) => {
        el.classList.toggle("active", i === index);
    });
    try {
        // Fetch full content
        const res = await fetch(`${API}/api/chapters/read/${chap.id}`);
        if (!res.ok) throw new Error("Failed to load chapter");
        const data = await res.json();
        // Render content (support paragraph breaks)
        const paragraphs = (data.content || "")
            .split(/\n+/)
            .filter(p => p.trim())
            .map(p => `<p>${p}</p>`)
            .join("");
        chapterContent.innerHTML = paragraphs || "<p>This chapter has no content yet.</p>";
        applySettings();
    } catch (err) {
        chapterContent.innerHTML = `<p style="color:#ef4444;text-align:center">Failed to load chapter content.</p>`;
    }
}
// ─── Prev / Next Buttons ───
prevBtn.onclick = () => {
    if (currentChapterIndex > 0) loadChapterContent(currentChapterIndex - 1);
};
nextBtn.onclick = () => {
    if (currentChapterIndex < chapters.length - 1) loadChapterContent(currentChapterIndex + 1);
};
// ─── Keyboard Navigation ───
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        if (!prevBtn.disabled) loadChapterContent(currentChapterIndex - 1);
    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        if (!nextBtn.disabled) loadChapterContent(currentChapterIndex + 1);
    }
});
// ─── Rating Widget ───
const starsContainer = document.getElementById("starsContainer");
const ratingAverageText = document.getElementById("ratingAverageText");
const starEls = starsContainer ? Array.from(starsContainer.querySelectorAll(".star")) : [];
let userRating = 0;

function paintStars(value) {
    starEls.forEach(star => {
        star.classList.toggle("filled", Number(star.dataset.value) <= value);
    });
}

async function loadRating() {
    const id = novelId || localStorage.getItem("selectedNovelId");
    if (!id || !ratingAverageText) return;
    try {
        const res = await fetch(`${API}/api/ratings/${id}`);
        const data = await res.json();
        ratingAverageText.textContent = data.count > 0
            ? `${data.average} ★ (${data.count} rating${data.count > 1 ? "s" : ""})`
            : "No ratings yet";
        // If not logged in, just show the average filled in the stars
        if (!token) {
            paintStars(Math.round(parseFloat(data.average)));
            return;
        }
        // If logged in, show the user's own rating (highlighted) if they rated already
        const mineRes = await fetch(`${API}/api/ratings/${id}/mine`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const mineData = await mineRes.json();
        userRating = mineData.rating || 0;
        paintStars(userRating || Math.round(parseFloat(data.average)));
    } catch (err) {
        console.error("Could not load rating:", err);
    }
}

async function submitRating(value) {
    const id = novelId || localStorage.getItem("selectedNovelId");
    if (!id) return;
    if (!token) {
        alert("Please login to rate this novel.");
        window.location.href = "login.html";
        return;
    }
    try {
        const res = await fetch(`${API}/api/ratings/${id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ rating: value })
        });
        const data = await res.json();
        if (!res.ok) {
            alert(data.message || "Failed to submit rating.");
            return;
        }
        userRating = value;
        paintStars(userRating);
        ratingAverageText.textContent = `${data.average} ★ (${data.count} rating${data.count > 1 ? "s" : ""})`;
    } catch (err) {
        console.error(err);
        alert("Could not submit rating. Please try again.");
    }
}

starEls.forEach(star => {
    star.addEventListener("click", () => submitRating(Number(star.dataset.value)));
    star.addEventListener("mouseenter", () => paintStars(Number(star.dataset.value)));
});
if (starsContainer) {
    starsContainer.addEventListener("mouseleave", () => paintStars(userRating));
}

// ─── Comments Section ───
const commentsList = document.getElementById("commentsList");
const commentsCount = document.getElementById("commentsCount");
const commentForm = document.getElementById("commentForm");
const commentInput = document.getElementById("commentInput");
const commentSubmitBtn = document.getElementById("commentSubmitBtn");

function timeAgo(dateStr) {
    return new Date(dateStr).toLocaleDateString("en-US", {
        year: "numeric", month: "short", day: "numeric"
    });
}

function renderComments(list) {
    if (!commentsList) return;
    commentsCount.textContent = list.length;
    if (list.length === 0) {
        commentsList.innerHTML = `<p class="panel-loading">No comments yet. Be the first to comment!</p>`;
        return;
    }
    commentsList.innerHTML = "";
    list.forEach(c => {
        const name = c.display_name || c.username || "User";
        const item = document.createElement("div");
        item.className = "comment-item";
        item.innerHTML = `
            <div class="comment-avatar">${name.charAt(0).toUpperCase()}</div>
            <div class="comment-body">
                <span class="comment-author">${name}</span>
                <span class="comment-date">${timeAgo(c.created_at)}</span>
                <p class="comment-text"></p>
            </div>
        `;
        // Use textContent to avoid rendering user input as HTML
        item.querySelector(".comment-text").textContent = c.content;
        commentsList.appendChild(item);
    });
}

async function loadComments() {
    const id = novelId || localStorage.getItem("selectedNovelId");
    if (!id || !commentsList) return;
    try {
        const res = await fetch(`${API}/api/comments/${id}`);
        if (!res.ok) throw new Error("Failed to load comments");
        const list = await res.json();
        renderComments(list);
    } catch (err) {
        console.error(err);
        commentsList.innerHTML = `<p class="panel-loading" style="color:#ef4444">Failed to load comments.</p>`;
    }
}

if (!token && commentForm) {
    commentForm.outerHTML = `<p class="comment-login-hint">
        <a href="login.html">Login</a> to leave a comment.
    </p>`;
} else if (commentSubmitBtn) {
    commentSubmitBtn.onclick = async () => {
        const id = novelId || localStorage.getItem("selectedNovelId");
        const content = commentInput.value.trim();
        if (!content) return;
        commentSubmitBtn.disabled = true;
        try {
            const res = await fetch(`${API}/api/comments/${id}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ content })
            });
            const data = await res.json();
            if (!res.ok) {
                alert(data.message || "Failed to post comment.");
                return;
            }
            commentInput.value = "";
            loadComments();
        } catch (err) {
            console.error(err);
            alert("Could not post comment. Please try again.");
        } finally {
            commentSubmitBtn.disabled = false;
        }
    };
}

// ─── Init ───
loadNovelInfo();
loadChapters();
loadRating();
loadComments();

// ─── Author Modal Helpers ───
function showModal(html) {
    const overlay = document.createElement("div");
    overlay.className = "author-modal-overlay";
    overlay.innerHTML = `<div class="author-modal">${html}</div>`;
    document.body.appendChild(overlay);
    return overlay;
}
function removeModal(overlay) {
    overlay?.remove();
}

// ─── Edit Chapter Modal ───
function openEditChapterModal(chap) {
    const overlay = showModal(`
        <h3><i class="fa-solid fa-pen"></i> Edit Chapter Title</h3>
        <input id="editChapTitleInput" type="text" value="" placeholder="New chapter title" />
        <div class="author-modal-actions">
            <button class="modal-cancel-btn" id="editChapCancel">Cancel</button>
            <button class="modal-confirm-btn" id="editChapConfirm">Save</button>
        </div>
    `);
    const input = overlay.querySelector("#editChapTitleInput");
    input.value = chap.title;
    input.focus();
    overlay.querySelector("#editChapCancel").onclick = () => removeModal(overlay);
    overlay.querySelector("#editChapConfirm").onclick = async () => {
        const newTitle = input.value.trim();
        if (!newTitle) return;
        try {
            const res = await fetch(`${API}/api/chapters/${chap.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ title: newTitle })
            });
            if (!res.ok) throw new Error("Failed");
            chap.title = newTitle;
            removeModal(overlay);
            renderChapterList();
            // Update displayed chapter title if currently reading this chapter
            const currentChap = chapters[currentChapterIndex];
            if (currentChap && currentChap.id === chap.id) {
                chapterTitle.textContent = `Chapter ${chap.chapter_number}: ${newTitle}`;
                navChapterLabel.textContent = `Chapter ${chap.chapter_number}: ${newTitle}`;
            }
        } catch (err) {
            alert("Could not update chapter. Please try again.");
        }
    };
    // Close on overlay click
    overlay.addEventListener("click", (e) => { if (e.target === overlay) removeModal(overlay); });
}

// ─── Delete Chapter Modal ───
function openDeleteChapterModal(chap, index) {
    const overlay = showModal(`
        <h3><i class="fa-solid fa-trash"></i> Delete Chapter</h3>
        <p>Are you sure you want to delete <strong>Ch.${chap.chapter_number}: ${chap.title}</strong>? This action cannot be undone.</p>
        <div class="author-modal-actions">
            <button class="modal-cancel-btn" id="delChapCancel">Cancel</button>
            <button class="modal-danger-btn" id="delChapConfirm">Delete</button>
        </div>
    `);
    overlay.querySelector("#delChapCancel").onclick = () => removeModal(overlay);
    overlay.querySelector("#delChapConfirm").onclick = async () => {
        try {
            const res = await fetch(`${API}/api/chapters/${chap.id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });
            if (!res.ok) throw new Error("Failed");
            // Remove from local array
            chapters.splice(index, 1);
            removeModal(overlay);
            // If the deleted chapter was being read, reset
            if (currentChapterIndex === index) {
                currentChapterIndex = -1;
                chapterTitle.textContent = "Select a Chapter";
                chapterContent.innerHTML = `
                    <div class="start-reading">
                        <i class="fa-solid fa-book-open-reader"></i>
                        <p>Chapter deleted. Select another chapter to continue reading.</p>
                    </div>`;
                chapterNav.style.display = "none";
            } else if (currentChapterIndex > index) {
                currentChapterIndex--;
            }
            renderChapterList();
        } catch (err) {
            alert("Could not delete chapter. Please try again.");
        }
    };
    overlay.addEventListener("click", (e) => { if (e.target === overlay) removeModal(overlay); });
}
