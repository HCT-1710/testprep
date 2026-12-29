// ============================================================
// TEST ENGINE - Xử lý logic khi làm bài thi
// ============================================================

(function () {
    // Lấy ID bài thi từ URL
    const params = new URLSearchParams(window.location.search);
    const testId = params.get('id') || localStorage.getItem('currentSelectedTest');

    // Tìm bài thi trong dữ liệu
    const test = testId ? getSatTestById(testId) : null;

    // Nếu không tìm thấy, quay về trang chủ
    if (!test) {
        alert('Không tìm thấy bài thi. Quay về trang chủ.');
        window.location.href = 'index.html';
        return;
    }

    // Lưu ID bài thi hiện tại
    localStorage.setItem('currentSelectedTest', test.id);

    // Key để lưu câu hỏi và tiến độ
    const QUESTIONS_KEY = `testQuestions_${test.id}`;
    const PROGRESS_KEY = `testProgress_${test.id}`;

    // ============================================================
    // GIẢI THÍCH: Hàm tải câu hỏi từ localStorage hoặc tạo mới
    // Nếu chưa có câu hỏi trong localStorage, tạo mới từ ngân hàng câu hỏi
    // ============================================================
    function loadQuestions() {
        const stored = userGet(QUESTIONS_KEY);
        if (stored) {
            try { 
                return JSON.parse(stored); 
            } catch (e) { 
                // Nếu parse lỗi, tạo mới
                const generated = generateQuestions(test);
                userSet(QUESTIONS_KEY, JSON.stringify(generated));
                return generated;
            }
        }
        const generated = generateQuestions(test);
        userSet(QUESTIONS_KEY, JSON.stringify(generated));
        return generated;
    }

    // ============================================================
    // GIẢI THÍCH: Hàm tải tiến độ làm bài
    // Lưu: câu trả lời, câu hỏi hiện tại, câu đã đánh dấu, thời gian còn lại
    // ============================================================
    function loadProgress(totalSeconds) {
        const stored = userGet(PROGRESS_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                const validIndex = Number.isInteger(parsed.currentIndex)
                    ? Math.max(0, Math.min(parsed.currentIndex, questions.length - 1))
                    : 0;
                const answers = parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {};
                const validAnswers = {};
                questions.forEach((q) => {
                    if (Number.isInteger(answers[q.id])) validAnswers[q.id] = answers[q.id];
                });
                const validIds = new Set(questions.map((q) => q.id));
                return {
                    answers: validAnswers,
                    currentIndex: validIndex,
                    flagged: Array.isArray(parsed.flagged) ? parsed.flagged.filter((id) => validIds.has(id)) : [],
                    timeRemainingSec: typeof parsed.timeRemainingSec === 'number' ? 
                        parsed.timeRemainingSec : totalSeconds,
                    startTime: parsed.startTime || Date.now(),
                    deadline: parsed.deadline
                };
            } catch (e) { 
                // Nếu có lỗi, tạo mới
            }
        }
        return { 
            answers: {}, 
            currentIndex: 0, 
            flagged: [], 
            timeRemainingSec: totalSeconds,
            startTime: Date.now()
        };
    }

    // Tải câu hỏi và tiến độ
    const questions = loadQuestions();
    const totalSeconds = parseDurationToSeconds(test.duration);
    const state = loadProgress(totalSeconds);

    let timerInterval = null;
    let lastPersist = 0;
    let submitted = false;
    // [ADDED] Tính giờ theo mốc kết thúc: thoát trang giờ vẫn chạy
    state.deadline = state.deadline || Date.now() + state.timeRemainingSec * 1000;
    const remaining = () => Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
    state.timeRemainingSec = remaining();

    // ============================================================
    // DOM REFS - Lấy tham chiếu đến các phần tử HTML
    // ============================================================
    const testTitle = document.getElementById('testTitle');
    const timerText = document.getElementById('timerText');
    const testTimer = document.getElementById('testTimer');
    const progressFill = document.getElementById('testProgressFill');
    const questionPalette = document.getElementById('questionPalette');
    const questionNumber = document.getElementById('questionNumber');
    const questionText = document.getElementById('questionText');
    const optionsList = document.getElementById('optionsList');
    const flagBtn = document.getElementById('flagBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const exitBtn = document.getElementById('exitBtn');

    // Hiển thị tên bài thi
    testTitle.textContent = test.title;

    // ============================================================
    // GIẢI THÍCH: Hàm đếm số câu đã trả lời
    // Object.keys() trả về mảng các key, .length trả về số lượng
    // ============================================================
    function answeredCount() {
        let count = 0;
        for (let i = 0; i < questions.length; i++) {
            if (state.answers[questions[i].id] !== undefined) count++;
        }
        return count;
    }

    // ============================================================
    // GIẢI THÍCH: Hàm lưu tiến độ vào localStorage
    // ============================================================
    function persistProgress(force) {
        if (submitted) return; // [UPDATED] Không ghi đè sau khi nộp
        const now = Date.now();
        // Chỉ lưu mỗi 1 giây để tránh lưu quá nhiều
        if (!force && now - lastPersist < 1000) return;
        lastPersist = now;

        userSet(PROGRESS_KEY, JSON.stringify(state));

        // Tính phần trăm hoàn thành
        const total = questions.length;
        const answered = answeredCount();
        const percent = Math.round((answered / total) * 100);
        
        // Cập nhật trạng thái bài thi
        const status = 'In progress'; // [UPDATED] Chỉ nộp bài mới là Completed
        
        updateSatTest(test.id, {
            progress: percent,
            status: status
        });
    }

    // ============================================================
    // GIẢI THÍCH: Hàm render bảng câu hỏi (palette)
    // Dùng vòng lặp for để tạo các nút câu hỏi
    // ============================================================
    function renderPalette() {
        let html = '';
        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            let classes = ['question-dot'];
            if (i === state.currentIndex) classes.push('current');
            if (state.answers[q.id] !== undefined) classes.push('answered');
            if (state.flagged.includes(q.id)) classes.push('flagged');
            html += `<button type="button" class="${classes.join(' ')}" data-index="${i}">${i + 1}</button>`;
        }
        questionPalette.innerHTML = html;
    }

    // ============================================================
    // GIẢI THÍCH: Hàm render câu hỏi hiện tại
    // ============================================================
    function renderQuestion() {
        const idx = state.currentIndex;
        const q = questions[idx];

        // Cập nhật số thứ tự câu hỏi
        questionNumber.textContent = `Question ${idx + 1} of ${questions.length}`;
        questionText.textContent = q.question;

        // Mảng chữ cái cho các lựa chọn A, B, C, D, E
        const letters = ['A', 'B', 'C', 'D', 'E'];
        let optionsHtml = '';
        for (let i = 0; i < q.options.length; i++) {
            const selected = state.answers[q.id] === i;
            optionsHtml += `<button type="button" class="option-btn${selected ? ' selected' : ''}" data-option="${i}">
                        <span class="option-letter">${letters[i]}</span>
                        <span>${escapeHtml(q.options[i])}</span>
                    </button>`;
        }
        optionsList.innerHTML = optionsHtml;

        // Cập nhật nút đánh dấu
        const isFlagged = state.flagged.includes(q.id);
        flagBtn.classList.toggle('active', isFlagged);
        flagBtn.innerHTML = isFlagged
            ? '<i class="fa-solid fa-flag"></i> Flagged'
            : '<i class="fa-regular fa-flag"></i> Flag for review';

        // Cập nhật trạng thái nút điều hướng
        prevBtn.disabled = idx === 0;
        nextBtn.style.visibility = idx === questions.length - 1 ? 'hidden' : 'visible';

        // Cập nhật thanh tiến độ
        const percent = Math.round(((idx + 1) / questions.length) * 100);
        progressFill.style.width = `${percent}%`;

        renderPalette();
    }

    // ============================================================
    // GIẢI THÍCH: Hàm render đồng hồ đếm ngược
    // ============================================================
    function renderTimer() {
        timerText.textContent = formatSecondsToClock(state.timeRemainingSec);
        // Nếu còn ít hơn 60 giây, thêm class low-time để đổi màu
        testTimer.classList.toggle('low-time', state.timeRemainingSec <= 60);
    }

    // ============================================================
    // GIẢI THÍCH: Hàm chuyển đến câu hỏi khác
    // ============================================================
    function goTo(index) {
        if (index < 0 || index >= questions.length) return;
        state.currentIndex = index;
        renderQuestion();
        persistProgress(true);
    }

    // ============================================================
    // SỰ KIỆN - Xử lý tương tác người dùng
    // ============================================================

    // GIẢI THÍCH: Khi người dùng chọn một đáp án
    optionsList.addEventListener('click', function(e) {
        const btn = e.target.closest('.option-btn');
        if (!btn) return;
        const q = questions[state.currentIndex];
        const optionIndex = Number.parseInt(btn.dataset.option, 10);
        if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= q.options.length) return;
        state.answers[q.id] = optionIndex;
        renderQuestion();
        persistProgress(true);
    });

    // GIẢI THÍCH: Khi người dùng click vào palette để chuyển câu hỏi
    questionPalette.addEventListener('click', function(e) {
        const btn = e.target.closest('.question-dot');
        if (!btn) return;
        goTo(parseInt(btn.dataset.index, 10));
    });

    // GIẢI THÍCH: Khi người dùng đánh dấu câu hỏi
    flagBtn.addEventListener('click', function() {
        const q = questions[state.currentIndex];
        const index = state.flagged.indexOf(q.id);
        if (index === -1) {
            state.flagged.push(q.id);  // Thêm vào danh sách
        } else {
            state.flagged.splice(index, 1);  // Xóa khỏi danh sách
        }
        renderQuestion();
        persistProgress(true);
    });

    // GIẢI THÍCH: Nút Previous và Next
    prevBtn.addEventListener('click', function() { goTo(state.currentIndex - 1); });
    nextBtn.addEventListener('click', function() { goTo(state.currentIndex + 1); });

    // GIẢI THÍCH: Khi người dùng thoát bài thi, lưu tiến độ
    exitBtn.addEventListener('click', async function(e) {
        e.preventDefault();
        persistProgress(true);
        if (window.cloudFlush) await window.cloudFlush();
        window.location.href = 'index.html';
    });

    // ============================================================
    // GIẢI THÍCH: Hàm nộp bài thi
    // ============================================================
    async function submitTest() {
        if (submitted) return;
        submitted = true;
        // Dừng đồng hồ
        clearInterval(timerInterval);

        let correctCount = 0;
        const answerRecords = [];

        // Dùng vòng lặp for để duyệt qua từng câu hỏi
        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            const chosen = state.answers[q.id];
            const isCorrect = chosen === q.correct;
            if (isCorrect) correctCount++;

            answerRecords.push({
                id: q.id,
                question: q.question,
                options: q.options,
                correct: q.correct,
                explanation: q.explanation,
                chosen: chosen === undefined ? null : chosen
            });
        }

        const total = questions.length;
        const score = Math.round((correctCount / total) * 100);
        const timeTakenSec = Math.max(0, totalSeconds - state.timeRemainingSec);

        // Tạo object kết quả
        const result = {
            testId: test.id,
            testTitle: test.title,
            score: score,
            correctCount: correctCount,
            total: total,
            timeTakenSec: timeTakenSec,
            completedAt: new Date().toISOString(),
            answers: answerRecords
        };

        // Lưu kết quả vào localStorage
        userSet(`testResult_${test.id}`, JSON.stringify(result));
        userSet(PROGRESS_KEY, null);
        
        // Cập nhật trạng thái bài thi
        updateSatTest(test.id, { progress: 100, status: 'Completed' });

        // Chuyển đến trang xem kết quả
        if (window.cloudFlush) await window.cloudFlush();
        window.location.href = `review.html?id=${encodeURIComponent(test.id)}`;
    }

    // GIẢI THÍCH: Xác nhận trước khi nộp bài
    submitBtn.addEventListener('click', function() {
        const unanswered = questions.length - answeredCount();
        if (unanswered > 0) {
            const proceed = confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài không?`);
            if (!proceed) return;
        } else {
            const proceed = confirm('Bạn đã trả lời tất cả câu hỏi. Nộp bài ngay?');
            if (!proceed) return;
        }
        submitTest();
    });

    // ============================================================
    // GIẢI THÍCH: Đồng hồ đếm ngược
    // setInterval() gọi hàm tick mỗi 1000ms (1 giây)
    // ============================================================
    function tick() {
        state.timeRemainingSec = remaining();
        if (state.timeRemainingSec <= 0) {
            state.timeRemainingSec = 0;
            renderTimer();
            alert("Hết giờ! Bài thi sẽ được nộp tự động.");
            submitTest();
            return;
        }
        renderTimer();
        persistProgress(false);
    }

    // ============================================================
    // KHỞI TẠO
    // ============================================================
    renderQuestion();
    renderTimer();
    if (state.timeRemainingSec <= 0) { alert('Bài thi đã hết giờ và được nộp.'); submitTest(); return; }
    persistProgress(true);
    timerInterval = setInterval(tick, 1000);

    // Lưu tiến độ khi đóng tab
    window.addEventListener('beforeunload', function() {
        persistProgress(true);
    });
})();