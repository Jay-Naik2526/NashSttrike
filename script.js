// --- MATRIX BACKGROUND ---
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "01NASHTTRIKE01CRYPT".split("");
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#0f0";
    ctx.font = fontSize + "px monospace";
    drops.forEach((y, i) => {
        const text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(text, i * fontSize, y * fontSize);
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(draw, 50);

// --- CREDENTIAL VALIDATION LOGIC ---
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userField = document.getElementById('username').value;
        const passField = document.getElementById('password').value;
        const term = document.getElementById('terminal');

        // Required Credentials
        const validUser = "arvik_dhanoriyaa";
        const validPass = "dhanoriyaa@lisa2002";

        if (userField === validUser && passField === validPass) {
            term.style.color = "#0f0";
            term.innerHTML = `[NASH_STTRIKE] Access Granted. Redirecting...`;
            setTimeout(() => { 
                window.location.href = 'feed.html'; 
            }, 1000);
        } else {
            term.style.color = "#f00"; // Red for failure
            term.innerHTML = `[ERROR] Invalid Credentials. Packet Dropped.`;
            // Clears password field on failure
            document.getElementById('password').value = "";
        }
    });
}

// --- LOG STREAM (For feed.html) ---
const logList = document.getElementById('log-list');
const events = ["Brute force detected", "IP 10.0.8.2 bypass", "Decrypting metadata", "Root access granted", "NashSttrike protocol active"];
if (logList) {
    setInterval(() => {
        const li = document.createElement('li');
        li.innerText = `> ${events[Math.floor(Math.random() * events.length)]}`;
        logList.prepend(li);
        if (logList.children.length > 15) logList.lastElementChild.remove();
    }, 2000);
}