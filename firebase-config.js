// [ADDED] Cấu hình Firebase dùng chung
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut, updatePassword, reauthenticateWithCredential, EmailAuthProvider } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, getDocs, collection } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyC6jKEd65_7x2STT-V4CY2902d5JrYOBM4",
  authDomain: "thanh-s-project-b9fca.firebaseapp.com",
  projectId: "thanh-s-project-b9fca",
  storageBucket: "thanh-s-project-b9fca.firebasestorage.app",
  messagingSenderId: "672264198779",
  appId: "1:672264198779:web:b0ce7cb2cd73fd1378e0de"
});
export const auth = getAuth(app);
export const db = getFirestore(app);

// [UPDATED] Gộp từ auth.js: bảo vệ trang, đăng xuất, đồng bộ Firestore, hồ sơ.
// Chỉ chạy ở trang có data-scripts (không chạy ở Login/Register).
if (document.body.hasAttribute('data-scripts')) {
    const $ = (id) => document.getElementById(id);
    const wait = (p, ms = 4000) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);
    const pending = {};   // dữ liệu đang chờ đẩy lên cloud
    let timer = null, uid = null;

    async function flush() {
        clearTimeout(timer); timer = null;
        if (!uid) return;
        const entries = Object.entries(pending);
        if (entries.length === 0) return;
        for (const [key] of entries) delete pending[key];
        const results = await Promise.allSettled(
            entries.map(([key, data]) => wait(setDoc(doc(db, 'users', uid, 'data', key), data)))
        );
        results.forEach((res, idx) => {
            if (res.status === 'rejected') {
                const [key, data] = entries[idx];
                if (!pending[key]) pending[key] = data;
                console.warn('Chưa đồng bộ được', key, res.reason);
            }
        });
    }
    window.cloudFlush = flush;
    // Gom thay đổi, tối đa 10 giây ghi một lần để tiết kiệm quota
    window.cloudSave = (key, value, updatedAt) => {
        pending[key] = { value, updatedAt };
        if (!timer) timer = setTimeout(flush, 10000);
    };
    document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });

    // Lấy dữ liệu cloud về localStorage, bản nào mới hơn thì giữ
    async function pull(email) {
        const snap = await wait(getDocs(collection(db, 'users', uid, 'data')));
        snap.forEach((d) => {
            const { value, updatedAt } = d.data();
            const key = `${d.id}_${email}`;
            const localTime = Number(localStorage.getItem('ts_' + key)) || 0;
            if (updatedAt > localTime) {
                if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value);
                localStorage.setItem('ts_' + key, updatedAt);
            } else if (updatedAt < localTime) {
                window.cloudSave(d.id, localStorage.getItem(key), localTime);
            }
        });
    }

    function setupProfile(user, profile) {
        if (!$('p-fname')) return;
        const fields = { 'p-fname': 'firstName', 'p-lname': 'lastName', 'p-phone': 'phone', 'p-dob': 'dob', 'p-target': 'target' };
        for (const [id, k] of Object.entries(fields)) $(id).value = profile[k] || '';
        $('p-email').value = user.email;
        $('p-email').readOnly = true;
        const profileName = [profile.lastName, profile.firstName].filter(Boolean).join(' ').trim();
        document.querySelector('.profile-name').textContent = profileName || user.email;
        document.querySelector('.profile-email').textContent = user.email;
        const headerAvatar = document.querySelector('.user-avatar');
        document.querySelector('.profile-avatar-lg').textContent = headerAvatar ? headerAvatar.textContent : '';
        const [save, changePass] = document.querySelectorAll('.form-actions .btn-primary');
        if (save) {
            save.onclick = async (e) => {
                e.preventDefault();
                const data = {};
                for (const [id, k] of Object.entries(fields)) data[k] = $(id).value.trim();
                try { await wait(setDoc(doc(db, 'users', user.uid), data, { merge: true })); alert('Đã lưu hồ sơ!'); location.reload(); }
                catch (err) { alert('Không lưu được hồ sơ, vui lòng thử lại.'); }
            };
        }
        if (changePass) {
            changePass.onclick = async (e) => {
                e.preventDefault();
                const next = $('p-new-pass').value;
                if (next.length < 8 || next !== $('p-confirm-pass').value) return alert('Mật khẩu mới cần ít nhất 8 ký tự và phải trùng khớp.');
                try {
                    await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, $('p-cur-pass').value));
                    await updatePassword(user, next);
                    $('p-cur-pass').value = '';
                    $('p-new-pass').value = '';
                    $('p-confirm-pass').value = '';
                    alert('Đã đổi mật khẩu!');
                } catch (err) { alert('Không đổi được. Kiểm tra lại mật khẩu hiện tại (tài khoản Google không có mật khẩu).'); }
            };
        }
    }

    let started = false;
    onAuthStateChanged(auth, async (user) => {
        if (!user) {   // Chưa đăng nhập -> về trang Login
            localStorage.removeItem('currentUser');
            location.replace('login.html');
            return;
        }
        if (started) return;
        started = true;
        uid = user.uid;
        try {
            let profile = {};
            try { profile = (await wait(getDoc(doc(db, 'users', uid)))).data() || {}; } catch (e) { console.warn(e); }
            const names = (user.displayName || '').split(' ');
            profile.firstName = profile.firstName || names[0] || user.email.split('@')[0];
            profile.lastName = profile.lastName ?? names.slice(1).join(' ');
            localStorage.setItem('currentUser', JSON.stringify({ uid, email: user.email, firstName: profile.firstName, lastName: profile.lastName }));
            try { await pull(user.email); } catch (e) { console.warn('Không tải được dữ liệu cloud', e); }

            document.querySelectorAll('.user-avatar').forEach((el) => {
                el.textContent = ((profile.firstName[0] || '') + (profile.lastName[0] || '')).toUpperCase();
            });
            const greet = document.querySelector('.hero-greeting');
            if (greet) greet.textContent = `🎯 Hello, ${profile.firstName}`;
            document.querySelectorAll('a[href="login.html"]').forEach((a) => a.addEventListener('click', async (e) => {
                e.preventDefault();
                await flush();
                await signOut(auth);
            }));
            setupProfile(user, profile);

            // Nạp script của trang SAU KHI đã có user và dữ liệu
            for (const src of (document.body.dataset.scripts || '').split(',').filter(Boolean)) {
                await new Promise((ok) => {
                    const s = document.createElement('script');
                    s.src = src;
                    s.onload = ok;
                    s.onerror = () => { console.error('Không tải được script:', src); ok(); };
                    document.body.appendChild(s);
                });
            }
        } finally {
            document.body.style.visibility = '';
        }
    });
}
