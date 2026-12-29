// register.js
// [UPDATED] Dùng cấu hình chung, lưu họ tên
import { auth, db } from "./firebase-config.js";
import { createUserWithEmailAndPassword, updateProfile } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-firestore.js";

const registerForm = document.getElementById('register-form');

if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const firstName = document.getElementById('reg-fname').value.trim();
        const lastName  = document.getElementById('reg-lname').value.trim();
        const email     = document.getElementById('reg-email').value.trim();
        const password  = document.getElementById('reg-password').value;
        const confirm   = document.getElementById('reg-confirm').value;

        // --- Validation cơ bản ---
        if (!firstName || !lastName || !email || !password || !confirm) {
            alert('Vui lòng điền đầy đủ tất cả các thông tin!');
            return;
        }
        if (password.length < 8) {
            alert('Mật khẩu phải có ít nhất 8 ký tự!');
            return;
        }
        if (password !== confirm) {
            alert('Mật khẩu nhập lại không trùng khớp!');
            return;
        }

        const submitButton = registerForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.disabled = true;
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            try {
                await updateProfile(user, { displayName: `${firstName} ${lastName}` });
                await Promise.race([setDoc(doc(db, 'users', user.uid), { firstName, lastName }), new Promise(r => setTimeout(r, 4000))]);
            } catch (e) { console.warn(e); }
            alert(`Đăng ký thành công tài khoản ${user.email}`);
            window.location.href = 'index.html';
        } catch (error) {
            let msg = 'Lỗi đăng ký: ' + error.message;
            if (error.code === 'auth/email-already-in-use') msg = 'Email này đã được sử dụng để đăng ký tài khoản!';
            else if (error.code === 'auth/invalid-email') msg = 'Email không đúng định dạng!';
            else if (error.code === 'auth/weak-password') msg = 'Mật khẩu quá yếu (tối thiểu 6 ký tự).';
            else if (error.code === 'auth/operation-not-allowed') msg = 'Phương thức Email/Password chưa được bật trong Firebase Console.';
            alert(msg);
        } finally {
            if (submitButton) submitButton.disabled = false;
        }
    });
} else {
    console.warn('ko tim thay form dang ky');
}