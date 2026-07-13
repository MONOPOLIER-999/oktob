const API = "http://localhost:5000";
const token = localStorage.getItem("token");

if (!token) {
    window.location.replace("login.html");
}

const currentBalanceEl = document.getElementById("currentBalance");
const packsGrid = document.getElementById("packsGrid");
const customAmountInput = document.getElementById("customAmount");
const confirmBtn = document.getElementById("confirmTopupBtn");
const topupMsg = document.getElementById("topupMsg");

let selectedAmount = null;

async function loadBalance() {
    try {
        const res = await fetch(`${API}/api/wallet/balance`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (res.status === 401 || res.status === 403) {
            localStorage.clear();
            window.location.href = "login.html";
            return;
        }
        const data = await res.json();
        currentBalanceEl.innerHTML = `${data.coins} <i class="fa-solid fa-coins"></i>`;
    } catch (err) {
        console.error(err);
        currentBalanceEl.innerHTML = `— <i class="fa-solid fa-coins"></i>`;
    }
}

// Pack selection
packsGrid.querySelectorAll(".pack").forEach(pack => {
    pack.addEventListener("click", () => {
        packsGrid.querySelectorAll(".pack").forEach(p => p.classList.remove("selected"));
        pack.classList.add("selected");
        selectedAmount = Number(pack.dataset.amount);
        customAmountInput.value = "";
        confirmBtn.disabled = false;
    });
});

// Custom amount overrides pack selection
customAmountInput.addEventListener("input", () => {
    packsGrid.querySelectorAll(".pack").forEach(p => p.classList.remove("selected"));
    const val = Number(customAmountInput.value);
    selectedAmount = val > 0 ? val : null;
    confirmBtn.disabled = !selectedAmount;
});

confirmBtn.addEventListener("click", async () => {
    if (!selectedAmount) return;
    confirmBtn.disabled = true;
    topupMsg.textContent = "";
    topupMsg.className = "topup-msg";

    try {
        const res = await fetch(`${API}/api/wallet/topup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ amount: selectedAmount })
        });
        const data = await res.json();
        if (!res.ok) {
            topupMsg.textContent = data.message || "Chi mochkil sra.";
            topupMsg.classList.add("error");
            return;
        }
        topupMsg.textContent = data.message;
        topupMsg.classList.add("success");
        currentBalanceEl.innerHTML = `${data.coins} <i class="fa-solid fa-coins"></i>`;
    } catch (err) {
        console.error(err);
        topupMsg.textContent = "Ma9dertch nconnecti m3a server.";
        topupMsg.classList.add("error");
    } finally {
        confirmBtn.disabled = false;
    }
});

loadBalance();
