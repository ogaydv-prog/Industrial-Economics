/**
 * Industrial Economics • Case Study Module (Air Astana Group vs US Majors)
 * Synchronized with Google Apps Script ANSWER_KEY • AlmaU SDTE 2026 • Midterm Control 2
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
        expectedCalc: 1185,
        calcUnitEn: "$ mln (Expected Revenue TR at 7.15¢ CASK)",
        calcUnitRu: "$ млн (ожидаемая выручка TR)",
        analyticsPromptEn: "Analyze Air Astana Group's trajectory across FY 2025 → Q1 2026 → 9M 2026 using Tab 1 and Tab 3 (Charts 3, 4, 9). Explain what drove the Q1 2026 CASK spike (+19.8% YoY to 7.30¢ vs 7.01¢ RASK) and -$21.1m PAT loss (Pratt & Whitney PW1100G inspections), and how management restored a positive RASK–CASK spread (+0.30¢: 7.45¢ vs 7.15¢) and narrowed the loss to -$2.7m by 9M 2026 (min 70 words).",
        analyticsPromptRu: "Проанализируйте динамику Air Astana Group за период FY 2025 → Q1 2026 → 9M 2026 по данным Вкладки 1 и Вкладки 3 (графики 3, 4, 9). Раскройте причину скачка CASK (+19.8% г/г до 7.30¢ при RASK 7.01¢) и убытка PAT −$21.1 млн в Q1 2026 (инспекции двигателей Pratt & Whitney PW1100G), а также объясните, за счёт чего группа восстановила спред (+0.30¢: 7.45¢ против 7.15¢) и сократила убыток до −$2.7 млн в 9M 2026 (минимум 70 слов).",
        simPromptEn: "Open Tab 4 (Unit Economics Simulator). Simulate a cost-pressure scenario: set Average Yield = 6.60¢, Elasticity (ε) = -0.80, Total CASK = 7.15¢ (9M 2026 actual), Variable Share = 15%. Enter the Expected Total Revenue (TR) in $ millions (±5% tolerance):",
        simPromptRu: "Перейдите во Вкладку 4 («Симулятор Юнит-Экономики»). Смоделируйте сценарий роста себестоимости: установите Yield = 6.60¢, Эластичность (ε) = −0.80, Полный CASK = 7.15¢ (уровень 9M 2026), Переменная доля = 15%. Зафиксируйте Ожидаемую Выручку (TR) в $ млн (допуск ±5%):",
        reportPromptEn: "Write a final business analyst report (min 100 words). Evaluate how reallocating ASK capacity toward international markets (+12.8% RPK), EBITDAR resilience, and breakeven management (BEP) offset CASK inflation and fleet grounding costs.",
        reportPromptRu: "Подготовьте итоговый отчёт бизнес-аналитика (минимум 100 слов). Оцените, как перераспределение провозных ёмкостей (ASK) на международные направления (+12.8% RPK), устойчивость EBITDAR и контроль порога безубыточности (BEP) позволили нивелировать рост издержек и простои флота."
    },
    {
        name: "Макульбекова Жасмин",
        focusTab: "kase2026",
        focusTitleEn: "Variant 3: Price Elasticity of Demand & Breakeven Load Factor (BEP)",
        focusTitleRu: "Вариант 3: Ценовая эластичность спроса и точка безубыточности (BEP)",
        presetParams: { yield: 7.58, elast: -0.65, cask: 6.20, varShare: 15 },
        expectedCalc: 82.9,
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
        expectedCalc: 27,
        calcUnitEn: "$ mln (Operating Profit TR − TC)",
        calcUnitRu: "$ млн (прибыль TR − TC)",
        analyticsPromptEn: "Using Tab 2 and Tab 3 (Charts 6 & 8), compare Air Astana Group's financial resilience (9M 2026 EBITDAR $247.3m, 19.1% margin; FY25 $321.2m, 22.1%; Net Debt / EBITDAR = 1.9× vs 1.8×) against Delta (2.4×), United (2.2×), and American Airlines (4.9× on $30.7B net debt). Explain why aviation uses EBITDAR and why American's leverage creates severe vulnerability (min 70 words).",
        analyticsPromptRu: "На базе Вкладки 2 и Вкладки 3 (графики 6 и 8) сравните финансовую устойчивость Air Astana Group (EBITDAR $247.3 млн, маржа 19.1% в 9M 2026 и $321.2 млн, 22.1% в FY25; Net Debt / EBITDAR = 1.9× против 1.8×) с показателями Delta (2.4×), United (2.2×) и American Airlines (4.9× при чистом долге $30.7 млрд). Объясните смысл показателя EBITDAR и опасность высокого долга American (минимум 70 слов).",
        simPromptEn: "Open Tab 4 (Unit Economics Simulator). Keep Yield = 7.58¢, Elasticity (ε) = -0.65, and Variable Cost Share = 15%, but simulate fuel/MRO inflation by setting Total CASK = 6.50¢. Enter the resulting Operating Profit (TR − TC) in $ millions (±5% tolerance):",
        simPromptRu: "Перейдите во Вкладку 4 («Симулятор Юнит-Экономики»). Оставьте базовый тариф Yield = 7.58¢, Эластичность (ε) = −0.65 и Переменную долю = 15%, но смоделируйте удорожание топлива и ТО: установите Полный CASK = 6.50¢. Какой станет Прибыль (TR − TC) в $ млн (допуск ±5%):",
        reportPromptEn: "Write a final report for the Investment Committee (min 100 words). Quantify the aviation operating leverage effect shown by your simulation (why a CASK shock sharply compresses profit and margin given high fixed costs) and evaluate fuel hedging and balance-sheet buffers.",
        reportPromptRu: "Напишите итоговый отчёт для инвестиционного комитета (минимум 100 слов). Продемонстрируйте на цифрах симуляции эффект высокого операционного рычага в авиации (почему шок CASK из-за высокой доли постоянных издержек резко сжимает прибыль и маржу) и оцените роль хеджирования топлива и устойчивости баланса."
    },
    {
        name: "Тян Кирилл Михайлович",
        focusTab: "benchmark",
        focusTitleEn: "Variant 5: Economies of Scale, Fleet Size & US Big 3 Benchmark",
        focusTitleRu: "Вариант 5: Эффект масштаба, флот и бенчмарк с US Big 3",
        presetParams: { yield: 7.58, elast: -0.65, cask: 6.20, varShare: 15 },
        expectedCalc: 23.5,
        calcUnitEn: "$ mln revenue per aircraft",
        calcUnitRu: "$ млн выручки на 1 ВС",
        analyticsPromptEn: "Using the table and fleet isotype chart in Tab 2 plus Chart 2 in Tab 3, analyze the scale gap: 62 mainline aircraft and $1.454B revenue at Air Astana vs. 992–1,056 aircraft (16–17× larger) and $58.3B (Delta), $59.07B (United), and $54.6B (American) revenue. Explain why Air Astana generates lower revenue per aircraft ($23.5m vs. $56–59m in the US) yet achieves a higher IFRS operating margin (11.2%) (min 70 words).",
        analyticsPromptRu: "Используя таблицу и изотип-диаграмму флота во Вкладке 2, а также график 2 во Вкладке 3, проанализируйте разрыв в масштабах бизнеса: 62 магистральных ВС и $1.454 млрд выручки у Air Astana против 992–1 056 ВС (в 16–17× больше) и $58.3 млрд (Delta), $59.07 млрд (United) и $54.6 млрд (American). Объясните, почему удельная выручка на 1 ВС у Air Astana ниже ($23.5 млн против $56–59 млн в США), но операционная маржа выше (11.2%) (минимум 70 слов).",
        simPromptEn: "Using Tab 3 (Chart 2: Revenue Scale & Revenue per Aircraft) and Tab 2 baseline data ($1,453.9m FY25 revenue across 62 aircraft), verify and enter Air Astana Group's unit revenue per mainline aircraft in $ millions (±5% tolerance):",
        simPromptRu: "На основе данных Вкладки 3 (диаграмма 2 «Масштаб Выручки и Выручка на 1 ВС») и Вкладки 2 проверьте удельную производительность флота Air Astana Group: зафиксируйте показатель удельной выручки на 1 воздушное судно ($ млн) за FY 2025 ($1 453.9 млн / 62 ВС, допуск ±5%):",
        reportPromptEn: "Write a final strategic report (min 100 words). Evaluate how non-scale drivers (unit economics ASK/RASK/CASK/Yield, Almaty/Astana hub connectivity, Delta-style loyalty & AmEx monetization, and fleet expansion to 84 aircraft) sustain efficiency as Air Astana scales.",
        reportPromptRu: "Подготовьте итоговый стратегический отчёт (минимум 100 слов). Проанализируйте, за счёт каких немасштабных факторов (юнит-экономика ASK/RASK/CASK/Yield, хабовая модель Алматы/Астаны, программа лояльности по модели Delta/AmEx и расширение флота до 84 ВС) Air Astana удерживает эффективность при росте масштаба."
    }
];

function renderCaseAirAstana(studentIdx, lang = 'en') {
    const container = document.getElementById('case-container');
    if (!container) return;

    const studentData = CASE_STUDENTS_DATA[studentIdx] || CASE_STUDENTS_DATA[0];
    const isEn = lang === 'en';

    const title = isEn ? studentData.focusTitleEn : studentData.focusTitleRu;
    const analyticsPrompt = isEn ? studentData.analyticsPromptEn : studentData.analyticsPromptRu;
    const simPrompt = isEn ? studentData.simPromptEn : studentData.simPromptRu;
    const reportPrompt = isEn ? studentData.reportPromptEn : studentData.reportPromptRu;
    const calcUnit = isEn ? studentData.calcUnitEn : studentData.calcUnitRu;

    container.innerHTML = `
        <div class="card p-6 border-t-4 border-indigo-500 space-y-6">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-4 gap-4">
                <div>
                    <span class="text-[10px] font-black uppercase tracking-widest text-indigo-400 bg-indigo-950/80 border border-indigo-800/50 px-3 py-1 rounded-full">
                        ${isEn ? 'Industrial Economics • Midterm Control 2 Case' : 'Индустриальная экономика • Кейс Рубежного Контроля 2'}
                    </span>
                    <h2 class="text-xl font-bold text-white mt-2">${title}</h2>
                    <p class="text-xs text-slate-400 mt-1">
                        ${isEn ? 'Candidate:' : 'Студент:'} <strong class="text-slate-200">${studentData.name}</strong>
                    </p>
                </div>
                <div class="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-right">
                    <span class="text-[10px] text-slate-500 uppercase block">${isEn ? 'Recommended Starting Tab' : 'Стартовая вкладка'}</span>
                    <span class="text-xs font-bold text-emerald-400 uppercase font-mono">${studentData.focusTab.toUpperCase()}</span>
                </div>
            </div>

            <div class="bg-slate-950 p-2 rounded-2xl border border-slate-800 shadow-2xl">
                <iframe id="aira-simulator-iframe" src="airastana_simulator.html" class="w-full h-[820px] rounded-xl border-0"></iframe>
            </div>

            <div class="bg-slate-950/60 border border-cyan-500/30 p-5 rounded-xl space-y-3">
                <div class="flex justify-between items-center flex-wrap gap-2">
                    <h4 class="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                        <i class="fas fa-microscope text-cyan-400"></i>
                        ${isEn ? 'Part 1: Analytical Diagnosis from Dashboard (min 70 words)' : 'Часть 1: Аналитическая диагностика по данным дашборда (минимум 70 слов)'}
                    </h4>
                    <span id="wc-analytics" class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-amber-300">0 / 70</span>
                </div>
                <p class="text-xs text-slate-200 leading-relaxed font-sans">${analyticsPrompt}</p>
                <textarea id="case-analytics-essay" rows="4" oninput="updateCaseWordCounters()"
                    class="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-100 focus:border-cyan-500 outline-none transition custom-scrollbar font-sans leading-relaxed"
                    placeholder="${isEn ? 'Write your analytical findings citing exact metrics from Tabs 0–3...' : 'Опишите ваши аналитические выводы с опорой на конкретные цифры из вкладок 0–3...'}"></textarea>
            </div>

            <div class="bg-slate-950/60 border border-amber-500/30 p-5 rounded-xl space-y-3">
                <h4 class="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                    <i class="fas fa-calculator text-amber-400"></i>
                    ${isEn ? 'Part 2: Quantitative Verification (±5% tolerance)' : 'Часть 2: Расчётное задание (допуск ±5%)'}
                </h4>
                <p class="text-xs text-slate-200 leading-relaxed font-sans">${simPrompt}</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                        <label class="block text-[11px] font-bold text-slate-400 uppercase mb-1">${calcUnit}:</label>
                        <input type="text" id="case-calc-input"
                            class="w-full bg-slate-950 border border-slate-700 p-3 rounded-xl text-sm font-mono font-bold text-amber-300 focus:border-amber-500 outline-none"
                            placeholder="${isEn ? 'Enter number (e.g. 5062 or 1185)' : 'Введите число (например: 5062 или 1185)'}">
                    </div>
                    <div class="bg-slate-900/70 border border-slate-800 rounded-xl p-3 flex items-center text-[11px] text-slate-400">
                        ${isEn ? 'Enter only the numeric value without units or % signs. Automated scoring checks ±5% accuracy.' : 'Вводите только числовое значение без единиц измерения и знака %. Система проверяет точность в пределах ±5%.'}
                    </div>
                </div>
            </div>

            <div class="bg-slate-950/60 border border-emerald-500/30 p-5 rounded-xl space-y-3">
                <div class="flex justify-between items-center flex-wrap gap-2">
                    <h4 class="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-2">
                        <i class="fas fa-file-signature text-emerald-400"></i>
                        ${isEn ? 'Part 3: Final Executive Report & Simulator Synthesis (min 100 words)' : 'Часть 3: Итоговый аналитический отчёт и синтез с симулятором (минимум 100 слов)'}
                    </h4>
                    <span id="wc-report" class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-amber-300">0 / 100</span>
                </div>
                <p class="text-xs text-slate-200 leading-relaxed font-sans">${reportPrompt}</p>
                <textarea id="case-brief-essay" rows="5" oninput="updateCaseWordCounters()"
                    class="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-100 focus:border-emerald-500 outline-none transition custom-scrollbar font-sans leading-relaxed"
                    placeholder="${isEn ? 'Synthesize your simulation findings with oligopoly theory and industry benchmarks...' : 'Сформулируйте развёрнутый аналитический вывод, объединив результаты симуляции с теорией олигополии и отраслевыми показателями...'}"></textarea>
            </div>
        </div>
    `;

    const iframe = document.getElementById('aira-simulator-iframe');
    if (iframe) {
        iframe.onload = () => {
            try {
                if (iframe.contentWindow && typeof iframe.contentWindow.applyPresetParams === 'function') {
                    iframe.contentWindow.applyPresetParams(studentData.presetParams, studentData.focusTab, lang);
                }
            } catch (e) {
                console.warn("Iframe sync warning:", e);
            }
        };
    }
}

function updateCaseWordCounters() {
    const aText = (document.getElementById('case-analytics-essay')?.value || '').trim();
    const rText = (document.getElementById('case-brief-essay')?.value || '').trim();

    const aWords = aText ? aText.split(/\s+/).filter(Boolean).length : 0;
    const rWords = rText ? rText.split(/\s+/).filter(Boolean).length : 0;

    const wcA = document.getElementById('wc-analytics');
    const wcR = document.getElementById('wc-report');

    if (wcA) {
        wcA.textContent = `${aWords} / 70`;
        wcA.className = aWords >= 70
            ? 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
            : 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-amber-300';
    }
    if (wcR) {
        wcR.textContent = `${rWords} / 100`;
        wcR.className = rWords >= 100
            ? 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
            : 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-amber-300';
    }
}

function getLiveAirAstanaSimulatorData() {
    const iframe = document.getElementById('aira-simulator-iframe');
    try {
        if (iframe && iframe.contentDocument) {
            const doc = iframe.contentDocument;
            return {
                yieldVal: doc.getElementById('val-yield')?.innerText || '7.58¢',
                elastVal: doc.getElementById('val-elast')?.innerText || '-0.65',
                caskVal: doc.getElementById('val-cask')?.innerText || '6.20¢',
                varVal: doc.getElementById('val-var')?.innerText || '15%',
                trRes: doc.getElementById('res-tr')?.innerText || '$0',
                bepRes: doc.getElementById('res-bep-lf')?.innerText || '77.4%',
                profitRes: doc.getElementById('res-profit')?.innerText || '$88',
                simAdjusted: true
            };
        }
    } catch (e) {}
    return { yieldVal: '7.58¢', elastVal: '-0.65', caskVal: '6.20¢', varVal: '15%', trRes: 'N/A', bepRes: 'N/A', profitRes: 'N/A', simAdjusted: false };
}
