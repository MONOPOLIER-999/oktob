// ===================================================
// OKTOB AUTHENTICATION: REGISTER CONTROLLER (FRONTEND)
// ===================================================

document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    const errorBox = document.getElementById('error-box');
    const successBox = document.getElementById('success-box');

    // Reset global messages state
    errorBox.style.display = 'none';
    successBox.style.display = 'none';

    // Basic frontend safety validations
    if (username.length < 3) {
        errorBox.textContent = "Username must be at least 3 characters long.";
        errorBox.style.display = 'block';
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/auth/register", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Registration failed.');
        }

        // Show feedback message before redirecting
        successBox.textContent = "Account created successfully! Redirecting to login...";
        successBox.style.display = 'block';
        
        // Clear input values
        document.getElementById('register-form').reset();

        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);

    } catch (error) {
        errorBox.textContent = error.message;
        errorBox.style.display = 'block';
    }
});