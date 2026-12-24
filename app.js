document.addEventListener('DOMContentLoaded', () => {
    // 0. ЗАПОМИНАНИЕ ВСЕХ УРОВНЕЙ АКТИВНЫХ ВКЛАДОК И ПОЗИЦИИ СКРОЛЛА
    const _pageFile = window.location.pathname.split('/').pop() || 'index.html';
    const _tabKey = 'cupol_tabs_map_' + _pageFile;
    const _scrollKey = 'cupol_scroll_' + _pageFile;
    const _tabSel = '.mode-btn, .node-tab, .m-tab, .m-pill, .d-btn, .tab-btn, .hub-tab, .nav-pill, .s-btn, .side-btn, .step-card, .filter-btn, .cat-btn, .incident-tab, [data-tab]';

    document.addEventListener('click', (e) => {
        const tBtn = e.target.closest(_tabSel);
        if (tBtn && tBtn.parentElement) {
            const cls = tBtn.classList[0] ? '.' + tBtn.classList[0] : '';
            const siblings = cls ? Array.from(tBtn.parentElement.querySelectorAll(cls)) : [];
            const idx = siblings.indexOf(tBtn);
            if (cls && idx >= 0) {
                const map = JSON.parse(sessionStorage.getItem(_tabKey) || '{}');
                map[cls] = idx;
                sessionStorage.setItem(_tabKey, JSON.stringify(map));
            }
        }
        const bLink = e.target.closest('.back-link');
        if (bLink) {
            const href = bLink.getAttribute('href');
            if (href && !href.startsWith('#')) {
                e.preventDefault();
                window.location.href = href;
            }
        }
    });

    if (!window.location.search && !window.location.hash) {
        setTimeout(() => {
            try {
                const map = JSON.parse(sessionStorage.getItem(_tabKey) || '{}');
                Object.keys(map).forEach(cls => {
                    const list = document.querySelectorAll(cls);
                    if (list[map[cls]] && !list[map[cls]].classList.contains('active')) {
                        list[map[cls]].click();
                    }
                });
            } catch (err) {}
        }, 110);
    }

    const _savedY = sessionStorage.getItem(_scrollKey);
    if (_savedY && !window.location.hash) {
        setTimeout(() => window.scrollTo({ top: parseInt(_savedY, 10), behavior: 'instant' }), 100);
    }
    window.addEventListener('scroll', () => {
        sessionStorage.setItem(_scrollKey, String(window.scrollY));
    }, { passive: true });

    // 1. СКВОЗНОЙ УМНЫЙ ПОИСК ПО ВСЕМУ ПОРТАЛУ (НА ГЛАВНОЙ)
    const globalSearch = document.getElementById('globalSearchInput');
    if (globalSearch) {
        let deepResultsBox = document.getElementById('deepSearchResults');
        if (!deepResultsBox) {
            deepResultsBox = document.createElement('div');
            deepResultsBox.id = 'deepSearchResults';
            deepResultsBox.style.cssText = 'margin-top:14px; display:none;';
            globalSearch.parentElement.insertAdjacentElement('afterend', deepResultsBox);
        }

        const portalIndex = [
            { contour: 'Контур 1 · Скрипты', title: 'Приветствие клиента после перевода сделки в «Производство» (группа ЗАКАЗЫ, +4 МСК)', url: 'scripts-hub.html#grp-welcome' },
            { contour: 'Контур 1 · Скрипты', title: 'Уведомление за сутки до отгрузки, трек ПЭК / СДЭК, видео каркаса, контакт Григория', url: 'scripts-hub.html#grp-shipping' },
            { contour: 'Контур 1 · Скрипты', title: 'Запрос остатка оплаты (ссылка Синкоры, наличные, счёт, материалы Головачева)', url: 'scripts-hub.html#grp-shipping' },
            { contour: 'Контур 1 · Скрипты', title: 'ТОПовые вопросы: электрика заказчика, уклон 1 см, поликарбонат +10°C, мойка и снег', url: 'scripts-hub.html#grp-topfaq' },
            { contour: 'Контур 1 · Скрипты', title: 'Закрывающие документы ЭДО (Контур Диадок / Подпислон), отправка чека и финал', url: 'scripts-hub.html#grp-closing' },
            { contour: 'Контур 1 · Приказы', title: 'Реквизиты ИП Гутфройнд В.В. (Банк Точка, ИНН 421717411105, код ТН ВЭД 9406909009 для таможни и СНГ)', url: 'orders-standards.html' },
            { contour: 'Контур 1 · Структура', title: 'Штатная структура и матрица эскалации CUPOL365: Косинов Д.А., Гутфройнд В.В., Муравлев Р.В.', url: 'structure.html' },
            { contour: 'Контур 2 · Юр. щит и Сроки', title: 'Договор присоединения (ст. 26.1 ЗоЗПП, 2 дня ПЭК), сроки изготовления (2–18 р.д.), сроки монтажа и 7 акций из Синкоры', url: 'legal-shield.html' },
            { contour: 'Контур 2 · Калькулятор', title: 'Пилотный калькулятор сделки, габаритов короба и проверки приказов (28.08, 03.09, 01.10)', url: 'deal-calculator.html' },
            { contour: 'Контур 1 · Приказы', title: 'Приказ 22.09: запрет факсимиле и сканов подписей/печатей — только ЭДО или оригинал', url: 'orders-standards.html' },
            { contour: 'Контур 1 · Приказы', title: 'Приказ 26.08: скрины переписки ОП в таймлайне, запрет личных номеров (@gutfroynd)', url: 'orders-standards.html' },
            { contour: 'Контур 1 · Приказы', title: 'Приказ 28.08 / 03.09 / 01.10: дверь 3 секции <= 6м без гриля, серия Бюджет, высота > 2м', url: 'orders-standards.html' },
            { contour: 'Контур 2 · Сервис', title: 'Служба Сервиса и Претензии: маршрут в Синкоре, алгоритмы споров и матрица 50/50', url: 'simulator.html' },
            { contour: 'Контур 2 · ЛеманаПРО', title: 'Направление ЛеманаПРО (Ширяева Елизавета): регламенты, графики монтажа и скрипты', url: 'lemanapro.html' },
            { contour: 'Контур 2 · Логистика', title: 'Логистика ТК ПЭК: обязательный досмотр на терминале, акт о повреждении/недостаче ДО подписи', url: 'logistic.html' },
            { contour: 'Контур 2 · Бланки А4', title: 'Конструктор бланков ООО «ПЭК» А4: смена получателя, перенаправление, снятие запрета', url: 'constructor.html' },
{ contour: 'Контур 3 · Инструкции', title: 'Инструкции завода: мойка MultiTec, снег 100 кг/м², москитка, шибер, фундамент', url: 'instructions-tour.html' },
            { contour: 'Контур 3 · Техпаспорта и Сертификаты', title: 'Технические паспорта (3–12 м), габаритные чертежи и реестр сертификатов (ГОСТ, КМ1, БОРРЕКС, СВЕЗА, НМЗ)', url: 'docs_hub.html' },
            { contour: 'Контур 3 · Инженерия', title: 'Инженерная лаборатория: X-Ray узла Солнышко, Сабля, Паровоз, конвейер и калькулятор 3–8м', url: 'engineering-lab.html' },
            { contour: 'Контур 3 · Фурнитура', title: '3D-Справочник фурнитуры: артикулы К, М, Ф, Г, А (подшипник Ф.1, болты Ф.13, щётки Г.3)', url: 'hardware-catalog.html' },
            { contour: 'Контур 4 · Академия', title: 'Академия стажёра: дорожная карта 14 дней, рабочее место и итоговый чек-лист аттестации', url: 'academy.html' },
            { contour: 'Контур 4 · Конфликтология', title: 'Спец-курс Конфликтология: формула 3 тактов, стоп-фразы, симулятор диалога и зачёт', url: 'conflictology.html' },
            { contour: 'Контур 4 · Тренажёры', title: 'Симулятор отгрузок Win11 (MAX Web, Реестр, счёт ООО ЗКК, Radist.Online) и Кейс №1 Владимир', url: 'dispatch-sim.html' }
        ];

        globalSearch.addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase().trim();
            if (!q) {
                deepResultsBox.style.display = 'none';
                deepResultsBox.innerHTML = '';
                return;
            }
            const vOrders = (window.CUPOL_VAULT_DEFAULT && window.CUPOL_VAULT_DEFAULT.customOrders) ? window.CUPOL_VAULT_DEFAULT.customOrders : [];
            const lOrders = JSON.parse(localStorage.getItem('cupol_custom_orders') || '[]');
            const customOrders = [...vOrders, ...lOrders.filter(lo => !vOrders.some(vo => vo.id === lo.id))]
                .map(o => ({ contour: 'Приказ (Канцелярия)', title: `${o.num} (${o.director}): ${o.title}`, url: 'orders-standards.html' }));

            const vKb = (window.CUPOL_VAULT_DEFAULT && window.CUPOL_VAULT_DEFAULT.customKb) ? window.CUPOL_VAULT_DEFAULT.customKb : [];
            const lKb = JSON.parse(localStorage.getItem('cupol_custom_kb') || '[]');
            const customKb = [...vKb, ...lKb.filter(lk => !vKb.some(vk => vk.id === lk.id))]
                .map(k => ({
                    contour: 'Пульт управления',
                    title: `${k.tag}: ${k.title}`,
                    url: k.target === 'conflict' ? 'conflictology.html' : (k.target === 'lemanapro' ? 'lemanapro.html' : 'simulator.html')
                }));
            const hits = [...customOrders, ...customKb, ...portalIndex].filter(item =>
                (item.contour + ' ' + item.title).toLowerCase().includes(q)
            );

            if (hits.length) {
                deepResultsBox.style.display = 'block';
                deepResultsBox.innerHTML = `<div style="background:rgba(20,28,47,0.92); border:1px solid rgba(229,199,107,0.38); padding:14px 18px;">
                    <div style="font-size:11px; color:#e5c76b; text-transform:uppercase; letter-spacing:1px; margin-bottom:8px;">Найдено по порталу (${hits.length})</div>
                    ${hits.map(h => `<a href="${h.url}" style="display:flex; justify-content:space-between; gap:12px; color:#f1f5f9; text-decoration:none; padding:7px 0; border-bottom:1px solid rgba(255,255,255,0.06); font-size:13.5px;"><span>→ ${h.title}</span><span style="color:#a89d8b; font-size:11.5px; white-space:nowrap;">${h.contour}</span></a>`).join('')}
                </div>`;
            } else {
                deepResultsBox.style.display = 'block';
                deepResultsBox.innerHTML = `<div style="background:rgba(20,28,47,0.85); border:1px solid rgba(251,113,133,0.35); padding:12px 18px; font-size:13px; color:#fb7185;">По запросу «${q}» совпадений не найдено. Попробуйте другое ключевое слово.</div>`;
            }
        });
    }
    // 2. ЕДИНАЯ ШАПКА (1400px) И СЕРО-БРОНЗОВЫЙ ЛОГОТИП CUPOL365
    const headerEl = document.querySelector('header');
    if (headerEl) {
        headerEl.style.cssText = 'position:fixed; top:0; left:0; right:0; height:80px; background:rgba(11, 15, 25, 0.88); backdrop-filter:blur(14px); border-bottom:1px solid rgba(255, 255, 255, 0.08); display:flex; align-items:center; justify-content:center; padding:0 24px; z-index:100; box-sizing:border-box;';
        let inner = headerEl.querySelector('.header-inner, .unified-header-inner');
        if (!inner) {
            inner = document.createElement('div');
            inner.className = 'unified-header-inner';
            while (headerEl.firstChild) {
                inner.appendChild(headerEl.firstChild);
            }
            headerEl.appendChild(inner);
        }
        inner.style.cssText = 'width:100%; max-width:1400px; height:80px; display:flex; align-items:center; justify-content:space-between; margin:0 auto; padding:0; box-sizing:border-box;';
    }

    const logoTargets = document.querySelectorAll('.logo-placeholder, .brand-logo');
    logoTargets.forEach(el => {
        el.style.cssText = 'display:inline-flex; align-items:center; gap:14px; cursor:pointer; user-select:none; transition:0.3s ease; margin:0; padding:0; text-decoration:none; flex-shrink:0;';
        el.onclick = () => window.location.href = 'index.html';
        el.onmouseenter = () => el.style.filter = 'drop-shadow(0 0 10px rgba(168, 157, 139, 0.45))';
        el.onmouseleave = () => el.style.filter = 'none';
        el.innerHTML = `
            <img src="media/LOGO.png" alt="CUPOL365" style="height:52px; width:auto; display:block; filter:saturate(1.15) contrast(1.12) brightness(1.02);">
            <div style="display:flex; align-items:center; gap:9px; font-family:'Segoe UI Light', 'Inter', -apple-system, sans-serif;">
                <span style="font-family:'Segoe UI Light', 'Inter', sans-serif; font-size:18px; font-weight:200; letter-spacing:4.5px; line-height:1; color:#a89d8b;">CUPOL</span>
                <span style="font-family:'Segoe UI Light', 'Inter', sans-serif; font-size:11px; font-weight:300; letter-spacing:2px; line-height:1; padding:3px 8px; color:#a89d8b; background:rgba(168, 157, 139, 0.08); border:1px solid rgba(168, 157, 139, 0.32); border-radius:2px;">365</span>
            </div>
        `;
    });
    // 3. АВТОМАТИЧЕСКОЕ ОКНО ОБЯЗАТЕЛЬНОГО ОЗНАКОМЛЕНИЯ СО ВСЕМИ НОВЫМИ ПРИКАЗАМИ И ПОЛОЖЕНИЯМИ
    let curStaff = null;
    try { curStaff = JSON.parse(localStorage.getItem('cupol_active_user') || 'null'); } catch (e) {}

    const baseMandatoryDocs = [
        { key: 'polozhenie_oznak_2026_12_08', title: 'Положение от 08.12.2026 о порядке ознакомления с приказами и ЛНА', summary: 'Обязательное ознакомление всех сотрудников в течение 1 рабочего дня с момента публикации (для новых сотрудников - 1 месяц).' },
        { key: 'polozhenie_deliv_2026_12_08', title: 'Положение от 08.12.2026 об организации и согласовании доставки заказов', summary: 'Стоимость доставки в договор не включается (без согласования с РОП); адресная доставка МСК/МО, НСК, НВКЗ - 30 000 / 35 000 ₽; бесплатное хранение в ПЭК - 2 дня; вес элемента <= 30 кг.' },
        { key: 'polozhenie_montazh_2026_12_18', title: 'Положение от 18.12.2026 об организации и согласовании монтажных работ', summary: 'Выездной шеф-монтаж 15 000 ₽/день, монтаж бригадой 25%, перепад основания для 1/2 открывания <= 3 мм, запрет крепления на грунт (кроме «Бюджет»), обязательный Акт приёмки на объекте.' }
    ];

    const dynamicMandatoryDocs = (() => {
        try {
            const vOrd = (window.CUPOL_VAULT_DEFAULT && window.CUPOL_VAULT_DEFAULT.customOrders) ? window.CUPOL_VAULT_DEFAULT.customOrders : [];
            const lOrd = JSON.parse(localStorage.getItem('cupol_custom_orders') || '[]');
            const merged = [...lOrd, ...vOrd.filter(vo => !lOrd.some(lo => lo.id === vo.id))];
            return merged.map(o => ({
                key: 'custom_ord_' + o.id,
                title: `${o.num} от ${o.date} (${o.director}) - ${o.title}`,
                summary: o.text
            }));
        } catch (e) { return []; }
    })();

    const allMandatoryDocs = [...baseMandatoryDocs, ...dynamicMandatoryDocs];
    const targetAckKeys = allMandatoryDocs.map(d => d.key);

    const unsignedDocs = (() => {
        if (!curStaff || !curStaff.fullName) return [];
        try {
            const vAcks = (window.CUPOL_VAULT_DEFAULT && window.CUPOL_VAULT_DEFAULT.orderAcks) ? window.CUPOL_VAULT_DEFAULT.orderAcks : {};
            const lAcks = JSON.parse(localStorage.getItem('cupol_order_acks') || '{}');
            return allMandatoryDocs.filter(doc => {
                const list = [...(vAcks[doc.key] || []), ...(lAcks[doc.key] || [])];
                return !list.some(r => r.fio.toLowerCase() === curStaff.fullName.toLowerCase());
            });
        } catch (e) { return []; }
    })();

    if (unsignedDocs.length > 0) {
        const roleLabels = { trainee: 'Стажёр', specialist: 'Специалист', lead: 'Руководитель / Наставник', sysadmin: 'Специалист · Администратор базы знаний' };
        const autoFio = curStaff.fullName;
        const autoRole = `${curStaff.dept} · ${roleLabels[curStaff.role] || curStaff.role}`;
        const docsCardsHtml = unsignedDocs.map((d, idx) => `
            <div style="background:#070a12; border:1px solid rgba(229,199,107,0.35); border-left:3px solid ${idx % 2 === 0 ? '#e5c76b' : '#fb7185'}; padding:11px 14px; font-size:12.5px; color:#f1f5f9; line-height:1.5; margin-bottom:10px;">
                <strong style="color:${idx % 2 === 0 ? '#e5c76b' : '#fb7185'};">${idx + 1}. ${d.title}:</strong><br>
                <span style="white-space:pre-line;">${d.summary}</span>
            </div>
        `).join('');

        const overlay = document.createElement('div');
        overlay.id = 'urgentOrderModal';
        overlay.style.cssText = 'position:fixed; inset:0; background:rgba(5, 8, 15, 0.93); backdrop-filter:blur(12px); z-index:9999; display:flex; align-items:center; justify-content:center; padding:20px; font-family:Inter, -apple-system, sans-serif;';
        overlay.innerHTML = `
            <div style="max-width:740px; width:100%; max-height:92vh; overflow-y:auto; background:#0f1626; border:1px solid #fb7185; box-shadow:0 0 45px rgba(251,113,133,0.28); padding:26px 28px; color:#f1f5f9;">
                <div style="display:inline-block; font-size:11px; letter-spacing:1.1px; color:#fb7185; border:1px solid rgba(251,113,133,0.45); background:rgba(251,113,133,0.1); padding:4px 10px; margin-bottom:10px;">НОВЫЕ НОРМАТИВНЫЕ АКТЫ (${unsignedDocs.length}) · ТРЕБУЕТСЯ ПОДПИСЬ</div>
                <h2 style="font-size:20px; font-weight:400; color:#e5c76b; margin-bottom:8px; line-height:1.35;">Обязательное ознакомление с приказами и положениями CUPOL365</h2>
                <div style="font-size:13px; color:#cbd5e1; line-height:1.5; margin-bottom:12px;">Ознакомьтесь со следующими документами (срок ознакомления - <strong>1 рабочий день</strong>):</div>
                ${docsCardsHtml}
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:14px;">
                    <div>
                        <label style="display:block; font-size:10.5px; color:#e5c76b; text-transform:uppercase; margin-bottom:4px;">ФИО сотрудника (Лист ознакомления)</label>
                        <input type="text" id="urgFioInp" value="${autoFio}" readonly style="width:100%; background:#070a12; border:1px solid rgba(229,199,107,0.4); color:#fff; padding:9px 11px; font-size:13px; outline:none;">
                    </div>
                    <div>
                        <label style="display:block; font-size:10.5px; color:#e5c76b; text-transform:uppercase; margin-bottom:4px;">Должность / Подразделение</label>
                        <input type="text" id="urgRoleInp" value="${autoRole}" readonly style="width:100%; background:#070a12; border:1px solid rgba(229,199,107,0.4); color:#fff; padding:9px 11px; font-size:13px; outline:none;">
                    </div>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:12px; justify-content:space-between; align-items:center;">
                    <a href="orders-standards.html" style="background:rgba(229,199,107,0.12); border:1px solid #e5c76b; color:#e5c76b; padding:10px 16px; font-size:12.5px; text-decoration:none;">Открыть полные тексты и .docx ↗</a>
                    <button id="ackUrgentBtn" style="background:#fb7185; border:1px solid #fb7185; color:#0b0f19; padding:10px 22px; font-size:13px; font-weight:400; cursor:pointer; font-family:inherit;">Подтвердить ознакомление и подписать Лист ✓</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        document.getElementById('ackUrgentBtn').onclick = function () {
            const store = JSON.parse(localStorage.getItem('cupol_order_acks') || '{}');
            const now = new Date().toLocaleString('ru-RU', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
            unsignedDocs.forEach(doc => {
                if (!store[doc.key]) store[doc.key] = [];
                if (!store[doc.key].some(r => r.fio.toLowerCase() === autoFio.toLowerCase())) {
                    store[doc.key].push({ fio: autoFio, role: autoRole, time: now });
                }
            });
            localStorage.setItem('cupol_order_acks', JSON.stringify(store));
            overlay.remove();
            if (typeof renderOrders === 'function') renderOrders();
        };
    }

    // 5. ЖИВЫЕ ЧАСЫ НОВОКУЗНЕЦК (+4 МСК) И МОСКВА В МАЯКЕ РАБОЧЕГО ВРЕМЕНИ
    const shiftBadge = document.querySelector('.shift-badge');
    if (shiftBadge) {
        const updateLiveClock = () => {
            const now = new Date();
            const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
            const mskTime = new Date(utcMs + 3 * 3600000);
            const nvkzTime = new Date(utcMs + 7 * 3600000);
            const fmt = (d) => d.toTimeString().slice(0, 8);
            shiftBadge.innerHTML = `<span style="color:#e5c76b; font-weight:400;">НВКЗ ${fmt(nvkzTime)}</span> · <span style="color:#f1f5f9;">МСК ${fmt(mskTime)}</span> &nbsp;|&nbsp; График сервиса: пн–пт до 15:00 МСК`;
        };
        updateLiveClock();
        setInterval(updateLiveClock, 1000);
    }

    // 6. КНОПКА ЛИЧНОГО КАБИНЕТА И ВЫПАДАЮЩИЙ МИНИ-КАБИНЕТ В ЕДИНОЙ ШАПКЕ
    const activeStaffUser = (() => {
        try { return JSON.parse(localStorage.getItem('cupol_active_user') || 'null'); }
        catch (e) { return null; }
    })();

    if (headerEl && !window.location.pathname.includes('profile.html')) {
        const innerBox = headerEl.querySelector('.unified-header-inner') || headerEl;
        const navContainer = innerBox.querySelector('.nav-menu, .nav-links');
        const profLink = document.createElement('button');
        profLink.type = 'button';
        profLink.style.cssText = 'position:relative; z-index:110; font-family:inherit; font-size:12px; letter-spacing:0.6px; color:#e5c76b; border:1px solid rgba(229,199,107,0.45); background:rgba(229,199,107,0.1); padding:7px 13px; cursor:pointer; transition:all 0.3s ease; white-space:nowrap;';
        profLink.textContent = activeStaffUser ? `👤 ${activeStaffUser.firstName} ▾` : '👤 Личный кабинет';
        profLink.onmouseenter = () => { profLink.style.background = '#e5c76b'; profLink.style.color = '#0b0f19'; };
        profLink.onmouseleave = () => { profLink.style.background = 'rgba(229,199,107,0.1)'; profLink.style.color = '#e5c76b'; };

        if (!activeStaffUser) {
            profLink.onclick = () => { window.location.href = 'profile.html'; };
        } else {
            profLink.onclick = (e) => {
                e.preventDefault();
                let pop = document.getElementById('headerCabPopover');
                if (pop) { pop.remove(); return; }

                const allProg = JSON.parse(localStorage.getItem('cupol_staff_progress') || '{}');
                const myP = allProg[activeStaffUser.id] || {};
                const stepsDone = [myP.examPassed, myP.conflictPassed, myP.case1Passed, myP.dispatchPassed].filter(Boolean).length;

                pop = document.createElement('div');
                pop.id = 'headerCabPopover';
                pop.style.cssText = 'position:fixed; top:76px; right:24px; width:300px; background:rgba(11,15,25,0.97); backdrop-filter:blur(14px); border:1px solid #e5c76b; box-shadow:0 16px 40px rgba(0,0,0,0.85); padding:16px; z-index:990; color:#f1f5f9; font-family:Inter, sans-serif;';
                pop.innerHTML = `
                    <div style="font-size:10px; color:#e5c76b; text-transform:uppercase; letter-spacing:1px; margin-bottom:4px;">Личный кабинет сотрудника</div>
                    <div style="font-size:15px; color:#ffffff; margin-bottom:2px;">${activeStaffUser.fullName}</div>
                    <div style="font-size:12px; color:#94a3b8; margin-bottom:12px;">${activeStaffUser.dept}</div>
                    <div style="background:rgba(20,28,47,0.8); border:1px solid rgba(255,255,255,0.08); padding:9px 11px; margin-bottom:12px; font-size:12px;">
                        <div style="display:flex; justify-content:space-between; margin-bottom:4px;"><span style="color:#a89d8b;">Аттестация и тренажёры:</span><strong style="color:#e5c76b;">${stepsDone} / 4</strong></div>
                        <div style="height:4px; background:rgba(255,255,255,0.08);"><div style="height:100%; width:${stepsDone * 25}%; background:#e5c76b;"></div></div>
                    </div>
                    <div style="display:flex; flex-direction:column; gap:7px;">
                        <a href="profile.html" style="display:block; text-align:center; background:rgba(229,199,107,0.14); border:1px solid #e5c76b; color:#e5c76b; padding:7px; font-size:12px; text-decoration:none;">Открыть полный кабинет и журнал →</a>
                        <button type="button" id="popLogoutBtn" style="background:none; border:1px solid rgba(251,113,133,0.45); color:#fb7185; padding:6px; font-size:11.5px; cursor:pointer;">Сменить сотрудника / Выйти</button>
                    </div>
                `;
                document.body.appendChild(pop);
                document.getElementById('popLogoutBtn').onclick = () => {
                    localStorage.removeItem('cupol_active_user');
                    window.location.href = 'profile.html';
                };
            };
        }

        if (navContainer) {
            navContainer.appendChild(profLink);
        } else {
            innerBox.appendChild(profLink);
        }
    }

    const qsMgrSelect = document.getElementById('qsMgr');
    if (qsMgrSelect && activeStaffUser && activeStaffUser.firstName) {
        const exists = Array.from(qsMgrSelect.options).some(o => o.value === activeStaffUser.firstName);
        if (!exists) {
            const opt = document.createElement('option');
            opt.value = activeStaffUser.firstName;
            opt.textContent = activeStaffUser.firstName;
            qsMgrSelect.prepend(opt);
        }
        qsMgrSelect.value = activeStaffUser.firstName;
    }

    // 7. ПОДКЛЮЧЕНИЕ DATA-VAULT И ИНТЕЛЛЕКТУАЛЬНОГО ИИ-ПРОВОДНИКА CUPOL-AI.JS
    if (!document.querySelector('script[src*="data-vault.js"]') && !window.CUPOL_VAULT_DEFAULT) {
        const vScript = document.createElement('script');
        vScript.src = 'data-vault.js';
        document.body.appendChild(vScript);
    }
    if (!document.querySelector('script[src*="cupol-ai.js"]')) {
        const aiScript = document.createElement('script');
        aiScript.src = 'cupol-ai.js';
        document.body.appendChild(aiScript);
    }

    // 8. СКВОЗНОЙ КОНТЕКСТНЫЙ МОСТ «ПОРТАЛ ↔ СИНКОРА»
    const urlP = new URLSearchParams(window.location.search);
    if (urlP.get('deal') || urlP.get('client') || urlP.get('track') || urlP.get('sum') || urlP.get('diam')) {
        const incoming = {
            deal: urlP.get('deal') || '',
            client: urlP.get('client') || '',
            manager: urlP.get('manager') || '',
            track: urlP.get('track') || '',
            sum: urlP.get('sum') || '',
            series: urlP.get('series') || 'polnopovorot',
            diam: urlP.get('diam') || ''
        };
        sessionStorage.setItem('cupol_active_deal', JSON.stringify(incoming));
    }

    let activeDeal = null;
    try { activeDeal = JSON.parse(sessionStorage.getItem('cupol_active_deal') || 'null'); } catch (e) {}
    window.CUPOL_DEAL_CTX = activeDeal;

    if (activeDeal && (activeDeal.deal || activeDeal.client || activeDeal.track || activeDeal.sum)) {
        const bar = document.createElement('div');
        bar.id = 'sincoraGlobalStrip';
        bar.style.cssText = 'max-width:1400px; margin:0 auto 14px auto; background:linear-gradient(90deg, rgba(229,199,107,0.14), rgba(20,28,47,0.88)); border:1px solid rgba(229,199,107,0.45); padding:9px 16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; font-size:12.5px; color:#f1f5f9;';
        const infoParts = [
            activeDeal.deal ? `Заказ № <strong style="color:#e5c76b;">${activeDeal.deal}</strong>` : '',
            activeDeal.client ? `Клиент: <strong>${activeDeal.client}</strong>` : '',
            activeDeal.track ? `Трек: <code style="color:#e5c76b;">${activeDeal.track}</code>` : '',
            activeDeal.sum ? `Остаток: <strong>${activeDeal.sum} ₽</strong>` : ''
        ].filter(Boolean).join(' · ');

        bar.innerHTML = `
            <div>⚡ <strong>Сделка из Синкоры:</strong> ${infoParts}</div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                <a href="scripts-hub.html" style="color:#e5c76b; border:1px solid rgba(229,199,107,0.4); padding:3px 9px; text-decoration:none; font-size:11.5px;">Скрипты</a>
                <a href="constructor.html" style="color:#e5c76b; border:1px solid rgba(229,199,107,0.4); padding:3px 9px; text-decoration:none; font-size:11.5px;">Бланк ПЭК А4</a>
                <a href="logistic.html" style="color:#e5c76b; border:1px solid rgba(229,199,107,0.4); padding:3px 9px; text-decoration:none; font-size:11.5px;">Заявка логисту</a>
                <a href="docs_hub.html" style="color:#e5c76b; border:1px solid rgba(229,199,107,0.4); padding:3px 9px; text-decoration:none; font-size:11.5px;">Техпаспорт</a>
                <button type="button" id="clearGlobalDealBtn" style="background:none; border:1px solid rgba(251,113,133,0.4); color:#fb7185; padding:3px 8px; font-size:11px; cursor:pointer;">✕ Снять</button>
            </div>
        `;
        const mainContainer = document.querySelector('main');
        if (mainContainer) mainContainer.prepend(bar);
        document.getElementById('clearGlobalDealBtn').onclick = () => {
            sessionStorage.removeItem('cupol_active_deal');
            bar.remove();
        };
    }
});

window.CLOUD_VAULT_TUNNEL = 'https://' + 'corsproxy.io/?key=cad75014&url=' + encodeURIComponent('https://' + 'steep-cloud-f3fd.migacheva1997.workers.dev/vault');

window.syncCloudVaultDown = async function () {
    try {
        const r = await fetch(window.CLOUD_VAULT_TUNNEL + '&_t=' + Date.now());
        if (!r.ok) return;
        const cloud = await r.json();
        if (!cloud || !cloud.updatedAt) return;
        if (cloud.customOrders) localStorage.setItem('cupol_custom_orders', JSON.stringify(cloud.customOrders));
        if (cloud.customKb) localStorage.setItem('cupol_custom_kb', JSON.stringify(cloud.customKb));
        if (cloud.staffAccounts) localStorage.setItem('cupol_staff_accounts', JSON.stringify(cloud.staffAccounts));
        if (cloud.staffProgress) localStorage.setItem('cupol_staff_progress', JSON.stringify(cloud.staffProgress));
        if (cloud.orderAcks) localStorage.setItem('cupol_order_acks', JSON.stringify(cloud.orderAcks));
        if (cloud.excelRegistry) {
            const er = cloud.excelRegistry;
            if (Array.isArray(er.packed)) {
                er.rows = er.packed.map(p => ({ num: p[0], date: p[1], edo: p[2], upd: p[3], contact: p[4], phone: p[5], type: p[6], client: p[7], city: p[8], dome: p[9], sum: p[10], debt: p[11], track: p[12] }));
                delete er.packed;
            }
            localStorage.setItem('cupol_excel_registry', JSON.stringify(er));
        }
        if (cloud.structureOverrides) localStorage.setItem('cupol_structure_overrides', JSON.stringify(cloud.structureOverrides));
        if (cloud.structureExtra) localStorage.setItem('cupol_structure_extra', JSON.stringify(cloud.structureExtra));
        if (cloud.shipments) {
            const localShips = JSON.parse(localStorage.getItem('cupol_shipments_reg') || '[]');
            const mergedShips = cloud.shipments.map(cs => {
                const loc = localShips.find(ls => ls.id === cs.id);
                return (loc && loc.pdfData && !cs.pdfData) ? { ...cs, pdfData: loc.pdfData } : cs;
            });
            localStorage.setItem('cupol_shipments_reg', JSON.stringify(mergedShips));
        }
        localStorage.setItem('cupol_cloud_ts', cloud.updatedAt);

        if (typeof renderOrders === 'function') renderOrders();
        if (typeof loadSavedRegistry === 'function') loadSavedRegistry();
        if (typeof renderShipRegistry === 'function') renderShipRegistry();
        if (typeof renderLiveShipmentsStrip === 'function') renderLiveShipmentsStrip();
        if (typeof renderLpCards === 'function') renderLpCards();
        if (typeof renderLogCards === 'function') renderLogCards();
        if (typeof applySavedRoleOverrides === 'function') applySavedRoleOverrides();
    } catch (e) {}
};
window.syncCloudVaultDown();

window.pushCloudVaultUp = async function (pinCode) {
    const baseVault = window.CUPOL_VAULT_DEFAULT || { faq: [] };
    const rawShips = JSON.parse(localStorage.getItem('cupol_shipments_reg') || 'null') || baseVault.shipments || [];
    const lightShips = rawShips.map(({ pdfData, ...rest }) => rest);

    let lightExcel = JSON.parse(localStorage.getItem('cupol_excel_registry') || 'null');
    if (lightExcel && Array.isArray(lightExcel.rows)) {
        lightExcel = {
            updatedAt: lightExcel.updatedAt,
            fileName: lightExcel.fileName,
            packed: lightExcel.rows.slice(-450).map(r => [r.num, r.date, r.edo, r.upd, r.contact, r.phone, r.type, r.client, r.city, r.dome, r.sum, r.debt, r.track])
        };
    }

    const payload = {
        updatedAt: new Date().toISOString(),
        customOrders: JSON.parse(localStorage.getItem('cupol_custom_orders') || '[]'),
        customKb: JSON.parse(localStorage.getItem('cupol_custom_kb') || '[]'),
        staffAccounts: JSON.parse(localStorage.getItem('cupol_staff_accounts') || 'null') || baseVault.staffAccounts || [],
        staffProgress: JSON.parse(localStorage.getItem('cupol_staff_progress') || '{}'),
        orderAcks: JSON.parse(localStorage.getItem('cupol_order_acks') || '{}'),
        excelRegistry: lightExcel,
        structureOverrides: JSON.parse(localStorage.getItem('cupol_structure_overrides') || '{}'),
        structureExtra: JSON.parse(localStorage.getItem('cupol_structure_extra') || '[]'),
        shipments: lightShips
    };
    const r = await fetch(window.CLOUD_VAULT_TUNNEL + '&_t=' + Date.now(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pinCode || '3650', payload })
    });
    return r.ok;
};

window.exportCupolVault = function () {
    const baseVault = window.CUPOL_VAULT_DEFAULT || { faq: [] };
    const vOrders = baseVault.customOrders || [];
    const lOrders = JSON.parse(localStorage.getItem('cupol_custom_orders') || '[]');
    const mergedOrders = [...lOrders, ...vOrders.filter(vo => !lOrders.some(lo => lo.id === vo.id))];

    const vKb = baseVault.customKb || [];
    const lKb = JSON.parse(localStorage.getItem('cupol_custom_kb') || '[]');
    const mergedKb = [...lKb, ...vKb.filter(vk => !lKb.some(lk => lk.id === vk.id))];

    const staffAccounts = JSON.parse(localStorage.getItem('cupol_staff_accounts') || 'null') || baseVault.staffAccounts || [];
    const staffProgress = Object.assign({}, baseVault.staffProgress || {}, JSON.parse(localStorage.getItem('cupol_staff_progress') || '{}'));

    const vAcks = baseVault.orderAcks || {};
    const lAcks = JSON.parse(localStorage.getItem('cupol_order_acks') || '{}');
    const mergedAcks = Object.assign({}, vAcks);
    Object.keys(lAcks).forEach(k => {
        const baseList = mergedAcks[k] || [];
        const localList = lAcks[k] || [];
        mergedAcks[k] = [...baseList, ...localList.filter(lr => !baseList.some(br => br.fio.toLowerCase() === lr.fio.toLowerCase()))];
    });

    const shipments = JSON.parse(localStorage.getItem('cupol_shipments_reg') || 'null') || baseVault.shipments || [];

    const payload = {
        updatedAt: new Date().toISOString(),
        links: baseVault.links || {},
        faq: baseVault.faq || [],
        customOrders: mergedOrders,
        customKb: mergedKb,
        staffAccounts: staffAccounts,
        staffProgress: staffProgress,
        orderAcks: mergedAcks,
        shipments: shipments
    };

    const blob = new Blob(['window.CUPOL_VAULT_DEFAULT = ' + JSON.stringify(payload, null, 4) + ';\n'], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data-vault.js';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
};

document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('academy.html')) return;
    try {
        const mission = JSON.parse(localStorage.getItem('cupol_active_mission') || 'null');
        if (!mission) return;
        const savedPos = JSON.parse(localStorage.getItem('cupol_mission_pos') || 'null');
        const isMin = localStorage.getItem('cupol_mission_min') === '1';

        const dock = document.createElement('div');
        dock.id = 'traineeMissionDock';
        const posCss = savedPos
            ? `left:${savedPos.left}px; top:${savedPos.top}px;`
            : 'left:24px; bottom:24px;';
        dock.style.cssText = `position:fixed; ${posCss} width:${isMin ? '245px' : '350px'}; max-width:calc(100vw - 48px); background:rgba(11,15,25,0.96); backdrop-filter:blur(12px); border:1px solid #e5c76b; padding:11px 14px; z-index:940; box-shadow:0 14px 36px rgba(0,0,0,0.85); font-family:Inter, sans-serif; color:#f1f5f9;`;

        dock.innerHTML = `
            <div id="missionDragHead" title="Потяните мышкой, чтобы перенести плашку в любое место" style="display:flex; justify-content:space-between; align-items:center; cursor:move; user-select:none; margin-bottom:${isMin ? '0' : '6px'};">
                <span style="font-size:10.5px; color:#e5c76b; text-transform:uppercase; letter-spacing:0.9px;">⠿ Маршрут · Блок ${mission.idx}</span>
                <div style="display:flex; gap:5px;">
                    <button type="button" id="minMissionDock" title="Свернуть / развернуть" style="background:none; border:1px solid rgba(255,255,255,0.18); color:#cbd5e1; padding:1px 7px; cursor:pointer; font-size:11px;">${isMin ? '▢' : '-'}</button>
                    <button type="button" id="closeMissionDock" title="Закрыть подсказку" style="background:none; border:1px solid rgba(251,113,133,0.4); color:#fb7185; padding:1px 7px; cursor:pointer; font-size:11px;">✕</button>
                </div>
            </div>
            <div id="missionDockBody" style="display:${isMin ? 'none' : 'block'};">
                <div style="font-size:13.5px; color:#fff; margin-bottom:5px;">${mission.title}</div>
                <div style="font-size:12px; color:#cbd5e1; line-height:1.45; margin-bottom:10px;">${mission.task}</div>
                <a href="academy.html" style="display:inline-block; background:#e5c76b; color:#0b0f19; padding:6px 12px; font-size:12px; text-decoration:none;">← Вернуться в Академию к проверке</a>
            </div>
        `;
        document.body.appendChild(dock);

        const head = document.getElementById('missionDragHead');
        let dragging = false, offX = 0, offY = 0;
        head.onmousedown = (e) => {
            if (e.target.tagName === 'BUTTON') return;
            dragging = true;
            const r = dock.getBoundingClientRect();
            offX = e.clientX - r.left;
            offY = e.clientY - r.top;
            dock.style.bottom = 'auto';
            dock.style.right = 'auto';
        };
        window.addEventListener('mousemove', (e) => {
            if (!dragging) return;
            const nx = Math.max(8, Math.min(window.innerWidth - dock.offsetWidth - 8, e.clientX - offX));
            const ny = Math.max(86, Math.min(window.innerHeight - dock.offsetHeight - 8, e.clientY - offY));
            dock.style.left = nx + 'px';
            dock.style.top = ny + 'px';
        });
        window.addEventListener('mouseup', () => {
            if (!dragging) return;
            dragging = false;
            localStorage.setItem('cupol_mission_pos', JSON.stringify({ left: parseInt(dock.style.left, 10), top: parseInt(dock.style.top, 10) }));
        });

        document.getElementById('minMissionDock').onclick = () => {
            const body = document.getElementById('missionDockBody');
            const minBtn = document.getElementById('minMissionDock');
            const nextMin = body.style.display !== 'none';
            body.style.display = nextMin ? 'none' : 'block';
            minBtn.textContent = nextMin ? '▢' : '-';
            dock.style.width = nextMin ? '245px' : '350px';
            head.style.marginBottom = nextMin ? '0' : '6px';
            localStorage.setItem('cupol_mission_min', nextMin ? '1' : '0');
        };

        document.getElementById('closeMissionDock').onclick = () => {
            localStorage.removeItem('cupol_active_mission');
            localStorage.removeItem('cupol_mission_pos');
            localStorage.removeItem('cupol_mission_min');
            dock.remove();
        };
    } catch (e) {}
});