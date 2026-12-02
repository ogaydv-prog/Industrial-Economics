/**
 * Industrial Economics • Case Study Module (Air Astana Group vs US Majors)
 * Synchronized 1:1 with Simulator Math & Google Apps Script ANSWER_KEY • AlmaU SDTE 2026 • Midterm Control 2
 *//**
 * Industrial Economics • Case Study Module (Air Astana Group vs US Majors)
 * Synchronized 1:1 with Simulator Math & Google Apps Script ANSWER_KEY • AlmaU SDTI 2026 • Midterm Control 2
 */

const STUDENTS_LIST = [
    "Кривенко Ника Витальевна",
    "Қабдолда Камилла Болатқызы",
    "Макульбекова Жасмин",
    "Махсед Дәулет Махмудович",
    "Тян Кирилл Михайлович"
];

const CASE_STUDENTS_DATA = [
    {
        name: "Кривенко Ника Витальевна",
        focusTab: "macro",
        focusTitleEn: "Variant 1: Market Concentration (HHI, CR3) & Multi-Brand Price Discrimination",
        focusTitleRu: "Вариант 1: Рыночная концентрация HHI и ценовая дискриминация",
        presetParams: { yield: 7.58, elast: -0.65, cask: 6.20, varShare: 15 },
        expectedCalc: 5062,
        calcUnitEn: "HHI points (KZ domestic seat capacity)",
        calcUnitRu: "пунктов HHI (внутренний рынок кресел РК)",
        analyticsPromptEn: "Using Tab 0 and Tab 3 (Chart 1), audit Air Astana Group's market power. Explain why calculating HHI separately by brand (40%, 26%, 25%, 9%) distorts concentration compared to group-level aggregation (66%, 25%, 9%), and how shifting from national seat shares to specific city-pair routes (e.g., Almaty–Astana vs. Almaty–London) alters effective market power (min 70 words).",
        analyticsPromptRu: "На основе данных Вкладки 0 и Вкладки 3 (диаграмма 1) проведите аудит рыночной власти Air Astana Group. Объясните, почему формальный расчёт индекса HHI по отдельным брендам (40%, 26%, 25%, 9%) даёт искажённую оценку концентрации по сравнению с расчётом по единому бенефициару (66%, 25%, 9%), и как переход от национального рынка к конкретным маршрутам (city-pairs, например Алматы–Астана и Алматы–Лондон) меняет рыночную власть группы (минимум 70 слов).",
        simPromptEn: "Based on Tab 0 and Tab 3 (Chart 1), verify and enter the true group-level Herfindahl-Hirschman Index (HHI) for Kazakhstan's domestic airline seat market (Air Astana Group 66%, SCAT 25%, Qazaq Air & others 9%) in points (±5% tolerance):",
        simPromptRu: "На основе данных Вкладки 0 и Вкладки 3 (диаграмма 1) рассчитайте и введите корректный групповой индекс Херфиндаля–Хиршмана (HHI) для внутреннего рынка авиаперевозок РК (Air Astana Group 66%, SCAT 25%, Qazaq Air и др. 9%) в пунктах (допуск ±5%):",
        reportPromptEn: "Write a final analytical report for management (min 100 words). Use Tab 4 (Unit Economics Simulator: Yield, CASK, elasticity, Load Factor, BEP) to contrast the revenue/margin impact of aggressive price cutting against vertical product differentiation (separating FSC and LCC tiers).",
        reportPromptRu: "Сформулируйте итоговый аналитический отчёт для руководства (минимум 100 слов). Используя Вкладку 4 («Симулятор Юнит-Экономики»: Yield, CASK, эластичность, загрузка LF, порог BEP), сопоставьте эффект агрессивного снижения тарифов со стратегией вертикальной дифференциации (разделение сегментов FSC и LCC)."
    },
    {
        name: "Қабдолда Камилла Болатқызы",
        focusTab: "audit2025",
        focusTitleEn: "Variant 2: RASK–CASK Spread & Pratt & Whitney Engine Shock",
        focusTitleRu: "Вариант 2: Спред RASK–CASK и шок двигателей Pratt & Whitney",
        presetParams: { yield: 7.58, elast: -0.65, cask: 6.20, varShare: 15 },
        expectedCalc: 1325,
        calcUnitEn: "$ mln (Expected Revenue TR at 6.60¢ Yield & 7.15¢ CASK)",
        calcUnitRu: "$ млн (ожидаемая выручка TR при Yield 6.60¢ и CASK 7.15¢)",
        analyticsPromptEn: "Analyze Air Astana Group's trajectory across FY 2025 → Q1 2026 → 9M 2026 using Tab 1 and Tab 3 (Charts 3, 4, 9). Explain what drove the Q1 2026 CASK spike (+19.8% YoY to 7.30¢ vs 7.01¢ RASK) and -$21.1m PAT loss (Pratt & Whitney PW1100G inspections), and how management restored a positive RASK–CASK spread (+0.30¢: 7.45¢ vs 7.15¢) and narrowed the loss to -$2.7m by 9M 2026 (min 70 words).",
        analyticsPromptRu: "Проанализируйте динамику Air Astana Group за период FY 2025 → Q1 2026 → 9M 2026 по данным Вкладки 1 и Вкладки 3 (графики 3, 4, 9). Раскройте причину скачка CASK (+19.8% г/г до 7.30¢ при RASK 7.01¢) и убытка PAT −$21.1 млн в Q1 2026 (инспекции двигателей Pratt & Whitney PW1100G), а также объясните, за счёт чего группа восстановила спред (+0.30¢: 7.45¢ против 7.15¢) и сократила убыток до −$2.7 млн в 9M 2026 (минимум 70 слов).",
        simPromptEn: "Open Tab 4 (Unit Economics Simulator). Simulate a cost-pressure & fare-dilution scenario: set Average Yield = 6.60¢, Elasticity (ε) = -0.80, Total CASK = 7.15¢ (9M 2026 actual), Variable Share = 15%. Enter the Expected Total Revenue (TR) in $ millions (±5% tolerance):",
        simPromptRu: "Перейдите во Вкладку 4 («Симулятор Юнит-Экономики»). Смоделируйте сценарий роста себестоимости и снижения тарифа: установите Yield = 6.60¢, Эластичность (ε) = −0.80, Полный CASK = 7.15¢ (уровень 9M 2026), Переменная доля = 15%. Зафиксируйте Ожидаемую Выручку (TR) в $ млн (допуск ±5%):",
        reportPromptEn: "Write a final business analyst report (min 100 words). Evaluate how reallocating ASK capacity toward international markets (+12.8% RPK), EBITDAR resilience, and breakeven management (BEP) offset CASK inflation and fleet grounding costs.",
        reportPromptRu: "Подготовьте итоговый отчёт бизнес-аналитика (минимум 100 слов). Оцените, как перераспределение провозных ёмкостей (ASK) на международные направления (+12.8% RPK), устойчивость EBITDAR и контроль порога безубыточности (BEP) позволили нивелировать рост издержек и простои флота."
    },
    {
        name: "Макульбекова Жасмин",
        focusTab: "kase2026",
        focusTitleEn: "Variant 3: Price Elasticity of Demand & Breakeven Load Factor (BEP)",
        focusTitleRu: "Вариант 3: Ценовая эластичность спроса и точка безубыточности (BEP)",
        presetParams: { yield: 7.58, elast: -0.65, cask: 6.20, varShare: 15 },
        expectedCalc: 84.6,
        calcUnitEn: "% (BEP Load Factor)",
        calcUnitRu: "% (BEP Load Factor)",
        analyticsPromptEn: "Using Tab 1 (Card 4), Tab 2, and Tab 3 (Chart 5), compare the Passenger Load Factor (PLF = RPK / ASK × 100%) of Air Astana Group (82.7%) against US Majors Delta (82.0%), United (82.2%), and American (83.6%). Explain why ~82–83% PLF represents an industry sweet spot whereas chasing 95% via discounting destroys Yield and profitability (min 70 words).",
        analyticsPromptRu: "Используя данные Вкладки 1 (карточка 4), Вкладки 2 и Вкладки 3 (диаграмма 5), проведите сравнительный анализ коэффициента загрузки кресел (PLF = RPK / ASK × 100%) у Air Astana Group (82.7%) и американских гигантов Delta (82.0%), United (82.2%) и American (83.6%). Объясните, почему в авиаиндустрии загрузка около 82–83% является оптимальной, а погоня за 95% через демпинг разрушает Yield и прибыль (минимум 70 слов).",
        simPromptEn: "Open Tab 4 (Unit Economics Simulator). Set: Average Yield = 7.10¢, Price Elasticity (ε) = -0.90, Total CASK = 6.20¢, Variable Cost Share = 20%. Enter the resulting Breakeven Load Factor — BEP Load Factor (%) without % sign (±5% tolerance):",
        simPromptRu: "Перейдите во Вкладку 4 («Симулятор Юнит-Экономики»). Задайте параметры: Средний Yield = 7.10¢, Эластичность спроса (ε) = −0.90, Полный CASK = 6.20¢, Переменная доля затрат = 20%. Введите расчётный порог безубыточности — BEP Load Factor (%) без знака % (допуск ±5%):",
        reportPromptEn: "Write an analytical conclusion for the Chief Commercial Officer (min 100 words). Using the safety margin between Actual LF and BEP LF from your simulation (accounting for fixed vs. variable costs), explain how price elasticity constrains passing cost increases onto passengers.",
        reportPromptRu: "Составьте аналитическое заключение для коммерческого директора (минимум 100 слов). На основе результатов симуляции (запас прочности между фактическим LF и порогом BEP с учётом постоянных и переменных издержек) объясните, как ценовая эластичность спроса ограничивает перенос роста затрат в тариф."
    },
    {
        name: "Махсед Дәулет Махмудович",
        focusTab: "benchmark",
        focusTitleEn: "Variant 4: Operating Leverage, Financial Leverage & CASK Cost Shock",
        focusTitleRu: "Вариант 4: Операционный рычаг, леверидж и шок издержек CASK",
        presetParams: { yield: 7.58, elast: -0.65, cask: 6.20, varShare: 15 },
        expectedCalc: -13.8,
        calcUnitEn: "$ mln (Operating Profit / Loss TR − TC)",
        calcUnitRu: "$ млн (прибыль / убыток TR − TC)",
        analyticsPromptEn: "Using Tab 2 and Tab 3 (Charts 6 & 8), compare Air Astana Group's financial resilience (9M 2026 EBITDAR $247.3m, 19.1% margin; FY25 $321.2m, 22.1%; Net Debt / EBITDAR = 1.9× vs 1.8×) against Delta (2.4×), United (2.2×), and American Airlines (4.9× on $30.7B net debt). Explain why aviation uses EBITDAR and why American's leverage creates severe vulnerability (min 70 words).",
        analyticsPromptRu: "На базе Вкладки 2 и Вкладки 3 (графики 6 и 8) сравните финансовую устойчивость Air Astana Group (EBITDAR $247.3 млн, маржа 19.1% в 9M 2026 и $321.2 млн, 22.1% в FY25; Net Debt / EBITDAR = 1.9× против 1.8×) с показателями Delta (2.4×), United (2.2×) и American Airlines (4.9× при чистом долге $30.7 млрд). Объясните смысл показателя EBITDAR и опасность высокого долга American (минимум 70 слов).",
        simPromptEn: "Open Tab 4 (Unit Economics Simulator). Keep Yield = 7.58¢, Elasticity (ε) = -0.65, and Variable Cost Share = 15%, but simulate fuel/MRO inflation by setting Total CASK = 6.50¢. Enter the resulting Operating Profit/Loss (TR − TC) in $ millions (include minus sign if negative, ±5% tolerance):",
        simPromptRu: "Перейдите во Вкладку 4 («Симулятор Юнит-Экономики»). Оставьте базовый тариф Yield = 7.58¢, Эластичность (ε) = −0.65 и Переменную долю = 15%, но смоделируйте удорожание топлива и ТО: установите Полный CASK = 6.50¢. Какой станет Прибыль/Убыток (TR − TC) в $ млн (если убыток — укажите со знаком минус, допуск ±5%):",
        reportPromptEn: "Write a final report for the Investment Committee (min 100 words). Quantify the aviation operating leverage effect shown by your simulation (why a CASK shock sharply compresses profit and margin given high fixed costs) and evaluate fuel hedging and balance-sheet buffers.",
        reportPromptRu: "Напишите итоговый отчёт для инвестиционного комитета (минимум 100 слов). Продемонстрируйте на цифрах симуляции эффект высокого операционного рычага в авиации (почему шок CASK из-за высокой доли постоянных издержек резко сжимает прибыль и маржу) и оцените роль хеджирования топлива и устойчивости баланса."
    },
    {
        name: "Тян Кирилл Михайлович",
        focusTab: "benchmark",
        focusTitleEn: "Variant 5: Economies of Scale, Fleet Size & US Big 3 Benchmark",
        focusTitleRu: "Вариант 5: Эффект масштаба, флот и бенчмарк с US Big 3",
        presetParams: { yield: 7.58, elast: -0.65, cask: 6.20, varShare: 15 },
        expectedCalc: 162.8,
        calcUnitEn: "$ mln (Operating Profit TR − TC)",
        calcUnitRu: "$ млн (операционная прибыль TR − TC)",
        analyticsPromptEn: "Using Tab 2 and Tab 3 (Charts 2, 7, 10), compare Air Astana Group ($1.45B revenue, 61 aircraft, RASK 7.42¢ vs CASK 6.20¢) with US Majors Delta ($63.4B, ~990 aircraft), United ($59.1B, ~1,040 aircraft), and American ($54.6B, ~1,000 aircraft). Explain why Air Astana maintains a strong CASK cost advantage despite 35–40× smaller scale, and where US giants gain network/hub economies of density (min 70 words).",
        analyticsPromptRu: "На основе данных Вкладки 2 и Вкладки 3 (графики 2, 7, 10) сравните Air Astana Group (выручка $1.45 млрд, 61 самолёт, RASK 7.42¢ против CASK 6.20¢) с американскими мейджорами Delta ($63.4 млрд, ~990 ВС), United ($59.1 млрд, ~1 040 ВС) и American ($54.6 млрд, ~1 000 ВС). Объясните, почему Air Astana сохраняет преимущество по низкому CASK при масштабе в 35–40 раз меньше, и в чём проявляется эффект плотности хабовой сети у гигантов США (минимум 70 слов).",
        simPromptEn: "Open Tab 4 (Unit Economics Simulator). Simulate international network expansion & premium product upgrade: set Average Yield = 8.10¢, Price Elasticity (ε) = -0.55, Total CASK = 6.20¢, Variable Cost Share = 15%. Enter the resulting Operating Profit (TR − TC) in $ millions (±5% tolerance):",
        simPromptRu: "Перейдите во Вкладку 4 («Симулятор Юнит-Экономики»). Смоделируйте расширение международной маршрутной сети и рост премиального спроса: установите Средний Yield = 8.10¢, Эластичность спроса (ε) = −0.55, Полный CASK = 6.20¢, Переменная доля = 15%. Введите итоговую Операционную прибыль (TR − TC) в $ млн (допуск ±5%):",
        reportPromptEn: "Write a strategic memo to the Board of Directors (min 100 words). Evaluate whether Air Astana Group's dual-brand model (Air Astana FSC + FlyArystan LCC) and fleet modernization (toward 80+ aircraft by 2029) can sustain superior unit margins without eroding CASK.",
        reportPromptRu: "Подготовьте стратегическую записку для Совета директоров (минимум 100 слов). Оцените, способна ли двухбрендовая модель Air Astana Group (Air Astana FSC + FlyArystan LCC) и программа расширения флота (до 80+ самолётов к 2029 г.) удерживать высокую удельную маржинальность без инфляции CASK."
    }
];

