/**
 * Industrial Economics • Automated Grading & AI Generation Detector Engine
 * Synchronized 1:1 with Google Apps Script ANSWER_KEY & Rubric (95 / 90 / 85 / 80 / 70 / 50)
 * Midterm Control 2 (Air Astana Group Case) • AlmaU SDTE 2026
 */

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxIeNbeXsyzZhVv1YsnvtND8bBVvrd1HM8uooBE-japa1U3n_TO3e5G-J1uTVpwBot5OQ/exec';
const ACCESS_CODE = "IEBA3MC2";

const ANSWER_KEY = {
    "Кривенко Ника Витальевна": {
        variant: "Вариант 1: Рыночная концентрация HHI и ценовая дискриминация",
        expected: 5062,
        tolerance: 0.05,
        unit: "пунктов HHI",
        keywordsAnalytics: ["66", "25", "9", "2982", "2080", "flyarystan", "концентрац", "монопол", "hhi", "cr3", "маршрут", "лондон", "астана"],
        keywordsReport: ["симулятор", "yield", "cask", "эластичн", "загрузк", "lf", "выручк", "тариф", "спрос", "маржа", "безубыточн", "bep", "дифференциац", "fsc", "lcc"]
    },
    "Қабдолда Камилла Болатқызы": {
        variant: "Вариант 2: Эффект масштаба, флот и бенчмарк с US Big 3",
        expected: 162.8,
        tolerance: 0.05,
        unit: "$ млн (операционная прибыль TR − TC)",
        keywordsAnalytics: ["62", "992", "1056", "1009", "16", "17", "58.3", "59.1", "59.07", "54.6", "1.454", "delta", "united", "american", "масштаб", "флот", "cask", "6.20"],
        keywordsReport: ["симулятор", "fsc", "lcc", "flyarystan", "флот", "84", "2029", "cask", "маржа", "маржинальност", "масштаб", "двухбрендов", "дифференциац"]
    },
    "Макульбекова Жасмин": {
        variant: "Вариант 3: Ценовая эластичность спроса и точка безубыточности (BEP)",
        expected: 84.6,
        tolerance: 0.05,
        unit: "% (BEP Load Factor)",
        keywordsAnalytics: ["82.7", "82.0", "82.2", "83.6", "rpk", "ask", "yield", "демпинг", "delta", "united", "american", "загрузк", "plf"],
        keywordsReport: ["симулятор", "эластичн", "bep", "безубыточн", "порог", "запас", "тариф", "yield", "загрузк", "переменн", "постоянн", "издержк"]
    },
    "Махсед Дәулет Махмудович": {
        variant: "Вариант 4: Операционный рычаг, леверидж и шок издержек CASK",
        expected: -13.8,
        tolerance: 0.05,
        unit: "$ млн (прибыль / убыток TR − TC)",
        keywordsAnalytics: ["1.9", "1.8", "4.9", "2.4", "2.2", "247.3", "321.2", "19.1", "22.1", "леверидж", "долг", "ebitdar", "american", "delta", "30.7"],
        keywordsReport: ["симулятор", "cask", "шок", "прибыл", "убыт", "маржа", "переменн", "постоянн", "рычаг", "издержк", "топлив", "загрузк", "хедж", "устойчив"]
    },
    "Тян Кирилл Михайлович": {
        variant: "Вариант 5: Спред RASK–CASK и шок двигателей Pratt & Whitney",
        expected: 1325,
        tolerance: 0.05,
        unit: "$ млн (ожидаемая выручка TR)",
        keywordsAnalytics: ["7.45", "7.15", "7.30", "7.01", "0.30", "0.29", "pratt", "whitney", "pw1100g", "21.1", "2.7", "19.8", "международн", "rpk", "спред"],
        keywordsReport: ["симулятор", "ask", "международн", "12.8", "ebitdar", "безубыточн", "bep", "cask", "флот", "издержк", "просто", "выручк"]
    }
};

function countWords(text) {
    if (!text) return 0;
    return text.trim().split(/\s+/).filter(Boolean).length;
}

function detectAIGeneration(text, keywords) {
    if (!text) return { isAI: false, reason: "", riskPercent: 0 };
    const lower = text.toLowerCase();

    const aiPhrases = [
        "в заключение стоит отметить",
        "таким образом, можно сделать вывод",
        "подводя итог вышесказанному",
        "играет ключевую роль в обеспечении",
        "в современных экономических реалиях",
        "демонстрирует высокую устойчивость и адаптивность",
        "комплексный анализ позволяет утверждать",
        "является важнейшим фактором конкурентоспособности",
        "in conclusion, it is worth noting",
        "furthermore, it is essential to highlight",
        "plays a pivotal role in",
        "delve into",
        "underscore the importance",
        "testament to its resilience"
    ];

    let phraseHits = 0;
    for (let i = 0; i < aiPhrases.length; i++) {
        if (lower.indexOf(aiPhrases[i]) !== -1) phraseHits++;
    }

    let factHits = 0;
    for (let j = 0; j < keywords.length; j++) {
        if (lower.indexOf(keywords[j].toLowerCase()) !== -1) factHits++;
    }

    if (phraseHits >= 2 || (phraseHits >= 1 && factHits <= 1)) {
        return {
            isAI: true,
            riskPercent: 85,
            reason: "Обнаружены шаблонные фразы ИИ и слабая опора на цифры дашборда"
        };
    }

    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.split(/\s+/).length >= 4);
    if (sentences.length >= 5) {
        const lengths = sentences.map(s => s.split(/\s+/).length);
        const mean = lengths.reduce((a, b) => a + b, 0) / lengths.length;
        const variance = lengths.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / lengths.length;
        const stdDev = Math.sqrt(variance);
        if (stdDev < 2.3 && factHits <= 2) {
            return {
                isAI: true,
                riskPercent: 75,
                reason: "Аномально ровный ритм предложений (стиль LLM) без привязки к цифрам"
            };
        }
    }

    const cleanRisk = Math.max(5, Math.min(30, 28 - factHits * 3));
    return { isAI: false, riskPercent: cleanRisk, reason: `Подтверждено ${factHits} маркеров кейса` };
}

