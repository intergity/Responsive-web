document.addEventListener('DOMContentLoaded', function() {
    initCopyPassword();
    initMbpsCounter();
    initStatusPulse();
});

function copyPassword(passwordId) {
    const passwordEl = document.getElementById(passwordId);
    const password = passwordEl.textContent;

    navigator.clipboard.writeText(password).then(() => {
        showCopyToast(passwordEl);
    }).catch(() => {
        const input = document.createElement('input');
        input.value = password;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showCopyToast(passwordEl);
    });
}

function showCopyToast(el) {
    const toast = document.createElement('div');
    toast.textContent = '✅ Tersalin!';
    toast.style.cssText = `
        position: fixed; top: 20px; right: 20px; 
        background: #10b981; color: white; padding: 12px 20px;
        border-radius: 25px; font-weight: 600; z-index: 9999;
        transform: translateX(400px); transition: all 0.3s ease;
    `;
    document.body.appendChild(toast);

    setTimeout(() => toast.style.transform = 'translateX(0)', 10);
    setTimeout(() => {
        toast.style.transform = 'translateX(400px)';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

function initCopyPassword() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.onclick = function() {
            const match = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            copyPassword(match);
            return false;
        };
    });
}

function initMbpsCounter() {
    const speedEl = document.querySelector('.speed');
    let speed = 180;

    setInterval(() => {
        speed += (Math.random() - 0.5) * 40;
        speed = Math.max(150, Math.min(250, speed));
        speedEl.textContent = Math.round(speed) + ' Mbps';

        const bars = document.querySelectorAll('.bar');
        const activeBars = Math.floor(speed / 50);
        bars.forEach((bar, i) => {
            bar.classList.toggle('active', i < activeBars);
        });
    }, 1500);
}

function initStatusPulse() {
    document.querySelectorAll('.status-indicator').forEach(ind => {
        setInterval(() => {
            ind.style.animation = 'none';
            setTimeout(() => ind.style.animation = 'pulse 2s infinite', 10);
        }, 5000);
    });
}

function scrollToWiFi() {
    document.querySelector('.wifi-card').scrollIntoView({
        behavior: 'smooth', block: 'start'
    });
}