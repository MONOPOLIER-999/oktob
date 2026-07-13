const token = localStorage.getItem('token');
const currentNovelId = localStorage.getItem('selectedNovelId');

if (!token || !currentNovelId) {
    window.location.replace('login.html');
}

document.addEventListener("DOMContentLoaded", () => {
    const chaptersContainer = document.getElementById("chaptersContainer");
    const publishBtn = document.getElementById("publishChapterBtn");

    // 1. Fetch index chapters framework
    async function loadChapters() {
        try {
            const response = await fetch(`/api/chapters/${currentNovelId}`, {
                method: 'GET'
            });
            const chapters = await response.json();

            chaptersContainer.innerHTML = "";

            if (chapters.length === 0) {
                chaptersContainer.innerHTML = `<p style="color:#888;">No chapters published yet for this novel.</p>`;
                return;
            }

            chapters.forEach(chap => {
                chaptersContainer.innerHTML += `
                    <div class="chapter-list-item">
                        <span><strong>Ch. ${chap.chapter_number}:</strong> ${chap.title}</span>
                        <span style="color:#999; font-size:12px;">${new Date(chap.created_at).toLocaleDateString()}</span>
                    </div>
                `;
            });
        } catch (err) {
            chaptersContainer.innerHTML = `<p style="color:red;">Failed to index story database.</p>`;
        }
    }

    // 2. Publish handler integration
    publishBtn.onclick = async () => {
        const chapterNumber = document.getElementById("chapNum").value;
        const title = document.getElementById("chapTitle").value.trim();
        const content = document.getElementById("chapContent").value.trim();

        if (!chapterNumber || !title || !content) {
            alert("3afak 3mmer kolchi 9bel ma t-publier!");
            return;
        }

        try {
            const response = await fetch('/api/chapters/publish', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    novel_id: currentNovelId,
                    title: title,
                    content: content,
                    chapter_number: chapterNumber
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to publish.");
                return;
            }

            // Success feedback and UI clean
            document.getElementById("chapNum").value = "";
            document.getElementById("chapTitle").value = "";
            document.getElementById("chapContent").value = "";

            alert("Chapter t-sauvarda o t-publia directly!");
            loadChapters(); // Reload index layout

        } catch (error) {
            console.error(error);
            alert("Connection error with server nodes.");
        }
    };

    // Initial load
    loadChapters();
});