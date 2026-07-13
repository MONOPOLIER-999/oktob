// Check unique access
const token = localStorage.getItem('token');
if (!token) {
    window.location.replace('login.html');
}

document.addEventListener("DOMContentLoaded", async () => {
    // User info display
    const userData = localStorage.getItem('user');
    if(userData) {
        const user = JSON.parse(userData);
        document.getElementById('welcome-user').textContent = `Welcome, ${user.username || 'Author'}`;
    }

    const container = document.getElementById('novels-container');

    try {
        const response = await fetch('/api/novels/my-novels', {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if(response.status === 401 || response.status === 403) {
            localStorage.clear();
            window.location.replace('login.html');
            return;
        }

        const novels = await response.json();
        container.innerHTML = '';

        if(novels.length === 0) {
            container.innerHTML = '<p style="color:#666;">You haven\'t published any novels yet. Start writing today!</p>';
            return;
        }

        novels.forEach(novel => {
            container.innerHTML += `
                <div class="novel-list-item">
                    <img src="${novel.cover_image || 'default-cover.jpg'}" alt="Cover">
                    <div class="novel-details">
                        <h4>${novel.title}</h4>
                        <span>${novel.genre}</span>
                    </div>
                    <div class="manage-btns">
                        <a href="#" class="btn-edit">Edit info</a>
                        <a href="#" class="btn-chapters">Chapters</a>
                    </div>
                </div>
            `;
        });
    } catch (err) {
        container.innerHTML = '<p style="color:red;">Failed to load novels.</p>';
    }
});

// Logout handler
document.getElementById('logout-btn').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.clear();
    window.location.replace('oktob.html');
});