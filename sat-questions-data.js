

// GIẢI THÍCH: Sử dụng const để khai báo hằng số không thay đổi
const SAT_QUESTIONS_DATA = {

    math: [
        
        {
            id: "m1",
            question: "If 3x + 7 = 22, what is the value of x?",
            options: ["3", "5", "7", "9"],
            correct: 1,
            explanation: "3x = 15, so x = 5.",
            difficulty: 1,
            category: "algebra"
        },
        {
            id: "m2",
            question: "What is the slope of the line passing through (2, 3) and (6, 11)?",
            options: ["1", "2", "3", "4"],
            correct: 1,
            explanation: "Slope = (11-3)/(6-2) = 8/4 = 2.",
            difficulty: 2,
            category: "algebra"
        },
        {
            id: "m3",
            question: "If f(x) = 2x² − 3x + 1, what is f(3)?",
            options: ["8", "10", "12", "16"],
            correct: 1,
            explanation: "2(9) − 9 + 1 = 18 − 9 + 1 = 10.",
            difficulty: 2,
            category: "algebra"
        },
        {
            id: "m4",
            question: "A rectangle has a perimeter of 36 and a length twice its width. What is the width?",
            options: ["4", "6", "8", "12"],
            correct: 1,
            explanation: "2(w + 2w) = 36 → 6w = 36 → w = 6.",
            difficulty: 2,
            category: "algebra"
        },
        {
            id: "m5",
            question: "What is the value of x if 5(x − 2) = 3x + 4?",
            options: ["5", "6", "7", "8"],
            correct: 2,
            explanation: "5x − 10 = 3x + 4 → 2x = 14 → x = 7.",
            difficulty: 2,
            category: "algebra"
        },
        {
            id: "m6",
            question: "The average of 5 numbers is 12. If one number is removed, the average of the remaining 4 is 10. What was the removed number?",
            options: ["16", "18", "20", "22"],
            correct: 2,
            explanation: "Sum was 60, remaining sum is 40, removed = 20.",
            difficulty: 3,
            category: "algebra"
        },
        {
            id: "m7",
            question: "If x² − 9 = 0, what are the possible values of x?",
            options: ["3 only", "−3 only", "3 and −3", "9 and −9"],
            correct: 2,
            explanation: "x² = 9 → x = 3 or x = −3.",
            difficulty: 1,
            category: "algebra"
        },
        {
            id: "m8",
            question: "A car travels 240 miles in 4 hours. At the same rate, how long would it take to travel 360 miles?",
            options: ["5 hours", "6 hours", "7 hours", "8 hours"],
            correct: 1,
            explanation: "Rate = 60 mph, 360/60 = 6 hours.",
            difficulty: 2,
            category: "algebra"
        },
        {
            id: "m9",
            question: "What is 15% of 240?",
            options: ["24", "30", "36", "42"],
            correct: 2,
            explanation: "0.15 × 240 = 36.",
            difficulty: 1,
            category: "algebra"
        },
        {
            id: "m10",
            question: "If 2^x = 32, what is the value of x?",
            options: ["3", "4", "5", "6"],
            correct: 2,
            explanation: "2^5 = 32, so x = 5.",
            difficulty: 2,
            category: "algebra"
        },
        {
            id: "m11",
            question: "The point (4, k) lies on the line y = 3x − 5. What is the value of k?",
            options: ["5", "6", "7", "8"],
            correct: 2,
            explanation: "k = 3(4) − 5 = 7.",
            difficulty: 2,
            category: "algebra"
        },
        {
            id: "m12",
            question: "A jar contains only red and blue marbles in a 3:5 ratio. If there are 24 red marbles, how many blue marbles are there?",
            options: ["30", "35", "40", "45"],
            correct: 2,
            explanation: "24/3 = 8, so blue = 5 × 8 = 40.",
            difficulty: 2,
            category: "algebra"
        },
        {
            id: "m13",
            question: "Simplify: (3x²y)(4xy³)",
            options: ["7x³y⁴", "12x³y⁴", "12x²y³", "7x²y³"],
            correct: 1,
            explanation: "3×4=12, x²·x=x³, y·y³=y⁴.",
            difficulty: 2,
            category: "algebra"
        },
        {
            id: "m14",
            question: "Solve for x: |2x − 6| = 10",
            options: ["x = 8 only", "x = −2 only", "x = 8 or x = −2", "x = 2 or x = −8"],
            correct: 2,
            explanation: "2x−6=10 → x=8, or 2x−6=−10 → x=−2.",
            difficulty: 3,
            category: "algebra"
        },
        {
            id: "m15",
            question: "What is the solution set for x² − 5x + 6 = 0?",
            options: ["x = 2, 3", "x = 1, 6", "x = -2, -3", "x = 2, -3"],
            correct: 0,
            explanation: "Factoring: (x-2)(x-3) = 0, so x = 2 or x = 3.",
            difficulty: 2,
            category: "algebra"
        },
        {
            id: "m16",
            question: "If a = 2b and b = 3c, what is a in terms of c?",
            options: ["5c", "6c", "c/6", "3c/2"],
            correct: 1,
            explanation: "a = 2b = 2(3c) = 6c.",
            difficulty: 1,
            category: "algebra"
        },
        // --- Hình học ---
        {
            id: "m17",
            question: "If the area of a circle is 49π, what is its circumference?",
            options: ["7π", "14π", "21π", "49π"],
            correct: 1,
            explanation: "r=7, circumference = 2πr = 14π.",
            difficulty: 2,
            category: "geometry"
        },
        {
            id: "m18",
            question: "A right triangle has legs of length 5 and 12. What is the length of the hypotenuse?",
            options: ["13", "14", "15", "17"],
            correct: 0,
            explanation: "Pythagorean theorem: c² = 5² + 12² = 25 + 144 = 169, so c = 13.",
            difficulty: 2,
            category: "geometry"
        },
        {
            id: "m19",
            question: "A circle has center (2, -3) and radius 5. What is its equation?",
            options: [
                "(x-2)² + (y+3)² = 25",
                "(x+2)² + (y-3)² = 25",
                "(x-2)² + (y+3)² = 5",
                "(x+2)² + (y-3)² = 5"
            ],
            correct: 0,
            explanation: "Standard form: (x-h)² + (y-k)² = r², where (h,k) is center.",
            difficulty: 3,
            category: "geometry"
        },
        // --- Thống kê và Xác suất ---
        {
            id: "m20",
            question: "What is the probability of rolling a sum of 7 with two fair dice?",
            options: ["1/6", "1/12", "1/18", "1/36"],
            correct: 0,
            explanation: "There are 6 ways to get sum 7 out of 36 total possibilities.",
            difficulty: 2,
            category: "data"
        },
        {
            id: "m21",
            question: "What is the median of the numbers: 7, 12, 8, 15, 9, 11?",
            options: ["9.5", "10", "10.5", "11"],
            correct: 2,
            explanation: "Sorted: 7, 8, 9, 11, 12, 15. Average of middle two: (9+11)/2 = 10.",
            difficulty: 2,
            category: "data"
        },
        // --- Nâng cao ---
        {
            id: "m22",
            question: "If log₂(8) = x, what is x?",
            options: ["2", "3", "4", "8"],
            correct: 1,
            explanation: "2³ = 8, so log₂(8) = 3.",
            difficulty: 2,
            category: "algebra"
        },
        {
            id: "m23",
            question: "If 2x + 3y = 10 and 4x - y = 6, what is the value of x?",
            options: ["1", "2", "3", "4"],
            correct: 1,
            explanation: "y = 4x - 6, substitute: 2x + 3(4x-6) = 10 → 14x = 28 → x = 2.",
            difficulty: 3,
            category: "algebra"
        },
        {
            id: "m24",
            question: "A population grows exponentially according to P(t) = 100e^(0.05t). What is the population after 10 years?",
            options: ["150", "165", "180", "200"],
            correct: 1,
            explanation: "P(10) = 100e^(0.5) ≈ 100 × 1.6487 ≈ 164.87.",
            difficulty: 3,
            category: "algebra"
        }
    ],
    

    // CÂU HỎI ĐỌC HIỂU (READING)

    reading: [
        // --- Từ vựng ---
        {
            id: "r1",
            question: "Choose the word that best completes the sentence: The committee's decision was ______, leaving no room for further debate.",
            options: ["ambiguous", "definitive", "tentative", "arbitrary"],
            correct: 1,
            explanation: "'Definitive' means conclusive and authoritative, matching 'no room for further debate.'",
            difficulty: 2,
            category: "vocabulary"
        },
        {
            id: "r2",
            question: "Which choice best maintains the sentence's formal tone? 'The researchers ______ their findings at the conference.'",
            options: ["showed off", "presented", "trotted out", "put up"],
            correct: 1,
            explanation: "'Presented' is the formal, neutral choice suitable for academic context.",
            difficulty: 2,
            category: "vocabulary"
        },
        {
            id: "r3",
            question: "Which word most nearly matches the meaning of 'meticulous' as used in a sentence about a scientist's lab notes?",
            options: ["careless", "thorough", "hurried", "vague"],
            correct: 1,
            explanation: "'Meticulous' means extremely careful and precise, i.e., thorough.",
            difficulty: 2,
            category: "vocabulary"
        },
        {
            id: "r4",
            question: "Which word best fits: The novel's plot was so ______ that readers struggled to follow the timeline.",
            options: ["linear", "convoluted", "predictable", "concise"],
            correct: 1,
            explanation: "'Convoluted' means complex and intricate, matching 'struggled to follow.'",
            difficulty: 2,
            category: "vocabulary"
        },
        {
            id: "r5",
            question: "Which word is an antonym of 'benevolent'?",
            options: ["kind", "generous", "malevolent", "compassionate"],
            correct: 2,
            explanation: "'Malevolent' means having or showing a wish to do evil to others, the opposite of benevolent.",
            difficulty: 2,
            category: "vocabulary"
        },
        // --- Ngữ pháp ---
        {
            id: "r6",
            question: "Identify the grammatically correct sentence.",
            options: [
                "Neither of the plans were approved.",
                "Neither of the plans was approved.",
                "Neither of the plans have been approved.",
                "Neither of the plans being approved."
            ],
            correct: 1,
            explanation: "'Neither' is singular, so it takes the singular verb 'was.'",
            difficulty: 2,
            category: "grammar"
        },
        {
            id: "r7",
            question: "Which transition word best connects the two clauses? 'The data was incomplete; ______, the team drew a preliminary conclusion.'",
            options: ["therefore", "nevertheless", "moreover", "similarly"],
            correct: 1,
            explanation: "'Nevertheless' signals a contrast between incomplete data and drawing a conclusion anyway.",
            difficulty: 2,
            category: "grammar"
        },
        {
            id: "r8",
            question: "Choose the correctly punctuated sentence.",
            options: [
                "The author, who wrote three novels won an award.",
                "The author who wrote three novels, won an award.",
                "The author, who wrote three novels, won an award.",
                "The author who wrote three novels won, an award."
            ],
            correct: 2,
            explanation: "The nonrestrictive clause 'who wrote three novels' needs commas on both sides.",
            difficulty: 3,
            category: "grammar"
        },
        {
            id: "r9",
            question: "Select the option that corrects the dangling modifier: 'Walking through the museum, the paintings amazed her.'",
            options: [
                "Walking through the museum, she was amazed by the paintings.",
                "The paintings, walking through the museum, amazed her.",
                "Walking through the museum amazed her with paintings.",
                "She amazed the paintings walking through the museum."
            ],
            correct: 0,
            explanation: "The modifier must describe the person doing the walking — 'she.'",
            difficulty: 3,
            category: "grammar"
        },
        {
            id: "r10",
            question: "Choose the best revision for conciseness: 'Due to the fact that it was raining, the game was postponed.'",
            options: [
                "Due to the fact it was raining, the game was postponed.",
                "Because it was raining, the game was postponed.",
                "Being that it was raining, the game was postponed.",
                "In light of the fact that it was raining, the game was postponed."
            ],
            correct: 1,
            explanation: "'Because' is the concise, standard choice that eliminates wordiness.",
            difficulty: 2,
            category: "grammar"
        },
        {
            id: "r11",
            question: "Identify the sentence with correct subject-verb agreement.",
            options: [
                "The list of items are on the table.",
                "The list of items is on the table.",
                "The list of items were on the table.",
                "The list of items being on the table."
            ],
            correct: 1,
            explanation: "'List' is the singular subject, so it takes the singular verb 'is.'",
            difficulty: 2,
            category: "grammar"
        },
        {
            id: "r12",
            question: "Select the choice that best combines the sentences: 'The bridge was old. It was still structurally sound.'",
            options: [
                "The bridge was old, it was still structurally sound.",
                "Although the bridge was old, it was still structurally sound.",
                "The bridge was old, and also structurally sound.",
                "Being old, the bridge structurally sound."
            ],
            correct: 1,
            explanation: "'Although' correctly signals the contrast between the two clauses.",
            difficulty: 2,
            category: "grammar"
        },
        // --- Đọc hiểu ---
        {
            id: "r13",
            question: "What is the author's primary purpose in a passage that discusses the benefits of renewable energy and the challenges of implementation?",
            options: [
                "To promote renewable energy as the only solution",
                "To present a balanced overview of renewable energy",
                "To argue against using fossil fuels",
                "To describe how to install solar panels"
            ],
            correct: 1,
            explanation: "A balanced discussion of both benefits and challenges suggests an informative, objective purpose.",
            difficulty: 3,
            category: "comprehension"
        }
    ],
    
    // ============================================================
    // CÂU HỎI VIẾT (WRITING)
    // ============================================================
    writing: [
        {
            id: "w1",
            question: "Which sentence uses the correct form of the verb?",
            options: [
                "She has went to the store.",
                "She has gone to the store.",
                "She have went to the store.",
                "She have gone to the store."
            ],
            correct: 1,
            explanation: "Past participle of 'go' is 'gone.' Present perfect uses 'has' + past participle.",
            difficulty: 2,
            category: "grammar"
        },
        {
            id: "w2",
            question: "Select the option that correctly joins the clauses: 'The test was difficult. Everyone passed it.'",
            options: [
                "The test was difficult, everyone passed it.",
                "The test was difficult; everyone passed it.",
                "The test was difficult everyone passed it.",
                "The test was difficult, and everyone passed it."
            ],
            correct: 1,
            explanation: "A semicolon correctly joins two independent clauses without a conjunction.",
            difficulty: 2,
            category: "grammar"
        },
        {
            id: "w3",
            question: "Which sentence contains a misplaced modifier?",
            options: [
                "The girl walked her dog wearing a red scarf.",
                "Walking her dog, the girl wore a red scarf.",
                "The girl wearing a red scarf walked her dog.",
                "She wore a red scarf while walking her dog."
            ],
            correct: 0,
            explanation: "'Wearing a red scarf' is intended to describe the girl but appears to describe the dog.",
            difficulty: 3,
            category: "grammar"
        },
        {
            id: "w4",
            question: "Which of the following is the most formal way to begin a letter to a professor?",
            options: [
                "Hey Professor,",
                "Hi Professor,",
                "Dear Professor Smith,",
                "To whom it may concern,"
            ],
            correct: 2,
            explanation: "'Dear Professor Smith' is the appropriate formal salutation for academic correspondence.",
            difficulty: 2,
            category: "writing"
        }
    ]
};

