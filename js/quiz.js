const questions = [
    {
        text: "کسب و کار شما در کدام دسته قرار می‌گیرد؟",
        options: [
            "فروشگاهی / خرده‌فروشی",
            "خدماتی (آرایشگاه، تعمیرات و...)",
            "فنی و مهندسی",
            "تولیدی و کارگاهی"
        ]
    },
    {
        text: "آیا در حال حاضر لیستی از مشتریان خود دارید؟ (شماره تماس یا سابقه خرید)",
        options: [
            "بله، در نرم‌افزار یا اکسل دارم",
            "بله، در دفترچه یادداشت می‌کنم",
            "خیر، لیستی ندارم"
        ]
    },
    {
        text: "بزرگترین چالش فعلی شما چیست؟",
        options: [
            "وقت کم می‌آورم (نیاز به اتوماسیون)",
            "فروش کم است (نیاز به بازاریابی)",
            "هزینه‌ها بالاست (نیاز به بهینه‌سازی)",
            "رقبا قوی‌تر هستند"
        ]
    },
    {
        text: "چقدر با ابزارهای دیجیتال (مثل اینستاگرام یا نرم‌افزارهای حسابداری) راحت هستید؟",
        options: [
            "خیلی زیاد، هر روز استفاده می‌کنم",
            "متوسط، کارهای معمولی را انجام می‌دهم",
            "کم، ترجیح می‌دهم سنتی کار کنم"
        ]
    },
    {
        text: "تعداد پرسنل کسب و کار شما چند نفر است؟",
        options: [
            "من تنها هستم (فریلنسر/خویش‌فرما)",
            "۲ تا ۵ نفر",
            "۶ تا ۲۰ نفر",
            "بیش از ۲۰ نفر"
        ]
    },
    {
        text: "آیا وب‌سایت فعال دارید؟",
        options: [
            "بله، فروش آنلاین هم دارم",
            "بله، اما فقط برای معرفی (شرکتی)",
            "خیر، فقط اینستاگرام دارم",
            "خیر، هیچ فعالیت آنلاینی ندارم"
        ]
    },
    {
        text: "مهم‌ترین هدف شما برای یک سال آینده چیست؟",
        options: [
            "دو برابر کردن درآمد",
            "کاهش ساعت کاری و استراحت بیشتر",
            "شعبه زدن و گسترش فیزیکی",
            "صادرات و بازار بین‌المللی"
        ]
    }
];

let currentQuestion = 0;
const answers = [];

function startQuiz() {
    document.getElementById('quiz-intro').classList.remove('active');
    renderQuestion();
}

function renderQuestion() {
    const container = document.getElementById('question-container');
    container.innerHTML = '';

    if (currentQuestion >= questions.length) {
        showResult();
        return;
    }

    const q = questions[currentQuestion];

    // Update Progress
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progress').style.width = `${progress}%`;

    const qDiv = document.createElement('div');
    qDiv.className = 'question active';
    qDiv.innerHTML = `
        <h3 style="margin-bottom: 1.5rem;">${q.text}</h3>
        <div class="options">
            ${q.options.map((opt, index) => `
                <button class="option-btn" onclick="selectOption('${opt}')">${opt}</button>
            `).join('')}
        </div>
    `;

    container.appendChild(qDiv);
}

function selectOption(option) {
    answers.push(option);
    currentQuestion++;

    // Smooth transition
    const current = document.querySelector('.question.active');
    current.style.opacity = '0';

    setTimeout(() => {
        renderQuestion();
    }, 300);
}

function showResult() {
    document.getElementById('question-container').innerHTML = '';
    document.getElementById('quiz-result').classList.add('active');
    document.getElementById('progress').style.width = '100%';

    // Simple Logic for Result Text
    // Advanced Logic for Detailed Result
    const industry = answers[0];
    const customerList = answers[1];
    const challenge = answers[2];
    const digitalComfort = answers[3];
    const teamSize = answers[4];
    const website = answers[5];
    const goal = answers[6];

    // 1. Calculate Readiness Score (0-100)
    let score = 0;
    if (customerList.includes("نرم‌افزار")) score += 20;
    if (customerList.includes("دفترچه")) score += 10;

    if (digitalComfort.includes("زیاد")) score += 30;
    if (digitalComfort.includes("متوسط")) score += 15;

    if (website.includes("فروش آنلاین")) score += 30;
    if (website.includes("شرکتی")) score += 15;

    if (teamSize.includes("بیش از")) score += 20; // Enterprise scale potential
    else score += 10; // SMEs agility

    // Cap score purely for visual
    if (score > 100) score = 100;
    if (score < 20) score = 20; // Minimum confidence

    // 2. Generate Action Plan
    let recommendation = "";
    if (goal.includes("درآمد")) {
        recommendation = "تمرکز شما باید روی **بازاریابی خودکار** و **تبدیل بازدیدکننده به خریدار** باشد.";
    } else if (goal.includes("استراحت")) {
        recommendation = "اولویت شما **سیستم‌سازی** و سپردن کارهای تکراری به هوش مصنوعی است.";
    } else if (goal.includes("شعبه")) {
        recommendation = "شما نیاز به **استانداردسازی فرآیندها** با ابزارهای مدیریت پروژه هوشمند دارید.";
    } else {
        recommendation = "ورود به بازارهای جدید نیازمند **تحلیل داده‌های کلان** و شناخت رفتار مشتریان جهانی است.";
    }

    // 3. Specific Tool Suggestion
    let toolTip = "";
    if (challenge.includes("وقت")) toolTip = "ابزارهای RPA (اتوماسیون رباتیک) برای انجام خودکار امور اداری.";
    if (challenge.includes("فروش")) toolTip = "چت‌بات‌های هوشمند برای پاسخگویی ۲۴ ساعته و فروش در خواب.";
    if (challenge.includes("هزینه")) toolTip = "هوش مصنوعی پیش‌بینی تقاضا برای کاهش ضایعات و انبارگردانی بهینه.";
    if (challenge.includes("رقبا")) toolTip = "تولید محتوای خلاقانه با AI برای دیده شدن متمایز در شبکه‌های اجتماعی.";

    // Constructing the HTML Report
    const reportHTML = `
        <div style="background: #f3f4f6; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem; text-align: right;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; border-bottom: 1px solid #d1d5db; padding-bottom: 1rem;">
                <div>
                    <h4 style="margin: 0; color: #374151;">امتیاز هوشمندی شما</h4>
                    <span style="font-size: 0.9rem; color: #6b7280;">پتانسیل پذیرش AI</span>
                </div>
                <div style="width: 60px; height: 60px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 4px solid var(--color-primary); color: var(--color-primary); font-weight: bold; font-size: 1.2rem;">
                    ${score}%
                </div>
            </div>
            
            <h4 style="margin-bottom: 0.5rem; color: var(--color-primary);"><i class="ri-lightbulb-flash-line" style="vertical-align: middle;"></i> استراتژی پیشنهادی:</h4>
            <p style="margin-bottom: 1.5rem; line-height: 1.6;">${recommendation}</p>

            <h4 style="margin-bottom: 0.5rem; color: var(--color-primary);"><i class="ri-tools-line" style="vertical-align: middle;"></i> راهکار فنی:</h4>
            <p style="margin-bottom: 0; line-height: 1.6;">${toolTip}</p>
        </div>
    `;

    document.getElementById('result-text').innerHTML = reportHTML;

    // Handle Form
    const form = document.getElementById('lead-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('اطلاعات شما ثبت شد! مشاوران ما به زودی با راهکار اختصاصی تماس می‌گیرند.');
        // Here you would typically send data to backend
    });
}
