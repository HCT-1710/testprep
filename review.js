// ============================================================
// REVIEW - Xem kết quả bài thi
// ============================================================

(function () {
    // Lấy ID bài thi từ URL
    const params = new URLSearchParams(window.location.search);
    const testId = params.get('id') || localStorage.getItem('currentSelectedTest');

    // Lấy kết quả từ localStorage
    const resultRaw = testId ? userGet(`testResult_${testId}`) : null;

    // Nếu không có kết quả, quay về trang chủ
    if (!testId || !resultRaw) {
        alert('Không tìm thấy kết quả bài thi. Hãy làm bài thi trước!');
        window.location.href = 'index.html';
        return;
    }

    let result;
    try {
        result = JSON.parse(resultRaw);
    } catch (error) {
        alert('Kết quả bài thi bị lỗi và không thể hiển thị.');
        window.location.href = 'index.html';
        return;
    }
    const test = getSatTestById(testId);
    const letters = ['A', 'B', 'C', 'D', 'E'];

    // ============================================================
    // GIẢI THÍCH: Hiển thị thông tin tổng quan
    // ============================================================
    
    // Tên bài thi
    document.getElementById('reviewTestTitle').textContent = result.testTitle || (test ? test.title : 'Test Review');

    // Thời gian hoàn thành
    const completedDate = new Date(result.completedAt);
    document.getElementById('reviewCompletedAt').textContent =
        `Hoàn thành lúc ${completedDate.toLocaleDateString('vi-VN')} ${completedDate.toLocaleTimeString('vi-VN')}`;

    // Điểm số
    document.getElementById('scoreCorrect').textContent = `${result.correctCount}/${result.total}`;
    document.getElementById('scorePercent').textContent = `${result.score}%`;
    document.getElementById('scoreTime').textContent = formatSecondsToClock(result.timeTakenSec || 0);
    document.getElementById('reviewCount').textContent = `${result.total} câu hỏi`;

    // ============================================================
    // GIẢI THÍCH: Hiển thị từng câu hỏi và đáp án
    // ============================================================
    const reviewList = document.getElementById('reviewList');
    let html = '';

    // Dùng vòng lặp for để duyệt qua từng câu trả lời
    for (let i = 0; i < result.answers.length; i++) {
        const a = result.answers[i];
        const isCorrect = a.chosen === a.correct;
        const isUnanswered = a.chosen === null;

        // Xác định class và label dựa trên kết quả
        const statusClass = isCorrect ? 'correct' : 'incorrect';
        let statusLabel = '';
        if (isCorrect) {
            statusLabel = '<i class="fa-solid fa-circle-check"></i> Đúng';
        } else if (isUnanswered) {
            statusLabel = '<i class="fa-solid fa-circle-minus"></i> Chưa trả lời';
        } else {
            statusLabel = '<i class="fa-solid fa-circle-xmark"></i> Sai';
        }

        // Tạo HTML cho các đáp án
        let optionsHtml = '';
        for (let oi = 0; oi < a.options.length; oi++) {
            let classes = ['review-option'];
            if (oi === a.correct) classes.push('is-correct');
            else if (oi === a.chosen) classes.push('is-wrong-pick');
            optionsHtml += `<div class="${classes.join(' ')}">
                        <span class="option-letter" style="width:22px;height:22px;font-size:11px;">${letters[oi]}</span>
                        <span>${escapeHtml(a.options[oi])}</span>
                    </div>`;
        }

        html += `
            <div class="review-item ${statusClass}">
                <div class="review-item-head">
                    <span class="review-item-number">Câu ${i + 1}</span>
                    <span class="review-item-status ${statusClass}">${statusLabel}</span>
                </div>
                <div class="review-item-question">${escapeHtml(a.question)}</div>
                <div class="review-item-options">${optionsHtml}</div>
                <div class="review-item-explanation"><strong>Giải thích:</strong> ${escapeHtml(a.explanation)}</div>
            </div>`;
    }
    reviewList.innerHTML = html;

    // ============================================================
    // GIẢI THÍCH: Xử lý nút "Làm lại bài thi"
    // ============================================================
    const retakeBtn = document.getElementById('retakeBtn');
    retakeBtn.addEventListener('click', async function(e) {
        e.preventDefault();
        const proceed = confirm('Làm lại bài thi này? Kết quả trước đó sẽ bị xóa.');
        if (!proceed) return;

        // Xóa dữ liệu bài thi cũ
        userSet(`testResult_${testId}`, null);
        userSet(`testProgress_${testId}`, null);
        userSet(`testQuestions_${testId}`, null);
        updateSatTest(testId, { progress: 0, status: 'Not started' });

        if (window.cloudFlush) await window.cloudFlush(); // [ADDED]
        // Chuyển đến trang làm bài
        window.location.href = `test.html?id=${encodeURIComponent(testId)}`;
    });
})();