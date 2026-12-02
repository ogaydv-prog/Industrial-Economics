/**
 * Industrial Economics • Case Study Module (Air Astana Group vs US Majors)
 * Synchronized 1:1 with Simulator Math & Google Apps Script ANSWER_KEY • AlmaU SDTE 2026 • Midterm Control 2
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
        calcUnitEn: "\$ mln (Expected Revenue TR at 6.60¢ Yield & 7.15¢ CASK)",
        calcUnitRu: "\$ млн (ожидаемая выручка TR при Yield 6.60¢ и CASK 7.15¢)",
        analyticsPromptEn: "Analyze Air Astana Group's trajectory across FY 2025 → Q1 2026 → 9M 2026 using Tab 1 and Tab 3 (Charts 3, 4, 9). Explain what drove the Q1 2026 CASK spike (+19.8% YoY to 7.30¢ vs 7.01¢ RASK) and -\$21.1m PAT loss (Pratt & Whitney PW1100G inspections), and how management restored a positive RASK–CASK spread (+0.30¢: 7.45¢ vs 7.15¢) and narrowed the loss to -\$2.7m by 9M 2026 (min 70 words).",
        analyticsPromptRu: "Проанализируйте динамику Air Astana Group за период FY 2025 → Q1 2026 → 9M 2026 по данным Вкладки 1 и Вкладки 3 (графики 3, 4, 9). Раскройте причину скачка CASK (+19.8% г/г до 7.30¢ при RASK 7.01¢) и убытка PAT −\$21.1 млн в Q1 2026 (инспекции двигателей Pratt & Whitney PW1100G), а также объясните, за счёт чего группа восстановила спред (+0.30¢: 7.45¢ против 7.15¢) и сократила убыток до −\$2.7 млн в 9M 2026 (минимум 70 слов).",
        simPromptEn: "Open Tab 4 (Unit Economics Simulator). Simulate a cost-pressure & fare-dilution scenario: set Average Yield = 6.60¢, Elasticity (ε) = -0.80, Total CASK = 7.15¢ (9M 2026 actual), Variable Share = 15%. Enter the Expected Total Revenue (TR) in \$ millions (±5% tolerance):",
        simPromptRu: "Перейдите во Вкладку 4 («Симулятор Юнит-Экономики»). Смоделируйте сценарий роста себестоимости и снижения тарифа: установите Yield = 6.60¢, Эластичность (ε) = −0.80, Полный CASK = 7.15¢ (уровень 9M 2026), Переменная доля = 15%. Зафиксируйте Ожидаемую Выручку (TR) в \$ млн (допуск ±5%):",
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
        calcUnitEn: "\$ mln (Operating Profit / Loss TR − TC)",
        calcUnitRu: "\$ млн (прибыль / убыток TR − TC)",
        analyticsPromptEn: "Using Tab 2 and Tab 3 (Charts 6 & 8), compare Air Astana Group's financial resilience (9M 2026 EBITDAR \$247.3m, 19.1% margin; FY25 \$321.2m, 22.1%; Net Debt / EBITDAR = 1.9× vs 1.8×) against Delta (2.4×), United (2.2×), and American Airlines (4.9× on \$30.7B net debt). Explain why aviation uses EBITDAR and why American's leverage creates severe vulnerability (min 70 words).",
        analyticsPromptRu: "На базе Вкладки 2 и Вкладки 3 (графики 6 и 8) сравните финансовую устойчивость Air Astana Group (EBITDAR \$247.3 млн, маржа 19.1% в 9M 2026 и \$321.2 млн, 22.1% в FY25; Net Debt / EBITDAR = 1.9× против 1.8×) с показателями Delta (2.4×), United (2.2×) и American Airlines (4.9× при чистом долге \$30.7 млрд). Объясните смысл показателя EBITDAR и опасность высокого долга American (минимум 70 слов).",
        simPromptEn: "Open Tab 4 (Unit Economics Simulator). Keep Yield = 7.58¢, Elasticity (ε) = -0.65, and Variable Cost Share = 15%, but simulate fuel/MRO inflation by setting Total CASK = 6.50¢. Enter the resulting Operating Profit/Loss (TR − TC) in \$ millions (include minus sign if negative, ±5% tolerance):",
        simPromptRu: "Перейдите во Вкладку 4 («Симулятор Юнит-Экономики»). Оставьте базовый тариф Yield = 7.58¢, Эластичность (ε) = −0.65 и Переменную долю = 15%, но смоделируйте удорожание топлива и ТО: установите Полный CASK = 6.50¢. Какой станет Прибыль/Убыток (TR − TC) в \$ млн (если убыток — укажите со знаком минус, допуск ±5%):",
        reportPromptEn: "Write a final report for the Investment Committee (min 100 words). Quantify the aviation operating leverage effect shown by your simulation (why a CASK shock sharply compresses profit and margin given high fixed costs) and evaluate fuel hedging and balance-sheet buffers.",
        reportPromptRu: "Напишите итоговый отчёт для инвестиционного комитета (минимум 100 слов). Продемонстрируйте на цифрах симуляции эффект высокого операционного рычага в авиации (почему шок CASK из-за высокой доли постоянных издержек резко сжимает прибыль и маржу) и оцените роль хеджирования топлива и устойчивости баланса."
    },
    {
        name: "Тян Кирилл Михайлович",
        focusTab: "benchmark",
        focusTitleEn: "Variant 5: Economies of Scale, Fleet Size & US Big 3 Benchmark",
        focusTitleRu: "Вариант 5: Эффект масштаба, флот и бенчмарк с US Big 3",
        presetParams: { yield: 7.58,
