// ============================================================
// SAT DASHBOARD - Xử lý hiển thị và tương tác của trang chủ SAT
// ============================================================

// Hằng số lưu key cho localStorage
const SAT_TESTS_STORAGE_KEY = 'satTests';

// Dữ liệu mặc định cho các bài thi SAT - đây là template
const satTestsData = [
    {
        id: "sat-featured",
        title: "Digital SAT Official Full-Length Mock — 2026 Edition",
        type: "Digital SAT",
        tags: ["Reading & Writing", "Math"],
        difficulty: 5,
        duration: "2h 14m",
        questions: 98,
        progress: 0,        // Tiến độ từ 0-100%
        status: "Not started", // "Not started", "In progress", "Completed"
        featured: true
    },
    {
        id: "sat-1",
        title: "Digital SAT Practice Test 1",
        type: "Digital SAT",
        tags: ["Reading & Writing", "Math"],
        difficulty: 3,
        duration: "2h 14m",
        questions: 98,
        progress: 0,
        status: "Not started"
    },
    {
        id: "sat-2",
        title: "Digital SAT Practice Test 2",
        type: "Digital SAT",
        tags: ["Reading & Writing", "Math"],
        difficulty: 4,
        duration: "2h 14m",
        questions: 98,
        progress: 0,
        status: "Not started"
    },
    {
        id: "sat-3",
        title: "SAT Math Focus — Algebra & Functions",
        type: "Digital SAT",
        tags: ["Math Only"],
        difficulty: 2,
        duration: "55m",
        questions: 44,
        progress: 0,
        status: "Not started"
    },
    {
        id: "sat-4",
        title: "SAT Reading & Writing Sprint Test",
        type: "Digital SAT",
        tags: ["Reading & Writing"],
        difficulty: 3,
        duration: "64m",
        questions: 54,
        progress: 0,
        status: "Not started"
    },
    {
        id: "sat-5",
        title: "College Board Official SAT Practice Test 4",
        type: "Digital SAT",
        tags: ["Reading & Writing", "Math"],
        difficulty: 5,
        duration: "2h 14m",
        questions: 98,
        progress: 0,
        status: "Not started"
    },
    {
        id: "sat-6",
        title: "SAT Advanced Math — Data Analysis",
        type: "Digital SAT",
        tags: ["Math"],
        difficulty: 3,
        duration: "55m",
        questions: 44,
        progress: 0,
        status: "Not started"
    }
];

// ============================================================
// HÀM LẤY THÔNG TIN NGƯỜI DÙNG HIỆN TẠI
// ============================================================

// GIẢI THÍCH: Hàm này lấy thông tin user đang đăng nhập từ localStorage
// Sử dụng try/catch để xử lý lỗi nếu dữ liệu bị hỏng
function getCurrentUser() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        try {
            return JSON.parse(userData);
        } catch (e) {
            return null;
        }
    }
    return null;
}

// GIẢI THÍCH: Tạo key riêng cho từng user để lưu dữ liệu bài thi
// Ví dụ: "satTests_user@email.com" - mỗi user có dữ liệu riêng
function getUserStorageKey(baseKey) {
    const user = getCurrentUser();
    if (user && user.email) {
        return `${baseKey}_${user.email}`;
    }
    return baseKey;
}

// ============================================================
// HÀM TẢI/LƯU DỮ LIỆU BÀI THI
// ============================================================

// [ADDED] Đọc/ghi dữ liệu riêng từng user, có đồng bộ cloud
function userGet(key) { return localStorage.getItem(getUserStorageKey(key)); }
function userSet(key, value) {
    const full = getUserStorageKey(key), now = Date.now();
    if (value === null) localStorage.removeItem(full); else localStorage.setItem(full, value);
    localStorage.setItem('ts_' + full, now);
    if (window.cloudSave) window.cloudSave(key, value, now);
}

// [ADDED] Số câu hiển thị không vượt quá số câu đang có (không lặp câu)
function capQuestions(tests) {
    tests.forEach(t => {
        const tags = t.tags.join(' ').toLowerCase();
        const math = tags.includes('math'), rw = tags.includes('reading') || tags.includes('writing');
        const pools = math && !rw ? ['math'] : rw && !math ? ['reading', 'writing'] : ['math', 'reading', 'writing'];
        const def = satTestsData.find(d => d.id === t.id) || t;
        const available = pools.reduce((n, p) => n + ((typeof SAT_QUESTIONS_DATA !== 'undefined' && SAT_QUESTIONS_DATA[p]) ? SAT_QUESTIONS_DATA[p].length : 0), 0);
        t.questions = Math.min(Number(def.questions) || 0, available);
        t.progress = Math.max(0, Math.min(100, Number(t.progress) || 0));
    });
    return tests;
}