function evaluateTextQuality(text, minWords, keywords) {
    const words = countWords(text);
    if (words < minWords) return false;
    const lower = text.toLowerCase();
    let hits = 0;
    for (let i = 0; i < keywords.length; i++) {
        if (lower.indexOf(keywords[i].toLowerCase()) !== -1) hits++;
    }
    return hits >= 3;
}

// ==========================================
// 1. TOKEN COMPILATION & APPS SCRIPT SUBMISSION
// ==========================================
let isExamSubmitted = false;

function compileFinalToken() {
    if (typeof currentStudentIdx === 'undefined' || currentStudentIdx === -1) {
        notify("Please select your name first!", true);
        return;
    }

    const studentName = STUDENTS_LIST[currentStudentIdx];
    const key = ANSWER_KEY[studentName];

    const analyticsText = (document.getElementById('case-analytics-essay')?.value || '').trim();
    const calcInputRaw = (document.getElementById('case-calc-input')?.value || '').trim();
    const briefText = (document.getElementById('case-brief-essay')?.value || '').trim();
    const simState = typeof getLiveAirAstanaSimulatorData === 'function' ? getLiveAirAstanaSimulatorData() : {};

    if (!analyticsText && !briefText && !calcInputRaw) {
        notify("Please complete your case answers before submitting!", true);
        return;
    }

    const analyticsWords = countWords(analyticsText);
    const reportWords = countWords(briefText);

    const calcRaw = calcInputRaw
        .replace(/[\u2212\u2013\u2014]/g, "-")
        .replace(",", ".")
        .replace(/[^0-9.\-]/g, "");
    const calcVal = parseFloat(calcRaw);

    // 1. Проверка расчёта (±5%)
    let calcPassed = false;
    let calcStatus = "Неверно / не введено число";
    if (!isNaN(calcVal)) {
        const diffRatio = Math.abs(calcVal - key.expected) / Math.abs(key.expected);
        if (diffRatio <= key.tolerance) {
            calcPassed = true;
            calcStatus = "Верно (введено: " + calcVal + ", откл. " + (diffRatio * 100).toFixed(1) + "%)";
        } else {
            calcStatus = "Ошибка: вне ±5% (введено: " + calcVal + ", эталон: " + key.expected + ")";
        }
    }

    // 2. Проверка на ИИ-генерацию
    const aiCheck1 = detectAIGeneration(analyticsText, key.keywordsAnalytics);
    const aiCheck2 = detectAIGeneration(briefText, key.keywordsReport);
    const isAISuspected = aiCheck1.isAI || aiCheck2.isAI;

    // 3. Оценка качества двух текстовых блоков
    const part1Ok = evaluateTextQuality(analyticsText, 70, key.keywordsAnalytics);
    const part2Ok = evaluateTextQuality(briefText, 100, key.keywordsReport);

    // 4. Расчёт итогового балла строго по шкале (95 / 90 / 85 / 80 / 70 / 50)
    let score = 70;
    let statusNote = "";

    if (isAISuspected) {
        score = 50;
        statusNote = "50 баллов — ПОДОЗРЕНИЕ НА ИИ (" + (aiCheck1.reason || aiCheck2.reason) + ")";
    } else if (calcPassed && part1Ok && part2Ok) {
        score = 95;
        statusNote = "95 баллов — Обе аналитики верны + расчёт в допуске ±5%";
    } else if (calcPassed && (part1Ok || part2Ok)) {
        score = 90;
        statusNote = "90 баллов — Расчёт верен + одна аналитика верна, вторая неполная";
    } else if (!calcPassed && part1Ok && part2Ok) {
        score = 85;
        statusNote = "85 баллов — Расчёт неверен, но обе аналитики верны";
    } else if (!calcPassed && (part1Ok || part2Ok)) {
        score = 80;
        statusNote = "80 баллов — Расчёт неверен + только одна аналитика верна";
    } else {
        score = 70;
        statusNote = "70 баллов — Текст написан самостоятельно, но аналитика и расчёт неверны";
    }

    if (analyticsWords < 70 || reportWords < 100) {
        statusNote += " [Недобор слов: " + analyticsWords + "/70 и " + reportWords + "/100]";
    }

    const aiRiskPercent = Math.max(aiCheck1.riskPercent, aiCheck2.riskPercent);
    const switchesCount = typeof tabSwitches !== 'undefined' ? tabSwitches : 0;
    const pastesCount = typeof pasteEvents !== 'undefined' ? pasteEvents : 0;

    const payload = {
        v: 2,
        course: "IE_MC2",
        student: studentName,
        variant: currentStudentIdx + 1,
        score: score,
        statusNote: statusNote,
        calcVal: calcInputRaw,
        calcStatus: calcStatus,
        analytics: analyticsText,
        brief: briefText,
        sim: simState,
        aiRisk: aiRiskPercent,
        switches: switchesCount,
        pastes: pastesCount,
        ts: new Date().toISOString()
    };

    const encodedToken = "IEMC2-" + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));

    // Update UI Passport Block
    const passportBlock = document.getElementById('passport-block');
    if (passportBlock) passportBlock.classList.remove('hidden');

    document.getElementById('p-student').innerText = studentName;
    document.getElementById('p-variant').innerText = key.variant;
    document.getElementById('p-time').innerText = new Date().toLocaleTimeString();
    document.getElementById('p-token').innerText = encodedToken;

    // Отправка в Google Apps Script (защита от повторного спама)
    if (!isExamSubmitted) {
        isExamSubmitted = true;
        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                action: 'submit',
                code: ACCESS_CODE,
                student: studentName,
                variant: key.variant,
                score: score,
                statusNote: statusNote,
                calcStatus: calcStatus,
                aiRisk: aiRiskPercent,
                analytics: analyticsText,
                calculation: calcInputRaw,
                report: briefText,
                switches: switchesCount,
                pastes: pastesCount,
                lang: typeof currentLang !== 'undefined' ? currentLang : 'ru'
            })
        }).catch(err => console.warn("Gradebook transmission note:", err));

        notify("Ответы отправлены в ведомость РК 2 и сформирован токен!");
    } else {
        notify("Токен обновлён (повторная отправка в таблицу заблокирована).");
    }
}

