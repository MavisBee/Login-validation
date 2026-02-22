const loginBtn = document.getElementById('loginBtn');
const usernameInput = document.getElementById('usernameInput');
const passwordInput = document.getElementById('passwordInput');
const result = document.getElementById('result');

const validUsers = [
    { username: 'admin', password: 'Admin@123' },
    { username: 'john_doe', password: 'Pass@456' },
    { username: 'jane', password: 'Jane@789' }
];

let loginAttempts = 0;
const MAX_ATTEMPTS = 3;

loginBtn.addEventListener('click', function () {
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    // Check if max attempts reached
    if (loginAttempts >= MAX_ATTEMPTS) {
        result.innerHTML = '🔒 Account locked after 3 failed attempts. Try again later.';
        result.style.color = 'red';
        loginBtn.disabled = true;
        return;
    }

    if (!username || !password) {
        result.textContent = '⚠️ Both fields are required.';
        result.style.color = 'orange';
        return;
    }

    const matchedUser = validUsers.find(
        user => user.username === username && user.password === password
    );

    if (matchedUser) {
        result.innerHTML = `✅ Welcome back, <strong>${username}</strong>! Login successful.`;
        result.style.color = 'green';
        loginAttempts = 0;
    } else {
        loginAttempts++;
        const remaining = MAX_ATTEMPTS - loginAttempts;
        result.textContent = `❌ Invalid credentials. ${remaining} attempt(s) remaining.`;
        result.style.color = 'red';
    }
});