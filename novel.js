// =============================================
// OKTOB — novel.js
// Manages chapter list with edit/delete for authors
// =============================================
const API = "http://localhost:5000";
const token = localStorage.getItem("token");

// ─── Get novel ID from URL params ───
const params = new URLSearchParams(window.location.search);
const novelId = params.get("id");

// ─── Delete confirm overlay state ───
let pendingDeleteId = null;
let pendingDeleteTitle = "";
const deleteOverlay   = document.getElementById("deleteConfirmOverlay");
const deleteMsg       = document.getElementById("deleteConfirmMsg");
const confirmDelBtn   = document.getElementById("confirmDeleteChapBtn");
const cancelDelBtn    = document.getElementById("cancelDeleteChapBtn");

cancelDelBtn.onclick = () => closeDeleteConfirm();
deleteOverlay.addEventListener("click", (e) => { if (e.target === deleteOverlay) closeDeleteConfirm(); });

function openDeleteConfirm(chapId, chapTitle) {
    pendingDeleteId    = chapId;
    pendingDeleteTitle = chapTitle;
    deleteMsg.textContent = `Are you sure you want to delete "${chapTitle}"? This cannot be undone.`;
    deleteOverlay.classList.add("open");
}
function closeDeleteConfirm() {
    pendingDeleteId = null;
    deleteOverlay.classList.remove("open");
}