// ============================================================
// GIẢI THÍCH: Hàm kiểm tra và khôi phục dữ liệu
// ============================================================
function restoreSATQuestionsData() {
    const fresh = SAT_QUESTIONS_DATA;
    try {
        localStorage.setItem('satQuestionsData', JSON.stringify(fresh));
    } catch (e) {
        console.warn('Không thể lưu dữ liệu câu hỏi vào localStorage:', e);
    }
    return fresh;
}

// ============================================================
// GIẢI THÍCH: Hàm lấy dữ liệu câu hỏi
// ============================================================
function getSATQuestions() {
    return SAT_QUESTIONS_DATA;
}

// ============================================================
// GIẢI THÍCH: Hàm kiểm tra dữ liệu và tạo mới nếu cần
// ============================================================
function ensureSATQuestionsData() {
    const data = restoreSATQuestionsData();
    
    // KIỂM TRA: Đảm bảo dữ liệu có đủ các mảng
    if (!data.math) data.math = [];
    if (!data.reading) data.reading = [];
    if (!data.writing) data.writing = [];
    
    // KIỂM TRA: Đảm bảo mỗi mảng có ít nhất 1 câu hỏi
    if (data.math.length === 0) {
        console.warn('Không có câu hỏi Math, thêm câu hỏi mặc định');
        data.math.push({
            id: "default-math-1",
            question: "What is 2 + 2?",
            options: ["2", "3", "4", "5"],
            correct: 2,
            explanation: "2 + 2 = 4",
            difficulty: 1,
            category: "basic"
        });
    }
    
    if (data.reading.length === 0) {
        console.warn('Không có câu hỏi Reading, thêm câu hỏi mặc định');
        data.reading.push({
            id: "default-reading-1",
            question: "What is the meaning of 'happy'?",
            options: ["Sad", "Joyful", "Angry", "Tired"],
            correct: 1,
            explanation: "'Joyful' means happy",
            difficulty: 1,
            category: "vocabulary"
        });
    }
    
    if (data.writing.length === 0) {
        console.warn('Không có câu hỏi Writing, thêm câu hỏi mặc định');
        data.writing.push({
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
        });
    }
    
    // Lưu lại dữ liệu đã được đảm bảo
    try {
        localStorage.setItem('satQuestionsData', JSON.stringify(data));
    } catch (e) {
        console.warn('Không thể cập nhật satQuestionsData trong localStorage:', e);
    }
    console.log('Đã đảm bảo dữ liệu:', 
        'Math:', data.math.length,
        'Reading:', data.reading.length,
        'Writing:', data.writing.length);
    
    return data;
}

// ============================================================
// GIẢI THÍCH: Tự động chạy khi file được load
// ============================================================
// Gọi hàm ensure để đảm bảo dữ liệu luôn có sẵn
const SAT_QUESTIONS = ensureSATQuestionsData();

console.log('=== SAT QUESTIONS DATA ĐÃ SẴN SÀNG ===');
console.log('Tổng số câu hỏi:', 
    SAT_QUESTIONS.math.length + 
    SAT_QUESTIONS.reading.length + 
    SAT_QUESTIONS.writing.length
);