const togglePassword = document.querySelector('.toggle-password');
const passwordInput = document.getElementById('password');
const form = document.getElementById('loginForm');

togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    togglePassword.textContent = type === 'password' ? '👁' : '🙈';
});

// Ripple effect on button (enhanced)
document.querySelector('.btn').addEventListener('click', (e) => {
    const ripple = document.createElement('span');
    const rect = e.target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255,255,255,0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    e.target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
});

// Form submit demo
form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login Successful! 🚀');
});