confirmDelBtn.onclick = async () => {
    if (!pendingDeleteId) return;
    confirmDelBtn.disabled = true;
    confirmDelBtn.textContent = "Deleting...";
    try {
        const res = await fetch(`${API}/api/chapters/${pendingDeleteId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed");
        closeDeleteConfirm();
        loadChapters(); // Refresh list
        showToast("Chapter deleted successfully.", "success");
    } catch (err) {
        showToast(err.message || "Error deleting chapter.", "error");
    } finally {
        confirmDelBtn.disabled = false;
        confirmDelBtn.textContent = "Delete";
    }
};

// ─── Load novel info ───
async function loadNovelInfo() {
    if (!novelId) return;
    try {
        const res = await fetch(`${API}/api/novels/${novelId}`);
        if (!res.ok) return;
        const novel = await res.json();
        document.getElementById("novelTitle").textContent   = novel.title       || "Untitled";
        document.getElementById("novelGenre").textContent   = novel.genre       || "";
        document.getElementById("novelSynopsis").textContent = novel.description || "";
        document.title = `${novel.title} — Oktob Studio`;
    } catch (err) {
        console.error("Could not load novel info:", err);
    }
}

// ─── Load chapters ───
async function loadChapters() {
    const container = document.getElementById("chaptersContainer");
    if (!novelId) {
        container.innerHTML = `<p style="color:#888">No novel selected.</p>`;
        return;
    }
    container.innerHTML = `<p style="color:#888">Loading chapters...</p>`;
    try {
        const res = await fetch(`${API}/api/chapters/${novelId}`);
        if (!res.ok) throw new Error("Failed");
        const chapters = await res.json();
        if (chapters.length === 0) {
            container.innerHTML = `<p style="color:#888">No chapters published yet. Write your first chapter! ✍️</p>`;
            return;
        }
        container.innerHTML = "";
        chapters.forEach(chap => {
            const wrapper = document.createElement("div");
            wrapper.innerHTML = `
                <div class="chapter-list-item" id="chapItem-${chap.id}">
                    <div class="chap-item-info">
                        <strong>Ch.${chap.chapter_number} — ${chap.title}</strong>
                        <span>${new Date(chap.created_at).toLocaleDateString("en-US", { year:"numeric", month:"short", day:"numeric" })}</span>
                    </div>
                    <div class="chap-item-actions">
                        <button class="chap-edit-btn" title="Edit chapter" data-id="${chap.id}" data-num="${chap.chapter_number}" data-title="${encodeURIComponent(chap.title)}">
                            <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="chap-delete-btn" title="Delete chapter" data-id="${chap.id}" data-title="${encodeURIComponent(chap.title)}">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
                <!-- Inline edit form (hidden by default) -->
                <div class="edit-chapter-form" id="editForm-${chap.id}">
                    <input type="text"   id="editTitle-${chap.id}"   placeholder="Chapter title" value="${chap.title.replace(/"/g, '&quot;')}" />
                    <input type="number" id="editNum-${chap.id}"     placeholder="Chapter number" value="${chap.chapter_number}" min="1" />
                    <textarea id="editContent-${chap.id}" placeholder="Loading content..."></textarea>
                    <div class="edit-actions">
                        <button class="btn-cancel-edit" data-id="${chap.id}">Cancel</button>
                        <button class="btn-save-edit"   data-id="${chap.id}">Save Changes</button>
                    </div>
                </div>
            `;
            container.appendChild(wrapper);

            // Edit button
            wrapper.querySelector(".chap-edit-btn").onclick = () => openEditForm(chap.id);
            // Delete button
            wrapper.querySelector(".chap-delete-btn").onclick = () => {
                const title = decodeURIComponent(wrapper.querySelector(".chap-delete-btn").dataset.title);
                openDeleteConfirm(chap.id, title);
            };
            // Cancel edit
            wrapper.querySelector(".btn-cancel-edit").onclick = () => closeEditForm(chap.id);
            // Save edit
            wrapper.querySelector(".btn-save-edit").onclick = () => saveChapterEdit(chap.id);
        });
    } catch (err) {
        container.innerHTML = `<p style="color:#ef4444">Failed to load chapters.</p>`;
    }
}

// ─── Open edit form (fetches full content) ───
async function openEditForm(chapId) {
    // Close any other open form
    document.querySelectorAll(".edit-chapter-form").forEach(f => f.style.display = "none");

    const form = document.getElementById(`editForm-${chapId}`);
    form.style.display = "flex";
    const contentArea = document.getElementById(`editContent-${chapId}`);
    contentArea.value = "Loading...";
    contentArea.disabled = true;
    try {
        const res = await fetch(`${API}/api/chapters/read/${chapId}`);
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        contentArea.value    = data.content || "";
        contentArea.disabled = false;
    } catch (err) {
        contentArea.value    = "";
        contentArea.disabled = false;
    }
}

function closeEditForm(chapId) {
    const form = document.getElementById(`editForm-${chapId}`);
    if (form) form.style.display = "none";
}

// ─── Save chapter edit ───
async function saveChapterEdit(chapId) {
    const title          = document.getElementById(`editTitle-${chapId}`).value.trim();
    const chapter_number = parseInt(document.getElementById(`editNum-${chapId}`).value);
    const content        = document.getElementById(`editContent-${chapId}`).value.trim();
    if (!title || !content || !chapter_number) {
        showToast("Please fill all fields.", "error");
        return;
    }
    const saveBtn = document.querySelector(`#editForm-${chapId} .btn-save-edit`);
    saveBtn.disabled    = true;
    saveBtn.textContent = "Saving...";
    try {
        const res = await fetch(`${API}/api/chapters/${chapId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ title, content, chapter_number })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed");
        closeEditForm(chapId);
        loadChapters();
        showToast("Chapter updated successfully! ✅", "success");
    } catch (err) {
        showToast(err.message || "Error updating chapter.", "error");
    } finally {
        saveBtn.disabled    = false;
        saveBtn.textContent = "Save Changes";
    }
}

// ─── Publish new chapter ───
document.getElementById("publishChapterBtn").onclick = async () => {
    const chapter_number = parseInt(document.getElementById("chapNum").value);
    const title          = document.getElementById("chapTitle").value.trim();
    const content        = document.getElementById("chapContent").value.trim();
    if (!novelId) { showToast("Novel ID is missing. Please go back and reopen.", "error"); return; }
    if (!title || !content || !chapter_number) { showToast("Please fill all fields.", "error"); return; }
    if (!token) { window.location.href = "login.html"; return; }
    const btn = document.getElementById("publishChapterBtn");
    btn.disabled    = true;
    btn.textContent = "Publishing...";
    try {
        const res = await fetch(`${API}/api/chapters/publish`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ novel_id: novelId, title, content, chapter_number })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to publish");
        document.getElementById("chapNum").value     = "";
        document.getElementById("chapTitle").value   = "";
        document.getElementById("chapContent").value = "";
        loadChapters();
        showToast("Chapter published! 🎉", "success");
    } catch (err) {
        showToast(err.message || "Error publishing chapter.", "error");
    } finally {
        btn.disabled    = false;
        btn.innerHTML   = '<i class="fa-solid fa-cloud-arrow-up"></i> Publish Chapter';
    }
};

// ─── Toast ───
function showToast(msg, type = "success") {
    const t = document.createElement("div");
    t.textContent = msg;
    Object.assign(t.style, {
        position: "fixed", bottom: "24px", right: "24px",
        background: type === "success" ? "#10b981" : "#ef4444",
        color: "#fff", padding: "12px 20px", borderRadius: "10px",
        fontWeight: "600", fontSize: "14px", zIndex: "9999",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)", fontFamily: "inherit"
    });
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3500);
}

// ─── AI Writing Assistant ───
const aiOutput        = document.getElementById("aiOutput");
const aiOutputActions = document.getElementById("aiOutputActions");

document.querySelectorAll(".ai-btn").forEach(btn => {
    btn.onclick = async () => {
        const content = document.getElementById("chapContent").value.trim();
        if (!content && btn.dataset.action !== "ideas") {
            showToast("Write some content first.", "error"); return;
        }
        document.querySelectorAll(".ai-btn").forEach(b => b.disabled = true);
        aiOutput.style.display        = "block";
        aiOutputActions.style.display = "none";
        aiOutput.textContent          = "AI is thinking...";
        try {
            const res = await fetch(`${API}/api/ai/assist`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ action: btn.dataset.action, content })
            });
            const data = await res.json();
            aiOutput.textContent          = data.result || "No result.";
            aiOutputActions.style.display = "flex";
        } catch (err) {
            aiOutput.textContent = "Could not reach AI. Please try again.";
        } finally {
            document.querySelectorAll(".ai-btn").forEach(b => b.disabled = false);
        }
    };
});

document.getElementById("aiInsertBtn").onclick = () => {
    const ta = document.getElementById("chapContent");
    ta.value += "\n\n" + aiOutput.textContent;
    aiOutput.style.display        = "none";
    aiOutputActions.style.display = "none";
};
document.getElementById("aiDismissBtn").onclick = () => {
    aiOutput.style.display        = "none";
    aiOutputActions.style.display = "none";
};

// ─── Init ───
loadNovelInfo();
loadChapters();
