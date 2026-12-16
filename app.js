document.addEventListener('DOMContentLoaded', () => {
    // 1. СКВОЗНОЙ ЖИВОЙ ПОИСК ПО 4 КОНТУРАМ ПОРТАЛА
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
            { contour: 'Контур 1 · Приказы', title: 'Реквизиты ИП Гутфройнд В.В. (Банк Точка, ИНН 421717411105, агентский договор ООО ЗКК)', url: 'orders-standards.html' },
            { contour: 'Контур 1 · Структура', title: 'Штатная структура и матрица эскалации CUPOL365: Косинов Д.А., Гутфройнд В.В., Муравлев Р.В., Прокопьев М.С.', url: 'structure.html' },
            { contour: 'Контур 2 · Юр. щит и Сроки', title: 'Договор присоединения (ст. 26.1 ЗоЗПП, 2 дня ПЭК), сроки изготовления (2–18 р.д.), сроки монтажа и 7 акций из Синкоры', url: 'legal-shield.html' },
            { contour: 'Контур 2 · Калькулятор [DEMO]', title: 'Пилотный калькулятор сделки, габаритов короба и проверки приказов (28.08, 03.09, 01.10)', url: 'deal-calculator.html' },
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
    // 3. ВСПЛЫВАЮЩЕЕ ОКНО ОБЯЗАТЕЛЬНОГО ОЗНАКОМЛЕНИЯ С ПОЛОЖЕНИЯМИ ОТ 08.12.2026
    const urgentBatchId = 'cupol_urgent_2026_12_08_polozheniya';
    const targetAckKeys = ['polozhenie_oznak_2026_12_08', 'polozhenie_deliv_2026_12_08'];
    let curStaff = null;
    try { curStaff = JSON.parse(localStorage.getItem('cupol_active_user') || 'null'); } catch (e) {}

    const isAlreadySignedByUser = (() => {
        if (!curStaff || !curStaff.fullName) return Boolean(localStorage.getItem(urgentBatchId));
        try {
            const acks = JSON.parse(localStorage.getItem('cupol_order_acks') || '{}');
            return targetAckKeys.every(k => (acks[k] || []).some(r => r.fio.toLowerCase() === curStaff.fullName.toLowerCase()));
        } catch (e) { return false; }
    })();

    if (!isAlreadySignedByUser) {
        const roleLabels = { trainee: 'Стажёр', specialist: 'Специалист', lead: 'Руководитель / Наставник', sysadmin: 'Специалист · Администратор базы знаний' };
        const autoFio = curStaff ? curStaff.fullName : '';
        const autoRole = curStaff ? `${curStaff.dept} · ${roleLabels[curStaff.role] || curStaff.role}` : '';
        const staffSeed = [
            { id: 'st_1', fullName: 'Головачева Анастасия', firstName: 'Анастасия', dept: 'Клиентский Сервис', role: 'lead', pin: '1001' },
            { id: 'st_2', fullName: 'Ширяева Елизавета', firstName: 'Елизавета', dept: 'Клиентский Сервис', role: 'specialist', pin: '1002' },
            { id: 'st_3', fullName: 'Мигачева Ольга', firstName: 'Ольга', dept: 'Клиентский Сервис', role: 'sysadmin', pin: '1003' },
            { id: 'st_4', fullName: 'Проскурина Юлия', firstName: 'Юлия', dept: 'Логистика и Производство', role: 'specialist', pin: '1004' }
        ];
        const staffList = (() => {
            try {
                const vS = (window.CUPOL_VAULT_DEFAULT && window.CUPOL_VAULT_DEFAULT.staffAccounts) ? window.CUPOL_VAULT_DEFAULT.staffAccounts : staffSeed;
                const lS = JSON.parse(localStorage.getItem('cupol_staff_accounts') || 'null');
                return lS || vS;
            } catch (e) { return staffSeed; }
        })();

        const quickLoginHtml = curStaff ? '' : `
            <div style="background:rgba(229,199,107,0.08); border:1px solid rgba(229,199,107,0.4); padding:12px 14px; margin-bottom:14px;">
                <div style="font-size:11px; color:#e5c76b; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:8px;">👤 Быстрый вход в Личный кабинет для автоподписи</div>
                <div style="display:grid; grid-template-columns:1.3fr 0.7fr auto; gap:8px; align-items:center;">
                    <select id="urgStaffSel" style="background:#070a12; border:1px solid rgba(229,199,107,0.35); color:#fff; padding:8px 10px; font-size:12.5px; outline:none;">
                        ${staffList.map(s => `<option value="${s.id}">${s.fullName}</option>`).join('')}
                    </select>
                    <input type="password" id="urgStaffPin" maxlength="4" placeholder="PIN" style="background:#070a12; border:1px solid rgba(229,199,107,0.35); color:#fff; padding:8px 10px; font-size:12.5px; text-align:center; letter-spacing:3px; outline:none;" onkeydown="if(event.key==='Enter') document.getElementById('urgQuickLoginBtn').click()">
                    <button type="button" id="urgQuickLoginBtn" style="background:#e5c76b; border:none; color:#0b0f19; padding:8px 14px; font-size:12.5px; cursor:pointer; font-family:inherit; white-space:nowrap;">Войти ✓</button>
                </div>
                <div id="urgLoginMsg" style="font-size:11.5px; color:#fb7185; margin-top:5px;"></div>
            </div>
        `;

        const overlay = document.createElement('div');
        overlay.id = 'urgentOrderModal';
        overlay.style.cssText = 'position:fixed; inset:0; background:rgba(5, 8, 15, 0.93); backdrop-filter:blur(12px); z-index:9999; display:flex; align-items:center; justify-content:center; padding:20px; font-family:Inter, -apple-system, sans-serif;';
        overlay.innerHTML = `
            <div style="max-width:740px; width:100%; max-height:92vh; overflow-y:auto; background:#0f1626; border:1px solid #fb7185; box-shadow:0 0 45px rgba(251,113,133,0.28); padding:26px 28px; color:#f1f5f9;">
                <div style="display:inline-block; font-size:11px; letter-spacing:1.1px; color:#fb7185; border:1px solid rgba(251,113,133,0.45); background:rgba(251,113,133,0.1); padding:4px 10px; margin-bottom:10px;">НОВЫЕ ПОЛОЖЕНИЯ ОТ 08.12.2026 · КОГАН ЕВГЕНИЙ (РУКОВОДИТЕЛЬ ОП МСК)</div>
                <h2 style="font-size:20px; font-weight:400; color:#e5c76b; margin-bottom:8px; line-height:1.35;">Обязательное ознакомление с нормативными актами CUPOL365</h2>
                <div style="font-size:13px; color:#cbd5e1; line-height:1.5; margin-bottom:12px;">Вступили в силу два ключевых Положения (срок ознакомления — <strong>1 рабочий день</strong>):</div>
                <div style="background:#070a12; border:1px solid rgba(229,199,107,0.35); border-left:3px solid #e5c76b; padding:11px 14px; font-size:12.5px; color:#f1f5f9; line-height:1.5; margin-bottom:10px;">
                    <strong style="color:#e5c76b;">1. Положение о порядке ознакомления с приказами и ЛНА:</strong><br>
                    Обязательное ознакомление всех сотрудников в течение 1 рабочего дня с момента публикации (для новых сотрудников — 1 месяц). Отсутствие отметки не освобождает от ответственности.
                </div>
                <div style="background:#070a12; border:1px solid rgba(251,113,133,0.35); border-left:3px solid #fb7185; padding:11px 14px; font-size:12.5px; color:#f1f5f9; line-height:1.5; margin-bottom:14px;">
                    <strong style="color:#fb7185;">2. Положение об организации и согласовании доставки заказов:</strong><br>
                    • Запрещено включать стоимость доставки в договор (исключение — риск потери сделки по согласованию с РОПом).<br>
                    • Адресная доставка Купол365 (МСК/МО, НСК, НВКЗ): <strong>30 000 ₽</strong> (круглые) / <strong>35 000 ₽</strong> (овальные).<br>
                    • Бесплатное хранение в терминале ТК ПЭК — <strong>2 дня</strong>; при разгрузке короба макс. вес элемента &le; 30 кг; трек клиенту — в течение 2 дней, при неоплате — блокировка выдачи до прибытия.
                </div>
                ${quickLoginHtml}
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:14px;">
                    <div>
                        <label style="display:block; font-size:10.5px; color:#e5c76b; text-transform:uppercase; margin-bottom:4px;">ФИО сотрудника (Лист ознакомления)</label>
                        <input type="text" id="urgFioInp" value="${autoFio}" placeholder="Автоподхват после входа по PIN..." style="width:100%; background:#070a12; border:1px solid rgba(229,199,107,0.4); color:#fff; padding:9px 11px; font-size:13px; outline:none;">
                    </div>
                    <div>
                        <label style="display:block; font-size:10.5px; color:#e5c76b; text-transform:uppercase; margin-bottom:4px;">Должность / Подразделение</label>
                        <input type="text" id="urgRoleInp" value="${autoRole}" placeholder="Автоподхват должности..." style="width:100%; background:#070a12; border:1px solid rgba(229,199,107,0.4); color:#fff; padding:9px 11px; font-size:13px; outline:none;">
                    </div>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:12px; justify-content:space-between; align-items:center;">
                    <a href="orders-standards.html" style="background:rgba(229,199,107,0.12); border:1px solid #e5c76b; color:#e5c76b; padding:10px 16px; font-size:12.5px; text-decoration:none;">Открыть полные тексты и .docx ↗</a>
                    <button id="ackUrgentBtn" style="background:#fb7185; border:1px solid #fb7185; color:#0b0f19; padding:10px 22px; font-size:13px; font-weight:400; cursor:pointer; font-family:inherit;">Подтвердить ознакомление и подписать Лист ✓</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        const qLoginBtn = document.getElementById('urgQuickLoginBtn');
        if (qLoginBtn) {
            qLoginBtn.onclick = function () {
                const sid = document.getElementById('urgStaffSel').value;
                const pin = document.getElementById('urgStaffPin').value.trim();
                const found = staffList.find(s => s.id === sid);
                if (!found || found.pin !== pin) {
                    document.getElementById('urgLoginMsg').textContent = 'Неверный PIN-код сотрудника.';
                    return;
                }
                localStorage.setItem('cupol_active_user', JSON.stringify(found));
                document.getElementById('urgFioInp').value = found.fullName;
                document.getElementById('urgRoleInp').value = `${found.dept} · ${roleLabels[found.role] || found.role}`;
                document.getElementById('urgLoginMsg').style.color = '#e5c76b';
                document.getElementById('urgLoginMsg').textContent = `✓ Авторизация выполнена: ${found.fullName}. Нажмите «Подтвердить ознакомление» ниже.`;
            };
        }

        document.getElementById('ackUrgentBtn').onclick = function () {
            const fio = document.getElementById('urgFioInp').value.trim();
            const role = document.getElementById('urgRoleInp').value.trim() || 'Сотрудник CUPOL365';
            if (!fio) {
                alert('Войдите в Личный кабинет по PIN выше или укажите ваши ФИО, чтобы запись попала в Лист ознакомления.');
                return;
            }
            const store = JSON.parse(localStorage.getItem('cupol_order_acks') || '{}');
            const now = new Date().toLocaleString('ru-RU', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
            targetAckKeys.forEach(k => {
                if (!store[k]) store[k] = [];
                if (!store[k].some(r => r.fio.toLowerCase() === fio.toLowerCase())) {
                    store[k].push({ fio, role, time: now });
                }
            });
            localStorage.setItem('cupol_order_acks', JSON.stringify(store));
            localStorage.setItem(urgentBatchId, now);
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

    // 6. КНОПКА ЛИЧНОГО КАБИНЕТА В ЕДИНОЙ ШАПКЕ И АВТОПОДСТАНОВКА ИМЕНИ
    const activeStaffUser = (() => {
        try { return JSON.parse(localStorage.getItem('cupol_active_user') || 'null'); }
        catch (e) { return null; }
    })();

    if (headerEl && !window.location.pathname.includes('profile.html')) {
        const innerBox = headerEl.querySelector('.unified-header-inner') || headerEl;
        const navContainer = innerBox.querySelector('.nav-menu, .nav-links');
        const profLink = document.createElement('a');
        profLink.href = 'profile.html';
        profLink.style.cssText = 'font-size:12px; letter-spacing:0.6px; color:#e5c76b; border:1px solid rgba(229,199,107,0.45); background:rgba(229,199,107,0.1); padding:7px 13px; text-decoration:none; transition:all 0.3s ease; white-space:nowrap;';
        profLink.textContent = activeStaffUser ? `👤 ${activeStaffUser.firstName}` : '👤 Личный кабинет';
        profLink.onmouseenter = () => { profLink.style.background = '#e5c76b'; profLink.style.color = '#0b0f19'; };
        profLink.onmouseleave = () => { profLink.style.background = 'rgba(229,199,107,0.1)'; profLink.style.color = '#e5c76b'; };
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

    const payload = {
        updatedAt: new Date().toISOString(),
        links: baseVault.links || {},
        faq: baseVault.faq || [],
        customOrders: mergedOrders,
        customKb: mergedKb,
        staffAccounts: staffAccounts,
        staffProgress: staffProgress,
        orderAcks: mergedAcks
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