function countWords(str) {
    return (str || '').trim().split(/\s+/).filter(Boolean).length;
}

function updateCaseWordCounters() {
    const aEl = document.getElementById('case-analytics-essay');
    const rEl = document.getElementById('case-brief-essay');
    const aCnt = document.getElementById('case-analytics-wc');
    const rCnt = document.getElementById('case-brief-wc');

    if (aEl && aCnt) {
        const n = countWords(aEl.value);
        aCnt.textContent = `${n} / 70`;
        aCnt.className = n >= 70 ? "font-mono text-xs font-bold text-emerald-400" : "font-mono text-xs font-bold text-amber-400";
    }
    if (rEl && rCnt) {
        const n = countWords(rEl.value);
        rCnt.textContent = `${n} / 100`;
        rCnt.className = n >= 100 ? "font-mono text-xs font-bold text-emerald-400" : "font-mono text-xs font-bold text-amber-400";
    }
}

function renderCaseAirAstana(studentIdx, lang = 'ru') {
    const container = document.getElementById('case-container');
    if (!container) return;

    const student = CASE_STUDENTS_DATA[studentIdx] || CASE_STUDENTS_DATA[0];
    const isEn = lang === 'en';

    const title = isEn ? student.focusTitleEn : student.focusTitleRu;
    const p1Prompt = isEn ? student.analyticsPromptEn : student.analyticsPromptRu;
    const p2Prompt = isEn ? student.simPromptEn : student.simPromptRu;
    const p2Unit = isEn ? student.calcUnitEn : student.calcUnitRu;
    const p3Prompt = isEn ? student.reportPromptEn : student.reportPromptRu;

    const labels = isEn ? {
        badge: "INDIVIDUAL VARIANT",
        studentLbl: "Student:",
        simTitle: "Interactive Analytical Dashboard & Unit Economics Simulator (Air Astana Group vs US Majors)",
        simHint: "Switch tabs inside the dashboard below (Tabs 0–4) to inspect data and run your simulation.",
        part1Badge: "PART 1 • EMPIRICAL MARKET & FINANCIAL AUDIT (MIN 70 WORDS)",
        part1Ph: "Write your economic analysis here referencing exact metrics from the dashboard...",
        part2Badge: "PART 2 • QUANTITATIVE CALCULATION / SIMULATOR OUTPUT",
        part2Ph: "Enter numeric result (e.g. 5062 or -13.8)",
        part3Badge: "PART 3 • EXECUTIVE STRATEGIC REPORT (MIN 100 WORDS)",
        part3Ph: "Write your strategic conclusion and policy/management recommendations..."
    } : {
        badge: "ИНДИВИДУАЛЬНЫЙ ВАРИАНТ",
        studentLbl: "Студент:",
        simTitle: "Интерактивный аналитический дашборд и симулятор юнит-экономики (Air Astana Group vs US Majors)",
        simHint: "Переключайте вкладки внутри дашборда (Вкладки 0–4) для анализа данных и проведения расчётов.",
        part1Badge: "ЧАСТЬ 1 • ЭМПИРИЧЕСКИЙ АУДИТ РЫНКА И ФИНАНСОВ (МИНИМУМ 70 СЛОВ)",
        part1Ph: "Введите развёрнутый экономический анализ со ссылкой на точные показатели из дашборда...",
        part2Badge: "ЧАСТЬ 2 • КОЛИЧЕСТВЕННЫЙ РАСЧЁТ / РЕЗУЛЬТАТ СИМУЛЯТОРА",
        part2Ph: "Введите числовой результат (например: 5062 или -13.8)",
        part3Badge: "ЧАСТЬ 3 • ИТОГОВЫЙ УПРАВЛЕНЧЕСКИЙ ОТЧЁТ (МИНИМУМ 100 СЛОВ)",
        part3Ph: "Сформулируйте итоговый аналитический вывод и рекомендации для руководства..."
    };

    const iframeSrc = `airastana_simulator.html?tab=${encodeURIComponent(student.focusTab)}&lang=${encodeURIComponent(lang)}`;

    container.innerHTML = `
        <div class="space-y-6">
            <!-- КАРТОЧКА ВАРИАНТА -->
            <div class="card p-6 border-l-4 border-indigo-500 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="px-2.5 py-1 rounded-lg bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-[11px] font-bold uppercase tracking-wider">
                        ${labels.badge} #${studentIdx + 1}
                    </span>
                    <span class="text-xs text-slate-400">
                        ${labels.studentLbl} <strong class="text-white">${student.name}</strong>
                    </span>
                </div>
                <h2 id="case-variant-title" class="text-lg font-extrabold text-white pt-1">${title}</h2>
            </div>

            <!-- ВСТРОЕННЫЙ ДАШБОРД / СИМУЛЯТОР -->
            <div class="card p-4 space-y-3 border border-slate-800">
                <div class="flex flex-wrap items-center justify-between gap-2 px-1">
                    <div id="case-sim-title" class="text-xs font-bold text-cyan-300 flex items-center gap-2">
                        <i class="fas fa-chart-line"></i> ${labels.simTitle}
                    </div>
                    <div id="case-sim-hint" class="text-[11px] text-slate-400">${labels.simHint}</div>
                </div>
                <div class="w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                    <iframe id="aira-simulator-iframe" src="${iframeSrc}" class="w-full h-[640px] border-0"></iframe>
                </div>
            </div>

            <!-- ЧАСТЬ 1 -->
            <div class="card p-6 space-y-3 border-t-4 border-sky-500">
                <div class="flex items-center justify-between gap-2">
                    <span id="case-p1-badge" class="text-xs font-extrabold text-sky-400 uppercase tracking-wider">${labels.part1Badge}</span>
                    <span id="case-analytics-wc" class="font-mono text-xs font-bold text-amber-400">0 / 70</span>
                </div>
                <p id="case-p1-prompt" class="text-xs text-slate-200 leading-relaxed bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                    ${p1Prompt}
                </p>
                <textarea id="case-analytics-essay" rows="6" oninput="updateCaseWordCounters()"
                    placeholder="${labels.part1Ph}"
                    class="w-full bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-xl p-4 text-xs text-white leading-relaxed outline-none custom-scrollbar"></textarea>
            </div>

            <!-- ЧАСТЬ 2 -->
            <div class="card p-6 space-y-3 border-t-4 border-amber-500">
                <div class="flex items-center justify-between gap-2">
                    <span id="case-p2-badge" class="text-xs font-extrabold text-amber-400 uppercase tracking-wider">${labels.part2Badge}</span>
                    <span id="case-p2-unit" class="text-[11px] font-mono text-slate-400">${p2Unit}</span>
                </div>
                <p id="case-p2-prompt" class="text-xs text-slate-200 leading-relaxed bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                    ${p2Prompt}
                </p>
                <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <input type="text" id="case-calc-input" placeholder="${labels.part2Ph}"
                        class="w-full sm:w-80 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-xl p-3.5 text-sm font-mono font-bold text-amber-300 outline-none">
                    <span id="case-p2-unit-inline" class="text-xs text-slate-400">${p2Unit}</span>
                </div>
            </div>

            <!-- ЧАСТЬ 3 -->
            <div class="card p-6 space-y-3 border-t-4 border-emerald-500">
                <div class="flex items-center justify-between gap-2">
                    <span id="case-p3-badge" class="text-xs font-extrabold text-emerald-400 uppercase tracking-wider">${labels.part3Badge}</span>
                    <span id="case-brief-wc" class="font-mono text-xs font-bold text-amber-400">0 / 100</span>
                </div>
                <p id="case-p3-prompt" class="text-xs text-slate-200 leading-relaxed bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                    ${p3Prompt}
                </p>
                <textarea id="case-brief-essay" rows="7" oninput="updateCaseWordCounters()"
                    placeholder="${labels.part3Ph}"
                    class="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl p-4 text-xs text-white leading-relaxed outline-none custom-scrollbar"></textarea>
            </div>
        </div>
    `;
    updateCaseWordCounters();
}