// GIẢI THÍCH: Tải dữ liệu bài thi của user hiện tại
// Nếu chưa có dữ liệu, tạo mới từ template
function loadSatTests() {
    const userKey = getUserStorageKey(SAT_TESTS_STORAGE_KEY);
    const stored = localStorage.getItem(userKey);
    
    // Nếu chưa có dữ liệu trong localStorage
    if (!stored) {
        // Copy dữ liệu mặc định (dùng JSON.parse(JSON.stringify()) để copy sâu)
        const initialData = JSON.parse(JSON.stringify(satTestsData));
        localStorage.setItem(userKey, JSON.stringify(initialData));
        return capQuestions(initialData);
    }
    
    try {
        const parsed = JSON.parse(stored);
        // KIỂM TRA: Nếu có thêm bài thi mới trong template, thêm vào
        const knownIds = new Set(parsed.map(t => t.id));
        // Dùng vòng lặp for để kiểm tra từng bài thi trong template
        for (let i = 0; i < satTestsData.length; i++) {
            const def = satTestsData[i];
            if (!knownIds.has(def.id)) {
                parsed.push({ ...def });
            }
        }
        return capQuestions(parsed);
    } catch (e) {
        // Nếu có lỗi, trả về dữ liệu mặc định
        return capQuestions(JSON.parse(JSON.stringify(satTestsData)));
    }
}

// GIẢI THÍCH: Lưu dữ liệu bài thi vào localStorage
function saveSatTests(tests) {
    userSet(SAT_TESTS_STORAGE_KEY, JSON.stringify(tests));
}

// GIẢI THÍCH: Tìm bài thi theo ID
function getSatTestById(id) {
    const tests = loadSatTests();
    // Dùng vòng lặp for để tìm
    for (let i = 0; i < tests.length; i++) {
        if (tests[i].id === id) {
            return tests[i];
        }
    }
    return null;
}

// GIẢI THÍCH: Cập nhật thông tin của một bài thi
// Dùng spread operator {...} để merge dữ liệu cũ và mới
function updateSatTest(id, updates) {
    const tests = loadSatTests();
    let found = false;
    for (let i = 0; i < tests.length; i++) {
        if (tests[i].id === id) {
            tests[i] = { ...tests[i], ...updates };
            found = true;
            break;
        }
    }
    if (!found) return null;
    saveSatTests(tests);
    return tests.find(t => t.id === id);
}

// ============================================================
// HÀM HIỂN THỊ
// ============================================================

// GIẢI THÍCH: Tạo HTML cho các chấm độ khó
// Dùng vòng lặp for để tạo 5 chấm
function diffDotsHtml(difficulty) {
    let dots = '';
    // Vòng lặp từ 1 đến 5
    for (let i = 1; i <= 5; i++) {
        // Nếu i <= difficulty thì thêm class 'filled' để tô màu
        dots += `<div class="diff-dot${i <= difficulty ? ' filled' : ''}"></div>`;
    }
    return dots;
}

// GIẢI THÍCH: Xác định class CSS cho tag dựa trên nội dung
function tagClass(tag) {
    const t = tag.toLowerCase();
    // Dùng if/else để phân loại
    if (t.includes('reading')) return 'tag-rw';
    if (t.includes('math')) return 'tag-math';
    if (t.includes('writing')) return 'tag-rw';
    return 'tag-full';
}

// GIẢI THÍCH: Xác định hành động cho bài thi dựa trên trạng thái
function actionForTest(test) {
    const params = `?id=${encodeURIComponent(test.id)}`;
    // Dùng if/else để kiểm tra trạng thái
    if (test.status === 'Completed') {
        return { href: `review.html${params}`, label: 'Review', cls: 'btn-resume' };
    }
    if (test.status === 'In progress') {
        return { href: `test.html${params}`, label: 'Resume', cls: 'btn-start' };
    }
    return { href: `test.html${params}`, label: 'Start', cls: 'btn-start' };
}

// GIẢI THÍCH: Tạo nhãn tiến độ
function progressLabel(test) {
    if (test.status === 'Completed') return 'Completed 100%';
    if (test.status === 'In progress') return `In progress ${test.progress}%`;
    return 'Not started';
}

// Helper thoát ký tự HTML đặc biệt để tránh vỡ layout / XSS
function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[ch]));
}