// ==========================================
// 2. PROFESSOR TOKEN DECRYPTOR & AUDIT PANEL
// ==========================================
function decryptAndScoreToken() {
    const raw = (document.getElementById('prof-token-input')?.value || '').trim();
    if (!raw.startsWith("IEMC2-")) {
        notify("Неверный формат токена! Должен начинаться с IEMC2-", true);
        return;
    }

    try {
        const b64 = raw.replace("IEMC2-", "");
        const jsonStr = decodeURIComponent(escape(atob(b64)));
        const data = JSON.parse(jsonStr);

        document.getElementById('grade-panel-output').classList.remove('hidden');
        document.getElementById('dec-student').innerText = data.student || "Unknown";
        document.getElementById('dec-variant').innerText = `Variant #${data.variant || '?'}`;
        document.getElementById('dec-score').innerText = `${data.score || 0} / 95 баллов`;
        document.getElementById('dec-calc').innerText = data.calcStatus || data.calcVal || "N/A";
        document.getElementById('dec-analytics').innerText = data.analytics || "(Пусто)";
        document.getElementById('dec-brief').innerText = data.brief || "(Пусто)";

        const key = ANSWER_KEY[data.student];
        let aiDetails = data.statusNote || "";
        let isAI = data.score === 50;

        if (key) {
            const c1 = detectAIGeneration(data.analytics || "", key.keywordsAnalytics);
            const c2 = detectAIGeneration(data.brief || "", key.keywordsReport);
            isAI = c1.isAI || c2.isAI;
            if (isAI) aiDetails = c1.reason || c2.reason;
        }

        const badge = document.getElementById('ai-score-badge');
        if (isAI) {
            badge.innerText = `HIGH AI RISK (50 баллов)`;
            badge.className = "px-2 py-0.5 rounded text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40";
        } else {
            badge.innerText = `AUTHENTIC (${data.aiRisk || 15}% риск)`;
            badge.className = "px-2 py-0.5 rounded text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40";
        }

        const detailsBox = document.getElementById('ai-analysis-details');
        detailsBox.innerHTML =
            `<div>• Вердикт ведомости: <span class="text-white font-bold">${data.statusNote || aiDetails}</span></div>` +
            `<div class="text-amber-300 pt-1">• Анти-читинг: переключений вкладок = ${data.switches ?? 0}, вставок (Paste) = ${data.pastes ?? 0}</div>` +
            `<div class="text-indigo-300 pt-1">• Симулятор (снимок при отправке): Yield=${data.sim?.yieldVal || 'N/A'}, CASK=${data.sim?.caskVal || 'N/A'}, TR=${data.sim?.trRes || 'N/A'}, Profit=${data.sim?.profitRes || 'N/A'}</div>`;

        notify("Токен студента расшифрован и сверен по ключам РК 2!");
    } catch (e) {
        console.error(e);
        notify("Ошибка расшифровки токена! Проверьте, что строка скопирована полностью.", true);
    }
}
