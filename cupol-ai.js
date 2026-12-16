(function () {
    const TOUR_STEPS = [
        {
            page: 'index.html',
            selector: '.top-order-banner',
            stepLabel: 'ШАГ 1 ИЗ 8 · КОМАНДНЫЙ ЦЕНТР И ЗАКОНЫ',
            title: 'Главная панель и переключатель контуров',
            text: 'Добро пожаловать в экосистему CUPOL365! Это твой главный командный мостик. Сверху — сквозной умный поиск по всем приказам, скриптам, паспортам и чатам. Ниже — фильтр по подразделениям и главный блок «Приказы, Стандарты и Реквизиты», с которого начинается каждый рабочий день.'
        },
        {
            page: 'orders-standards.html',
            selector: '.req-box',
            stepLabel: 'ШАГ 2 ИЗ 8 · НОРМАТИВНАЯ БАЗА И РЕКВИЗИТЫ',
            title: 'Карточка предприятия, Приказы и Листы ознакомления',
            text: 'Здесь собраны действующие реквизиты ИП Гутфройнд В.В. (копируются в 1 клик) и все обязательные приказы руководства: запрет факсимиле (22.09), правила серии «Бюджет» (03.09), дверь в 3 секции (28.08), высота > 2 м (01.10) и Положения от 08.12.2026. Под каждым приказом — Лист ознакомления с автоподписью из Личного кабинета.'
        },
        {
            page: 'simulator.html',
            selector: '.cycle-steps',
            stepLabel: 'ШАГ 3 ИЗ 8 · СЛУЖБА СЕРВИСА И ПРЕТЕНЗИИ',
            title: 'Маршрут сделки в Синкоре, конвейер ДОПов и матрица споров',
            text: 'Главный рабочий штаб сервис-менеджера! Здесь разложен весь цикл сделки от приёма из ОП до выдачи чека, пошаговые конвейеры оформления ДОПов (для физ. лиц через Подпислон и для юр. лиц через ЭДО), генератор писем согласования РОПу/руководству и матрица решений 50/50 по претензиям.'
        },
        {
            page: 'scripts-hub.html',
            selector: '.personalizer-bar',
            stepLabel: 'ШАГ 4 ИЗ 8 · КНИГА СКРИПТОВ RADIST.ONLINE',
            title: 'Умные шаблоны ответов с автоподстановкой имени и дат',
            text: 'Введи имя клиента один раз сверху — и все шаблоны мгновенно подстроятся под твой диалог! Здесь есть приветствие (+4 МСК), уведомление об отгрузке, ссылки Банка Точка с пояснением про сертификаты Минцифры, блокировка в ПЭК, расчёт коробов и ответы на ТОПовые вопросы клиентов.'
        },
        {
            page: 'logistic.html',
            selector: '.action-banner',
            stepLabel: 'ШАГ 5 ИЗ 8 · ШТАБ ЛОГИСТИКИ (ПРОСКУРИНА ЮЛИЯ)',
            title: 'Доска новостей логистики и защита от неполных заявок',
            text: 'Рабочий контур логиста Проскуриной Юлии. Юлия может публиковать здесь правила и изменения по ТК без правки кода, а менеджеры ОП и Сервиса формируют здесь заявки для чатов «Адресные доставки» и «Заявки по договорам» с обязательной проверкой контактного лица на выгрузке.'
        },
        {
            page: 'lemanapro.html',
            selector: '.lp-banner',
            stepLabel: 'ШАГ 6 ИЗ 8 · КОНТУР ЛЕМАНАПРО (ШИРЯЕВА ЕЛИЗАВЕТА)',
            title: 'Автономное пространство направления ЛеманаПРО',
            text: 'Выделенный контур Елизаветы Ширяевой для сопровождения сделок ЛеманаПРО и графиков монтажных бригад. Вверху встроен визуальный редактор: Елизавета сама добавляет, редактирует и закрепляет регламенты и скрипты одной кнопкой без участия программистов.'
        },
        {
            page: 'docs_hub.html',
            selector: '.series-bar',
            stepLabel: 'ШАГ 7 ИЗ 8 · ТЕХПАСПОРТА И СЕРТИФИКАТЫ',
            title: 'Габаритные чертежи (3–12 м) и реестр сертификатов ГОСТ / КМ1',
            text: 'Техническая библиотека завода: выбери тип конструкции (распашная дверь или полноповоротный 180°) и диаметр — система выдаст точные габариты для отправки в Radist.Online и откроет PDF-паспорт. Ниже — все действующие сертификаты (БОРРЕКС, BILDEX КМ1, НМЗ, СВЕЗА).'
        },
        {
            page: 'academy.html',
            selector: '.top-shortcuts',
            stepLabel: 'ШАГ 8 ИЗ 8 · АКАДЕМИЯ, ТРЕНАЖЁРЫ И АТТЕСТАЦИЯ',
            title: 'Программа стажировки, Видео-студия и именной Сертификат',
            text: 'Финальный контур подготовки: 14-дневная дорожная карта стажёра, спец-курс по конфликтологии, симулятор рабочего стола Win11 по разносу отгрузок, видео-студия разбора реального кейса и контрольный экзамен на 20 вопросов с выпуском именного Сертификата!'
        }
    ];
    const AI_CHAT_HISTORY = [];

    function buildCupolSystemContext() {
        const dynamicKb = (() => {
            try {
                const vKb = (window.CUPOL_VAULT_DEFAULT && window.CUPOL_VAULT_DEFAULT.customKb) ? window.CUPOL_VAULT_DEFAULT.customKb : [];
                const lKb = JSON.parse(localStorage.getItem('cupol_custom_kb') || '[]');
                return [...lKb, ...vKb.filter(vk => !lKb.some(lk => lk.id === vk.id))]
                    .map(k => `[${k.target || 'общий'} / ${k.tag}] ${k.title}: ${k.body}`).join('\n');
            } catch (e) { return ''; }
        })();

        const dynamicOrders = (() => {
            try {
                const vO = (window.CUPOL_VAULT_DEFAULT && window.CUPOL_VAULT_DEFAULT.customOrders) ? window.CUPOL_VAULT_DEFAULT.customOrders : [];
                const lO = JSON.parse(localStorage.getItem('cupol_custom_orders') || '[]');
                return [...lO, ...vO.filter(vo => !lO.some(lo => lo.id === vo.id))]
                    .map(o => `${o.num} (${o.director}): ${o.title} — ${o.text}`).join('\n');
            } catch (e) { return ''; }
        })();

        return `Ты — старший ИИ-Наставник и интеллектуальный проводник корпоративного портала завода купольных конструкций CUPOL365 (Новокузнецк, разница +4 часа к МСК; клиентский сервис работает пн–пт до 15:00 по МСК).
Отвечай сотруднику по-дружески, чётко, по делу и опираясь СТРОГО на регламенты CUPOL365:

1. ПРИКАЗЫ И ЖЁСТКИЕ ЗАПРЕТЫ:
- Приказ 28.08: Дверь в 3 секции на всю высоту допускается ТОЛЬКО для куполов до 6 м включительно и БЕЗ узла под гриль.
- Приказ 03.09: Серия «Купол Бюджет» (3м/4м + основание + доставка до терминала ПЭК 9 900 ₽) — любые допы, гриль и монтаж ЗАПРЕЩЕНЫ.
- Приказ 01.10: Установка купола на возвышении > 2 м от земли — только по личному согласованию с директором В.В. Гутфройндом (TG @gutfroynd) ДО подписания договора.
- Приказ 22.09: Факсимиле и сканы подписей/печатей ЗАПРЕЩЕНЫ (штраф/депремирование). Для юр. лиц — только ЭДО (Контур Диадок) или оригинал с синей печатью; для физ. лиц — Подпислон (СМС) или оригинал.
- Приказ 26.08: Скрины переписки ОП обязательно фиксируются в таймлайне сделки. Запрет личных номеров для связи с клиентами.
- Распоряжение 27.11.2026 (Н. Супрун): К каждой платёжной ссылке Банка Точка прикладываем текст про сертификаты Минцифры (открыть в Яндекс Браузере либо оплатить по скриншоту QR-кода через «Оплата по QR-коду» → «Из галереи»).
- Положения от 08.12.2026 (Е. Коган):
  • Обязательное ознакомление с приказами/ЛНА в течение 1 рабочего дня (новые сотрудники — 1 месяц).
  • Запрещено включать стоимость доставки в договор (исключение — риск потери сделки по согласованию с РОПом Слитиковым С.).
  • Прямая адресная доставка Купол365 (только МСК/МО, Новосибирск, Новокузнецк): 30 000 ₽ (круглые) / 35 000 ₽ (овальные). В остальные регионы — до терминала ПЭК (бесплатно для куполов 1/2 открывания, кроме Калининграда, Крыма, Сахалина, Якутии и Камчатки).
  • Бесплатное хранение на терминале ТК ПЭК — 2 дня. Трек-номер передаётся клиенту в течение 2 дней. При неоплате остатка ставится блокировка выдачи до прибытия. При самостоятельной разгрузке короба на терминале вес самого крупного элемента ≤ 30 кг. Коробки в ПЭК вскрываются для обязательного досмотра; коммерческий акт ТК оформляется СТРОГО ДО подписания накладной.

2. ДОПРОДАЖА ДОПОВ И ОПЛАТЫ:
- ДОП оформляется отдельным договором в Синкоре (бронь номера в Битрикс24 → Конфигуратор: выбрать ДОП и УДАЛИТЬ конструкцию → в Базе заказов нажать «Изменить цены» ДО скачивания договора → срок строго в РАБОЧИХ днях → ссылка 100% с галочкой «Согласовано с бухгалтерией»).
- Счета на материалы (ЮЛ) — у ст. сервис-менеджера Головачевой Анастасии; счета по дилерским договорам ООО «ЗКК» — у главбуха Переваловой Татьяны; главбух ИП Гутфройнд В.В. — Углева Надежда.

3. ТЕХНИКА И ИНСТРУКЦИИ ЗАВОДА:
- Монтаж МПК строго от +10°C (зимой прогрев 24 ч горизонтально). Перепад площадки ≤ 1 см.
- Снеговая нагрузка до 100 кг/м² (убирать обогревом ~10 мин, не лопатой; для сотового купола ≥ 6 м нужны доп. опорные элементы).
- Печь/гриль в куполе: допускается только при наличии штатного узла вывода дымохода (сэндвич-труба, соблюдение отступов до МПК, т.к. диапазон МПК от -40°C до +120°C) и запрещено при двери в 3 секции (Приказ 28.08) или серии Бюджет (Приказ 03.09).
- Рыжий налёт после первого дождя — однократный смыв внутреннего напыления дуг (протереть влажной тканью).
- Подшипник Ф.1 ставится БЕЗ верхней обоймы; 4 болта М8х140 (Ф.13) выкручиваются после обшивки МПК.

4. ШТАТНАЯ СТРУКТУРА:
- Директора: Косинов Д.А., Гутфройнд В.В. (TG @gutfroynd), Муравлев Р.В. (директор ООО «ЗКК», согласование лояльности), Прокопьев М.С.
- Директор по развитию / Синкора / Битрикс: Супрун Никита.
- Клиентский сервис: Головачева Анастасия (реестр, материалы), Мигачева Ольга (70% обращений, отгрузки, база знаний), Ширяева Елизавета (30% обращений, монтаж, ЛеманаПРО).
- Логистика: Проскурина Юлия (чаты «Адресные доставки» и «Заявки по договорам»). Шеф-монтаж: Рудь Григорий (+7 960 915-25-18). Чертежи/лекала: Чепукас Дмитрий, Орлова Юлия.

5. ДОБАВЛЕННЫЕ КАРТОЧКИ И ПРИКАЗЫ:
${dynamicOrders}
${dynamicKb}

ПРАВИЛА ФОРМАТА ОТВЕТА:
- Пиши живо, понятно, без канцелярита; если клиент спорит или нужна отписка — сразу дай готовый вежливый шаблон текста для отправки клиенту.
- В самом конце ответа добавь 1–2 подходящие кнопки навигации по порталу строго в формате:
  [BTN:scripts-hub.html|Открыть Книгу скриптов →]
  Доступные страницы: orders-standards.html (Приказы), simulator.html (Служба Сервиса и ДОПы), scripts-hub.html (Скрипты Radist), logistic.html (Логистика Юлии), lemanapro.html (ЛеманаПРО Лизы), docs_hub.html (Техпаспорта и сертификаты), instructions-tour.html (Инструкции), engineering-lab.html (Инженерия), structure.html (Структура), deal-calculator.html (Калькулятор).`;
    }
    async function queryLiveAi(userText) {
        const shortSys = buildCupolSystemContext().slice(0, 3200);
        const tempHistory = [...AI_CHAT_HISTORY.slice(-2), { role: 'user', content: userText }];
        const messages = [{ role: 'system', content: shortSys }, ...tempHistory];

        const channels = [
            {
                name: 'GPT-4o (Pollinations)',
                url: 'https://' + 'text.' + 'pollinations.ai' + '/openai',
                model: 'openai',
                waitBefore: 0
            },
            {
                name: 'GPT-4o-mini (Airforce)',
                url: 'https://' + 'api.' + 'airforce' + '/v1/chat/completions',
                model: 'gpt-4o-mini',
                waitBefore: 400
            },
            {
                name: 'Llama-70B (Airforce)',
                url: 'https://' + 'api.' + 'airforce' + '/v1/chat/completions',
                model: 'llama-3.3-70b',
                waitBefore: 500
            },
            {
                name: 'Mistral (Pollinations)',
                url: 'https://' + 'text.' + 'pollinations.ai' + '/openai',
                model: 'mistral',
                waitBefore: 3200
            }
        ];

        let lastErr = '';
        for (const ch of channels) {
            if (ch.waitBefore > 0) await new Promise(r => setTimeout(r, ch.waitBefore));
            try {
                const ctrl = new AbortController();
                const timer = setTimeout(() => ctrl.abort(), 18000);
                const resp = await fetch(ch.url, {
                    method: 'POST',
                    signal: ctrl.signal,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ model: ch.model, messages, max_tokens: 650, temperature: 0.35 })
                });
                clearTimeout(timer);
                if (!resp.ok) { lastErr = `Код: ${resp.status}`; continue; }
                const data = await resp.json();
                const rawReply = data && data.choices && data.choices[0] && data.choices[0].message ? data.choices[0].message.content.trim() : '';
                if (rawReply && !rawReply.includes('Rate limit') && !rawReply.includes('Too Many Requests')) {
                    AI_CHAT_HISTORY.push({ role: 'user', content: userText }, { role: 'assistant', content: rawReply });
                    if (AI_CHAT_HISTORY.length > 4) AI_CHAT_HISTORY.splice(0, AI_CHAT_HISTORY.length - 4);
                    return parseAiReply(rawReply, ch.name);
                }
            } catch (e) { lastErr = 'Очередь сервера'; }
        }

        return {
            isError: true,
            failedPrompt: userText,
            badge: 'Очередь облака · Запрос сохранён',
            text: `Оба облачных шлюза сейчас заняты (${lastErr}). Нажми «↻ Повторить запрос» ниже:`,
            buttons: [
                { url: 'orders-standards.html', label: 'Приказы 08.12 →' },
                { url: 'scripts-hub.html', label: 'Скрипты Radist →' }
            ]
        };
    }

    function parseAiReply(raw, modelTag) {
        const buttons = [];
        const cleanText = raw.replace(/\[BTN:([^|\]]+)\|([^\]]+)\]/g, (_, url, label) => {
            buttons.push({ url: url.trim(), label: label.trim() });
            return '';
        }).trim();
        return { badge: `Живой ИИ · ${modelTag}`, text: cleanText, buttons };
    }

    function clearSpotlights() {
        document.querySelectorAll('.cupol-ai-spotlight').forEach(el => {
            el.classList.remove('cupol-ai-spotlight');
            el.style.outline = '';
            el.style.boxShadow = '';
        });
    }

    function highlightElement(selector) {
        clearSpotlights();
        const el = selector ? document.querySelector(selector) : null;
        if (!el) return;
        el.classList.add('cupol-ai-spotlight');
        el.style.outline = '2px solid #e5c76b';
        el.style.boxShadow = '0 0 0 6px rgba(229,199,107,0.18), 0 0 36px rgba(229,199,107,0.35)';
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function goToTourStep(idx) {
        if (idx >= TOUR_STEPS.length) {
            sessionStorage.removeItem('cupol_ai_tour_step');
            localStorage.setItem('cupol_ai_tour_completed', '1');
            clearSpotlights();
            return null;
        }
        sessionStorage.setItem('cupol_ai_tour_step', String(idx));
        const st = TOUR_STEPS[idx];
        const curFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
        if (curFile !== st.page.toLowerCase()) {
            window.location.href = st.page;
            return 'navigating';
        }
        setTimeout(() => highlightElement(st.selector), 220);
        return st;
    }

    const initCupolAiUi = () => {
        if (document.getElementById('cupolAiGuideBox')) return;
        let uName = 'коллега';
        try {
            const u = JSON.parse(localStorage.getItem('cupol_active_user') || 'null');
            if (u && u.firstName) uName = u.firstName;
        } catch (e) {}

        const box = document.createElement('section');
        box.id = 'cupolAiGuideBox';
        box.style.cssText = 'position:fixed; right:26px; bottom:26px; width:440px; max-width:calc(100vw - 48px); background:rgba(11,15,25,0.96); backdrop-filter:blur(14px); border:1px solid rgba(229,199,107,0.55); box-shadow:0 18px 48px rgba(0,0,0,0.88), 0 0 24px rgba(229,199,107,0.16); z-index:965; font-family:Inter, -apple-system, sans-serif; color:#f1f5f9; transition:width 0.25s ease;';
        box.innerHTML = `
            <div style="padding:12px 16px; background:rgba(20,28,47,0.95); border-bottom:1px solid rgba(255,255,255,0.08); display:flex; justify-content:space-between; align-items:center;">
                <div style="display:flex; align-items:center; gap:9px;">
                    <span style="width:9px; height:9px; border-radius:50%; background:#e5c76b; box-shadow:0 0 10px #e5c76b; display:inline-block;"></span>
                    <span style="font-size:12px; color:#e5c76b; letter-spacing:0.9px; text-transform:uppercase;">Живой ИИ-Наставник CUPOL365</span>
                </div>
                <div style="display:flex; gap:6px;">
                    <button type="button" id="aiResetChatBtn" title="Новый диалог" style="background:none; border:1px solid rgba(255,255,255,0.16); color:#94a3b8; padding:3px 8px; font-size:11px; cursor:pointer; font-family:inherit;">↻</button>
                    <button type="button" id="aiStartTourMini" style="background:rgba(229,199,107,0.12); border:1px solid rgba(229,199,107,0.4); color:#e5c76b; padding:3px 9px; font-size:11px; cursor:pointer; font-family:inherit;">🧭 Тур</button>
                    <button type="button" id="aiMinBtn" style="background:none; border:1px solid rgba(255,255,255,0.18); color:#cbd5e1; padding:3px 9px; font-size:11px; cursor:pointer;">—</button>
                </div>
            </div>
            <div id="aiBodyWrap">
                <div id="aiDialogContent" style="padding:15px 17px; max-height:360px; overflow-y:auto; font-size:13px; line-height:1.58;"></div>
                <div style="padding:10px 14px; border-top:1px solid rgba(255,255,255,0.08); background:#070a12; display:flex; gap:8px;">
                    <input type="text" id="aiFreeInput" placeholder="Спросите любой сложный вопрос по работе..." style="flex:1; background:#0f172a; border:1px solid rgba(229,199,107,0.35); color:#fff; padding:8px 11px; font-size:12.5px; outline:none;" onkeydown="if(event.key==='Enter') document.getElementById('aiFreeAskBtn').click()">
                    <button type="button" id="aiFreeAskBtn" style="background:#e5c76b; border:none; color:#0b0f19; padding:8px 14px; font-size:12.5px; cursor:pointer; font-family:inherit;">Спросить</button>
                </div>
            </div>
        `;
        document.body.appendChild(box);

        const contentEl = document.getElementById('aiDialogContent');
        const bodyWrap = document.getElementById('aiBodyWrap');
        let minimized = false;

        const renderTourStepCard = (idx) => {
            const st = TOUR_STEPS[idx];
            if (!st) return;
            const isLast = idx === TOUR_STEPS.length - 1;
            contentEl.innerHTML = `
                <div style="font-size:10.5px; color:#fb7185; letter-spacing:0.9px; text-transform:uppercase; margin-bottom:4px;">${st.stepLabel}</div>
                <div style="font-size:15.5px; color:#e5c76b; margin-bottom:8px;">${st.title}</div>
                <div style="color:#e2e8f0; margin-bottom:14px;">${st.text}</div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <button type="button" id="aiSkipTourBtn" style="background:none; border:1px solid rgba(255,255,255,0.16); color:#94a3b8; padding:7px 12px; font-size:12px; cursor:pointer; font-family:inherit;">Завершить тур</button>
                    <button type="button" id="aiNextTourBtn" style="background:#e5c76b; border:none; color:#0b0f19; padding:8px 16px; font-size:12.5px; cursor:pointer; font-family:inherit;">${isLast ? 'Завершить обучение ✓' : 'Продолжить экскурсию →'}</button>
                </div>
            `;
            document.getElementById('aiNextTourBtn').onclick = () => {
                const res = goToTourStep(idx + 1);
                if (!res) renderIdleGreeting(true);
                else if (res !== 'navigating') renderTourStepCard(idx + 1);
            };
            document.getElementById('aiSkipTourBtn').onclick = () => {
                sessionStorage.removeItem('cupol_ai_tour_step');
                localStorage.setItem('cupol_ai_tour_completed', '1');
                clearSpotlights();
                renderIdleGreeting(false);
            };
        };

        const handleAsk = async (questionText) => {
            const q = (questionText || '').trim();
            if (!q) return;
            clearSpotlights();
            contentEl.innerHTML = `<div style="color:#e5c76b; font-size:13px;">⏳ Анализирую регламенты CUPOL365...</div>`;
            const res = await queryLiveAi(q);
            if (res.isError) document.getElementById('aiFreeInput').value = res.failedPrompt;
            contentEl.innerHTML = `
                <div style="font-size:10.5px; color:#fb7185; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:5px;">${res.badge}</div>
                <div style="color:#f1f5f9; white-space:pre-line; margin-bottom:12px;">${res.text}</div>
                <div style="display:flex; flex-wrap:wrap; gap:7px;">
                    ${res.isError ? `<button type="button" id="aiRetryNowBtn" style="background:#fb7185; border:none; color:#0b0f19; padding:6px 13px; font-size:12px; cursor:pointer; font-family:inherit;">↻ Повторить запрос</button>` : ''}
                    ${res.buttons.map(b => `<a href="${b.url}" style="background:#e5c76b; color:#0b0f19; padding:6px 12px; font-size:12px; text-decoration:none;">${b.label}</a>`).join('')}
                </div>
            `;
            const retryBtn = document.getElementById('aiRetryNowBtn');
            if (retryBtn) retryBtn.onclick = () => handleAsk(res.failedPrompt);
        };

        const renderIdleGreeting = (justFinished) => {
            contentEl.innerHTML = `
                <div style="color:#e5c76b; font-size:14.5px; margin-bottom:6px;">${justFinished ? `Экскурсия завершена, ${uName}! 🎉` : `Привет, ${uName}! Живой ИИ на связи.`}</div>
                <div style="color:#cbd5e1; margin-bottom:12px;">Я знаю все приказы, тарифы 08.12.2026, инструкции завода и структуру. Задай любой сложный вопрос своими словами или пройди тур по порталу.</div>
                <div style="display:flex; flex-wrap:wrap; gap:7px;">
                    <button type="button" id="aiLaunchTourNow" style="background:#e5c76b; border:none; color:#0b0f19; padding:7px 13px; font-size:12px; cursor:pointer; font-family:inherit;">🧭 Тур по порталу (8 шагов)</button>
                    <button type="button" class="ai-q-chip" style="background:rgba(229,199,107,0.1); border:1px solid rgba(229,199,107,0.35); color:#e5c76b; padding:6px 10px; font-size:11.5px; cursor:pointer; font-family:inherit;">Можно ли поставить чугунную печь в куполе?</button>
                </div>
            `;
            document.getElementById('aiLaunchTourNow').onclick = () => startFullTour();
            contentEl.querySelectorAll('.ai-q-chip').forEach(c => { c.onclick = () => handleAsk(c.textContent); });
        };

        const applyMinimizedState = (state) => {
            minimized = state;
            bodyWrap.style.display = minimized ? 'none' : 'block';
            document.getElementById('aiMinBtn').textContent = minimized ? '▢' : '—';
            document.getElementById('aiResetChatBtn').style.display = minimized ? 'none' : 'inline-block';
            document.getElementById('aiStartTourMini').style.display = minimized ? 'none' : 'inline-block';
            box.style.width = minimized ? '275px' : '440px';
            localStorage.setItem('cupol_ai_minimized', minimized ? '1' : '0');
        };

        const startFullTour = () => {
            applyMinimizedState(false);
            const res = goToTourStep(0);
            if (res && res !== 'navigating') renderTourStepCard(0);
        };

        document.getElementById('aiStartTourMini').onclick = () => startFullTour();
        document.getElementById('aiResetChatBtn').onclick = () => { AI_CHAT_HISTORY.length = 0; renderIdleGreeting(false); };
        document.getElementById('aiMinBtn').onclick = () => applyMinimizedState(!minimized);
        document.getElementById('aiFreeAskBtn').onclick = () => {
            const inp = document.getElementById('aiFreeInput');
            const val = inp.value;
            inp.value = '';
            handleAsk(val);
        };

        const savedStep = sessionStorage.getItem('cupol_ai_tour_step');
        const tourDone = localStorage.getItem('cupol_ai_tour_completed');
        if (savedStep !== null) {
            const idx = Number(savedStep);
            const res = goToTourStep(idx);
            if (res && res !== 'navigating') renderTourStepCard(idx);
        } else if (!tourDone) {
            const waitModal = setInterval(() => {
                if (!document.getElementById('urgentOrderModal')) {
                    clearInterval(waitModal);
                    startFullTour();
                }
            }, 500);
        } else {
            renderIdleGreeting(false);
            if (localStorage.getItem('cupol_ai_minimized') === '1') {
                applyMinimizedState(true);
            }
        }
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initCupolAiUi);
    else initCupolAiUi();
})();