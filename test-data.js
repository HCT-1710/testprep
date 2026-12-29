// ============================================================
// TEST-DATA.JS - Tạo câu hỏi cho bài thi từ ngân hàng câu hỏi
// CÓ CƠ CHẾ LƯU TRỮ AN TOÀN
// ============================================================

// ============================================================
// GIẢI THÍCH: Hàm kiểm tra và lấy dữ liệu câu hỏi
// ============================================================
function getQuestionData() {
    // KIỂM TRA 1: Kiểm tra SAT_QUESTIONS_DATA có tồn tại không
    if (typeof SAT_QUESTIONS_DATA !== 'undefined' && SAT_QUESTIONS_DATA) {
        return SAT_QUESTIONS_DATA;
    }
    
    // KIỂM TRA 2: Kiểm tra trong localStorage
    const stored = localStorage.getItem('satQuestionsData');
    if (stored) {
        try {
            const data = JSON.parse(stored);
            console.log('Sử dụng dữ liệu từ localStorage');
            return data;
        } catch (e) {
            console.warn('Lỗi parse dữ liệu từ localStorage:', e);
        }
    }
    
    // KIỂM TRA 3: Tạo dữ liệu mặc định nếu không có
    console.warn('Không tìm thấy dữ liệu, tạo dữ liệu mặc định...');
    const defaultData = {
        math: [
            {
                id: "default-math-1",
                question: "What is 2 + 2?",
                options: ["2", "3", "4", "5"],
                correct: 2,
                explanation: "2 + 2 = 4",
                difficulty: 1,
                category: "basic"
            }
        ],
        reading: [
            {
                id: "default-reading-1",
                question: "What is the meaning of 'happy'?",
                options: ["Sad", "Joyful", "Angry", "Tired"],
                correct: 1,
                explanation: "'Joyful' means happy",
                difficulty: 1,
                category: "vocabulary"
            }
        ],
        writing: [
            {
                id: "default-writing-1",
                question: "Which sentence is correct?",
                options: [
                    "He go to school.",
                    "He goes to school.",
                    "He going to school.",
                    "He gone to school."
                ],
                correct: 1,
                explanation: "Third person singular uses 'goes'",
                difficulty: 1,
                category: "grammar"
            }
        ]
    };
    
    // Lưu vào localStorage để dùng sau
    localStorage.setItem('satQuestionsData', JSON.stringify(defaultData));
    console.log('Đã tạo và lưu dữ liệu mặc định vào localStorage');
    return defaultData;
}

// Hàm trộn mảng (shuffle)
function shuffle(array) {
    if (!array || array.length === 0) return [];
    const a = array.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// Hàm xác định loại câu hỏi dựa trên tags
function getPoolsForTest(test) {
    const tags = (test.tags || []).join(' ').toLowerCase();
    const wantsMath = tags.includes('math');
    const wantsRW = tags.includes('reading') || tags.includes('writing');

    if (wantsMath && !wantsRW) return ['math'];
    if (wantsRW && !wantsMath) return ['reading', 'writing'];
    return ['math', 'reading', 'writing'];
}

// ============================================================
// GIẢI THÍCH: Hàm tạo câu hỏi với cơ chế dự phòng
// ============================================================
function generateQuestions(test) {
    // Lấy dữ liệu câu hỏi
    const questionData = getQuestionData();
    const pools = getPoolsForTest(test);
    let combined = pools.flatMap((poolName) =>
        (Array.isArray(questionData[poolName]) ? questionData[poolName] : [])
            .filter((item) => item && Array.isArray(item.options) && item.options.length > 0)
            .map((item) => ({ ...item, subject: poolName }))
    );

    // Nếu không có câu hỏi nào, tạo câu hỏi mặc định
    if (combined.length === 0) {
        combined = [
            {
                id: "emergency-1",
                question: "What is 2 + 2?",
                options: ["2", "3", "4", "5"],
                correct: 2,
                explanation: "2 + 2 = 4",
                subject: "math"
            },
            {
                id: "emergency-2",
                question: "What is the capital of France?",
                options: ["London", "Paris", "Berlin", "Madrid"],
                correct: 1,
                explanation: "Paris is the capital of France",
                subject: "reading"
            }
        ];
    }

    const total = Math.max(1, Math.min(Number(test.questions) || combined.length, combined.length));
    const result = shuffle(combined).slice(0, total).map((base, i) => ({
            id: `${test.id}-q${i + 1}`,
            subject: base.subject || 'unknown',
            question: base.question || 'Câu hỏi không có nội dung',
            options: base.options || ['A', 'B', 'C', 'D'],
            correct: typeof base.correct === 'number' ? base.correct : 0,
            explanation: base.explanation || 'Không có giải thích'
        }));
    return result;
}

// ============================================================
// GIẢI THÍCH: Hàm khôi phục câu hỏi từ localStorage
// ============================================================
function loadQuestionsFromStorage(testId) {
    const questionsKey = `testQuestions_${testId}`;
    const stored = localStorage.getItem(questionsKey);
    
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            console.log('Đã tải', parsed.length, 'câu hỏi từ localStorage');
            return parsed;
        } catch (e) {
            console.warn('Lỗi parse câu hỏi từ localStorage:', e);
            return null;
        }
    }
    return null;
}

// ============================================================
// GIẢI THÍCH: Hàm xóa dữ liệu câu hỏi của một bài thi
// ============================================================
function clearTestQuestions(testId) {
    const questionsKey = `testQuestions_${testId}`;
    localStorage.removeItem(questionsKey);
    console.log('Đã xóa câu hỏi của bài thi:', testId);
}

// ============================================================
// GIẢI THÍCH: Hàm xóa toàn bộ dữ liệu câu hỏi
// ============================================================
function clearAllTestQuestions() {
    // Duyệt qua tất cả keys trong localStorage
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('testQuestions_')) {
            keysToRemove.push(key);
        }
    }
    
    // Xóa các key tìm thấy
    for (let i = 0; i < keysToRemove.length; i++) {
        localStorage.removeItem(keysToRemove[i]);
        console.log('Đã xóa:', keysToRemove[i]);
    }
    
    console.log('Đã xóa tất cả dữ liệu câu hỏi bài thi');
}

// ============================================================
// CHUYỂN ĐỔI THỜI GIAN
// ============================================================

function parseDurationToSeconds(durationStr) {
    if (!durationStr) return 30 * 60;
    let hours = 0, minutes = 0;
    const hMatch = durationStr.match(/(\d+)\s*h/);
    const mMatch = durationStr.match(/(\d+)\s*m/);
    if (hMatch) hours = parseInt(hMatch[1], 10);
    if (mMatch) minutes = parseInt(mMatch[1], 10);
    if (!hMatch && !mMatch) minutes = parseInt(durationStr, 10) || 30;
    return hours * 3600 + minutes * 60;
}

function formatSecondsToClock(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    function pad(n) { return String(n).padStart(2, '0'); }
    if (h > 0) return `${h}:${pad(m)}:${pad(sec)}`;
    return `${pad(m)}:${pad(sec)}`;
}