function updateCaseLanguageOnly(studentIdx, lang = 'ru') {
    const student = CASE_STUDENTS_DATA[studentIdx] || CASE_STUDENTS_DATA[0];
    const isEn = lang === 'en';

    const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    const setHTML = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

    setText('case-variant-title', isEn ? student.focusTitleEn : student.focusTitleRu);
    setHTML('case-sim-title', isEn
        ? '<i class="fas fa-chart-line"></i> Interactive Analytical Dashboard & Unit Economics Simulator (Air Astana Group vs US Majors)'
        : '<i class="fas fa-chart-line"></i> Интерактивный аналитический дашборд и симулятор юнит-экономики (Air Astana Group vs US Majors)');
    setText('case-sim-hint', isEn
        ? 'Switch tabs inside the dashboard below (Tabs 0–4) to inspect data and run your simulation.'
        : 'Переключайте вкладки внутри дашборда (Вкладки 0–4) для анализа данных и проведения расчётов.');

    setText('case-p1-badge', isEn
        ? 'PART 1 • EMPIRICAL MARKET & FINANCIAL AUDIT (MIN 70 WORDS)'
        : 'ЧАСТЬ 1 • ЭМПИРИЧЕСКИЙ АУДИТ РЫНКА И ФИНАНСОВ (МИНИМУМ 70 СЛОВ)');
    setText('case-p1-prompt', isEn ? student.analyticsPromptEn : student.analyticsPromptRu);

    setText('case-p2-badge', isEn
        ? 'PART 2 • QUANTITATIVE CALCULATION / SIMULATOR OUTPUT'
        : 'ЧАСТЬ 2 • КОЛИЧЕСТВЕННЫЙ РАСЧЁТ / РЕЗУЛЬТАТ СИМУЛЯТОРА');
    setText('case-p2-prompt', isEn ? student.simPromptEn : student.simPromptRu);
    const unit = isEn ? student.calcUnitEn : student.calcUnitRu;
    setText('case-p2-unit', unit);
    setText('case-p2-unit-inline', unit);

    setText('case-p3-badge', isEn
        ? 'PART 3 • EXECUTIVE STRATEGIC REPORT (MIN 100 WORDS)'
        : 'ЧАСТЬ 3 • ИТОГОВЫЙ УПРАВЛЕНЧЕСКИЙ ОТЧЁТ (МИНИМУМ 100 СЛОВ)');
    setText('case-p3-prompt', isEn ? student.reportPromptEn : student.reportPromptRu);

    const aEl = document.getElementById('case-analytics-essay');
    const cEl = document.getElementById('case-calc-input');
    const rEl = document.getElementById('case-brief-essay');
    if (aEl) aEl.placeholder = isEn ? 'Write your economic analysis here referencing exact metrics from the dashboard...' : 'Введите развёрнутый экономический анализ со ссылкой на точные показатели из дашборда...';
    if (cEl) cEl.placeholder = isEn ? 'Enter numeric result (e.g. 5062 or -13.8)' : 'Введите числовой результат (например: 5062 или -13.8)';
    if (rEl) rEl.placeholder = isEn ? 'Write your strategic conclusion and policy/management recommendations...' : 'Сформулируйте итоговый аналитический вывод и рекомендации для руководства...';

    const iframe = document.getElementById('aira-simulator-iframe');
    if (iframe && iframe.contentWindow) {
        try {
            iframe.contentWindow.postMessage({ type: 'SET_LANG', lang }, '*');
        } catch (e) {}
    }
}
