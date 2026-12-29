// [UPDATED] Đăng nhập bằng Firebase
import { auth } from "./firebase-config.js";
import { onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-auth.js";

const emailInput = document.getElementById('login-email');
const passwordInput = document.getElementById('login-password');
const loginBtn = document.getElementById('login-btn');
const passwordToggle = document.querySelector('.pwd-toggle-label');
const passwordIcon = passwordToggle.querySelector('i');

// ============================================================
// GIẢI THÍCH: Toggle hiển thị mật khẩu
// Khi click vào icon mắt, thay đổi type của input password
// ============================================================
passwordToggle.addEventListener('click', function(event) {
    event.preventDefault(); 
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        passwordIcon.className = 'fa-regular fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        passwordIcon.className = 'fa-regular fa-eye';
    }
});

// Đã đăng nhập thì vào thẳng trang chủ
onAuthStateChanged(auth, (user) => { if (user) location.replace('index.html'); });

const messages = {
    'auth/invalid-credential': 'Email hoặc mật khẩu không chính xác!',
    'auth/invalid-email': 'Email không đúng định dạng!',
    'auth/too-many-requests': 'Bạn thử quá nhiều lần, vui lòng đợi một lát.',
    'auth/network-request-failed': 'Lỗi mạng, vui lòng kiểm tra kết nối.',
    'auth/unauthorized-domain': 'Tên miền này chưa được thêm vào Authorized domains.',
    'auth/popup-closed-by-user': 'Bạn đã đóng cửa sổ đăng nhập.'
};
const showError = (e) => alert(messages[e.code] || 'Lỗi: ' + e.message);

async function login() {
    const email = emailInput.value.trim();
    if (!email || !passwordInput.value) return alert('Vui lòng điền đầy đủ Email và Mật khẩu!');
    loginBtn.disabled = true;
    try { await signInWithEmailAndPassword(auth, email, passwordInput.value); }
    catch (e) { showError(e); }
    loginBtn.disabled = false;
}
loginBtn.addEventListener('click', login);
[emailInput, passwordInput].forEach((el) => el.addEventListener('keydown', (e) => { if (e.key === 'Enter') login(); }));
document.getElementById('google-btn').addEventListener('click', () => signInWithPopup(auth, new GoogleAuthProvider()).catch(showError));
document.getElementById('forgot-btn').addEventListener('click', async () => {
    const email = emailInput.value.trim();
    if (!email) return alert('Hãy nhập email trước.');
    try { await sendPasswordResetEmail(auth, email); alert('Nếu email đã đăng ký, bạn sẽ nhận được thư đặt lại mật khẩu.'); }
    catch (e) { showError(e); }
});