// GIẢI THÍCH: Render một thẻ bài thi
function renderExamCard(test) {
    const action = actionForTest(test);
    // Dùng map() để tạo HTML cho các tag (đây là kiến thức nâng cao hơn một chút)
    // Có thể thay bằng vòng lặp for nếu muốn
    const tagsHtml = (test.tags || []).map(tag => `<span class="tag ${tagClass(tag)}">${escapeHtml(tag)}</span>`).join('');

    return `
        <div class="exam-card" data-test-id="${escapeHtml(test.id)}">
            <div class="card-bar card-bar-sat"></div>
            <div class="card-body">
                <div class="card-meta">
                    <span class="card-type type-sat">${escapeHtml(test.type)}</span>
                    <div class="card-diff" title="Difficulty ${test.difficulty}/5">
                        ${diffDotsHtml(test.difficulty)}
                    </div>
                </div>
                <div class="card-title">${escapeHtml(test.title)}</div>
                <div class="card-tags">${tagsHtml}</div>
                <div class="card-info">
                    <span class="info-item"><i class="fa-regular fa-clock"></i> ${escapeHtml(test.duration)}</span>
                    <span class="info-item"><i class="fa-regular fa-square-check"></i> ${test.questions} questions</span>
                </div>
                <div class="card-footer">
                    <div class="progress-wrap">
                        <div class="progress-label">${progressLabel(test)}</div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width:${test.progress}%"></div>
                        </div>
                    </div>
                    <a class="btn-card ${action.cls}" href="${action.href}">
                        ${action.label === 'Review' ? '' : '<i class="fa-solid fa-play"></i>'}${action.label}
                    </a>
                </div>
            </div>
        </div>`;
}

// GIẢI THÍCH: Cập nhật thẻ bài thi nổi bật
function renderFeaturedCard(test) {
    const card = document.querySelector('.featured-card');
    const btn = card ? card.querySelector('.btn-start') : null;
    if (!test || !btn) return;

    // Cập nhật số câu hỏi thực tế theo ngân hàng câu hỏi hiện có
    const statNums = card.querySelectorAll('.featured-stat-num');
    if (statNums.length >= 2) {
        statNums[0].textContent = test.duration;
        statNums[1].textContent = String(test.questions);
    }

    const url = `test.html?id=${encodeURIComponent(test.id)}`;
    btn.setAttribute('href', url);
    if (test.status === 'Completed') {
        btn.innerHTML = '<i class="fa-solid fa-rotate-right"></i>Retake Test';
        btn.onclick = async (e) => {
            e.preventDefault();
            if (!confirm('Làm lại bài thi này? Kết quả trước đó sẽ bị xóa.')) return;
            userSet(`testResult_${test.id}`, null);
            userSet(`testProgress_${test.id}`, null);
            userSet(`testQuestions_${test.id}`, null);
            updateSatTest(test.id, { progress: 0, status: 'Not started' });
            if (window.cloudFlush) await window.cloudFlush();
            window.location.href = url;
        };
    } else if (test.status === 'In progress') {
        btn.innerHTML = '<i class="fa-solid fa-play"></i>Resume Test';
        btn.onclick = null;
    } else {
        btn.innerHTML = '<i class="fa-solid fa-play"></i>Start Test';
        btn.onclick = null;
    }
}

// GIẢI THÍCH: Render toàn bộ danh sách bài thi
function renderExamGrid() {
    const examGrid = document.querySelector('.exam-grid');
    if (!examGrid) return;

    const allTests = loadSatTests();
    // Lọc ra các bài thi không phải featured
    const tests = [];
    for (let i = 0; i < allTests.length; i++) {
        if (!allTests[i].featured) {
            tests.push(allTests[i]);
        }
    }
    
    // Dùng map để tạo HTML (có thể thay bằng vòng lặp for)
    examGrid.innerHTML = tests.map(renderExamCard).join('');

    // Cập nhật số lượng bài thi
    const countLabel = document.querySelector('.section-count');
    if (countLabel) countLabel.textContent = `${tests.length} tests available`;

    // Cập nhật bài thi nổi bật
    const featured = allTests.find(t => t.id === 'sat-featured');
    renderFeaturedCard(featured);
}

// ============================================================
// KHỞI TẠO KHI TRANG ĐƯỢC TẢI
// ============================================================

// [UPDATED] Script được nạp sau khi xác thực nên chạy ngay
(function() {
    // Render danh sách bài thi
    renderExamGrid();
    
    // Cập nhật lời chào nếu đã đăng nhập
    const user = getCurrentUser();
    if (user) {
        const greetingElement = document.querySelector('.hero-greeting');
        if (greetingElement) {
            const firstName = user.firstName || 'Learner';
            greetingElement.textContent = `🎯 Hello, ${firstName}`;
        }
        
        // Cập nhật avatar với tên viết tắt
        const avatar = document.querySelector('.user-avatar');
        if (avatar && user.firstName && user.lastName) {
            const initials = `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
            avatar.textContent = initials;
        }
    }
})();
