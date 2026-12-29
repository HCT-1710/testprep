// [UPDATED] Tách từ my-courses.html
    // ============================================================
    // MY-COURSES.JS - Xử lý hiển thị khóa học của người dùng
    // ============================================================

    (function() {
        // Lấy thông tin người dùng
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

        // Cập nhật avatar
        const user = getCurrentUser();
        if (user) {
            const avatar = document.getElementById('userAvatar');
            if (avatar && user.firstName && user.lastName) {
                const initials = `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
                avatar.textContent = initials;
            }
        }

        // Tải dữ liệu bài thi
        const allTests = loadSatTests();
        
        // Lọc bài thi SAT (không bao gồm featured)
        const satTests = [];
        for (let i = 0; i < allTests.length; i++) {
            if (!allTests[i].featured) {
                satTests.push(allTests[i]);
            }
        }

        // ============================================================
        // GIẢI THÍCH: Tính toán thống kê
        // Dùng vòng lặp for để đếm số bài thi đã hoàn thành
        // ============================================================
        let completedCount = 0;
        let totalProgress = 0;
        for (let i = 0; i < satTests.length; i++) {
            totalProgress += satTests[i].progress;
            if (satTests[i].status === 'Completed') {
                completedCount++;
            }
        }

        // Cập nhật thống kê
        document.getElementById('totalCourses').textContent = satTests.length;
        document.getElementById('completedCourses').textContent = completedCount;
        document.getElementById('satCourses').textContent = satTests.length;
        document.getElementById('satCount').textContent = `${satTests.length} bài thi`;

        // ============================================================
        // GIẢI THÍCH: Render danh sách bài thi
        // ============================================================
        const courseList = document.getElementById('satCourseList');
        let html = '';

        for (let i = 0; i < satTests.length; i++) {
            const test = satTests[i];
            
            // Xác định icon dựa trên tags
            let icon = 'fa-solid fa-pen';
            let iconClass = 'icon-sat';
            const tags = test.tags || [];
            for (let j = 0; j < tags.length; j++) {
                if (tags[j].toLowerCase().includes('math')) {
                    icon = 'fa-solid fa-calculator';
                } else if (tags[j].toLowerCase().includes('reading')) {
                    icon = 'fa-solid fa-book-open';
                }
            }

            // Xác định trạng thái
            let statusText = '';
            let statusColor = '';
            if (test.status === 'Completed') {
                statusText = '✅ Đã hoàn thành';
                statusColor = 'color: var(--teal-dark);';
            } else if (test.status === 'In progress') {
                statusText = `🔄 Đang làm (${test.progress}%)`;
                statusColor = 'color: var(--navy);';
            } else {
                statusText = '📝 Chưa bắt đầu';
                statusColor = 'color: var(--slate-light);';
            }

            // Xác định nút hành động
            const safeId = encodeURIComponent(test.id);
            let actionBtn = '';
            if (test.status === 'Completed') {
                actionBtn = `<a class="btn-card btn-resume course-row-action" href="review.html?id=${safeId}">Xem kết quả</a>`;
            } else if (test.status === 'In progress') {
                actionBtn = `<a class="btn-card btn-start course-row-action" href="test.html?id=${safeId}">Tiếp tục</a>`;
            } else {
                actionBtn = `<a class="btn-card btn-start course-row-action" href="test.html?id=${safeId}">Bắt đầu</a>`;
            }

            html += `
                <div class="course-row">
                    <div class="course-row-icon ${iconClass}"><i class="${icon}"></i></div>
                    <div class="course-row-body">
                        <div class="course-row-title">${escapeHtml(test.title)}</div>
                        <div class="course-row-desc" style="${statusColor}">
                            ${statusText} · ${escapeHtml(test.duration)} · ${test.questions} câu hỏi
                        </div>
                        <div class="course-row-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width:${test.progress}%"></div>
                            </div>
                            <span class="course-row-progress-label">${test.progress}%</span>
                        </div>
                    </div>
                    ${actionBtn}
                </div>
            `;
        }

        courseList.innerHTML = html;

    })();
    