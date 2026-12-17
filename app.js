const tg = window.Telegram ? window.Telegram.WebApp : null;
if (tg) tg.expand();

const DEV_PIN = "7777";
const SECRET_SALT = "DOLGYM_SECRET_2026";

function initTelegramUser() {
    const user = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (user) {
        const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ');
        document.getElementById('prof-name').innerText = `•${fullName}•`;
        if (user.photo_url) {
            document.getElementById('header-avatar').src = user.photo_url;
            document.getElementById('prof-avatar').src = user.photo_url;
        }
    }
}
initTelegramUser();

const GIFTS = [
    { id: 1, name: "Мишка", icon: "🧸", price: 17 },
    { id: 2, name: "Сердце", icon: "💝", price: 24 },
    { id: 3, name: "Сердце+", icon: "💖", price: 26 },
    { id: 4, name: "Роза", icon: "🌹", price: 45 },
    { id: 5, name: "Торт", icon: "🎂", price: 90 },
    { id: 6, name: "Пальма VI", icon: "🌴", price: 250 },
    { id: 7, name: "Аллигатор", icon: "🐊", price: 550 },
    { id: 8, name: "Виски", icon: "🥃", price: 900 },
    { id: 9, name: "Спорткар VI", icon: "🏎", price: 1800 },
    { id: 10, name: "Шампанское", icon: "🍾", price: 3200 },
    { id: 11, name: "Особняк VI", icon: "🏝", price: 6500 },
    { id: 12, name: "Бочка 100 лет", icon: "🏺", price: 15000 }
];

const CASES_DATA = [
    { id: 'c_free', cat: 'free', title: 'Подарок дня', icon: '🎁', price: 0, pool: [1, 2, 3, 4] },
    { id: 'c_dev1', cat: 'dev', title: 'На развитие', icon: '🎒', price: 10, pool: [1, 2, 3, 4] },
    { id: 'c_dev2', cat: 'dev', title: 'Школьный буст', icon: '⚡', price: 50, pool: [2, 3, 4, 5] },
    { id: 'c_gta1', cat: 'gta', title: 'Вайс-Сити', icon: '🌴', price: 300, pool: [5, 6, 7] },
    { id: 'c_gta2', cat: 'gta', title: 'Ограбление GTA VI', icon: '🏎', price: 1500, pool: [7, 9, 11] },
    { id: 'c_bar1', cat: 'bar', title: 'Барная стойка', icon: '🥃', price: 600, pool: [5, 7, 8] },
    { id: 'c_bar2', cat: 'bar', title: 'Ящик алкоголя VIP', icon: '🍾', price: 10000, pool: [8, 10, 12] }
];

const RATES = {
    DOLG: { mult: 1, dec: 0 },
    STARS: { mult: 0.55, dec: 0 },
    USD: { mult: 0.011, dec: 2 },
    TON: { mult: 0.0018, dec: 3 }
};

let balance = parseFloat(localStorage.getItem('dy_bal'));
if (isNaN(balance)) balance = 500;
let turnover = parseFloat(localStorage.getItem('dy_turn')) || 0;
let winsCount = parseInt(localStorage.getItem('dy_wins')) || 0;
let gamesCount = parseInt(localStorage.getItem('dy_games')) || 0;
let inventory = JSON.parse(localStorage.getItem('dy_inv') || '[]');

function saveStats() {
    localStorage.setItem('dy_bal', balance);
    localStorage.setItem('dy_turn', turnover);
    localStorage.setItem('dy_wins', winsCount);
    localStorage.setItem('dy_games', gamesCount);
    localStorage.setItem('dy_inv', JSON.stringify(inventory));
    renderBalance();
}

function addTurnover(bet, isWin) {
    turnover += bet;
    gamesCount++;
    if (isWin) winsCount++;
    saveStats();
}

function renderBalance() {
    const cur = document.getElementById('currency-select').value;
    const r = RATES[cur];
    document.getElementById('balance').innerText = (balance * r.mult).toFixed(r.dec);
    document.getElementById('prof-balance').innerText = Math.floor(balance);
    document.getElementById('stat-turnover').innerText = Math.floor(turnover) + ' Д.';
    document.getElementById('stat-wins').innerText = winsCount;
    const wr = gamesCount > 0 ? Math.round((winsCount / gamesCount) * 100) : 0;
    document.getElementById('stat-winrate').innerText = wr + '%';

    const pct = Math.min(100, (turnover / 10000) * 100);
    document.getElementById('rank-fill').style.width = pct + '%';
    document.getElementById('rank-left').innerText = turnover >= 10000 ? 'Макс. ранг!' : `ещё ${Math.floor(10000 - turnover)} Д.`;
}
renderBalance();

function claimQuickBonus() {
    if (balance < 50) { balance += 100; saveStats(); alert('+100 Д. начислено!'); }
    else alert('Бонус доступен, когда баланс меньше 50 Д.');
}

function switchTab(tabId, btn) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    if (btn) {
        document.querySelectorAll('.floating-nav button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }
    document.getElementById('tab-' + tabId).classList.add('active');
    if (tabId === 'cases') { closeCaseScreen(); renderCases('all'); }
    if (tabId === 'bonuses') renderCalendar();
}
function openGame(g) { switchTab(g, null); if (g === 'upgrade') renderUpgradeUI(); }
function openProfile() { switchTab('profile', null); renderProfileInv(); }

const FAKE_NAMES = ["мишаня", "Mell_163", "Директор", "Саня_VI", "Кот_777", "Артём"];
function pushLive(user, gift) {
    const track = document.getElementById('live-track');
    const el = document.createElement('div');
    el.className = 'live-item';
    el.innerHTML = `${gift.icon} <b>${user}</b> • <span style="color:#22c55e">${gift.price} Д.</span>`;
    track.prepend(el);
    if (track.children.length > 10) track.lastChild.remove();
}
for (let i = 0; i < 5; i++) pushLive(FAKE_NAMES[i], GIFTS[i]);
setInterval(() => {
    const u = FAKE_NAMES[Math.floor(Math.random() * FAKE_NAMES.length)];
    const g = GIFTS[Math.floor(Math.random() * GIFTS.length)];
    pushLive(u, g);
}, 4500);

let activeCase = null, caseMult = 1, isTurbo = false, isSpinning = false, lastWonBatch = [];

function filterCases(cat, btn) {
    document.querySelectorAll('.filter-pills .pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    renderCases(cat);
}

function renderCases(cat) {
    const cont = document.getElementById('cases-container');
    const filtered = cat === 'all' ? CASES_DATA : CASES_DATA.filter(c => c.cat === cat);
    cont.innerHTML = `<div class="cases-grid">` + filtered.map(c => `
        <div class="case-card" onclick="selectCase('${c.id}')">
            <div class="case-art">${c.icon}</div>
            <div class="case-title">${c.title}</div>
            <button class="btn btn-purple">${c.price === 0 ? 'Бесплатно' : c.price + ' Д.'}</button>
        </div>
    `).join('') + `</div>`;
}
renderCases('all');

function selectCase(id) {
    activeCase = CASES_DATA.find(c => c.id === id);
    document.getElementById('cases-container').style.display = 'none';
    document.querySelector('.filter-pills').style.display = 'none';
    document.getElementById('case-open-screen').style.display = 'block';
    document.getElementById('multi-drop-result').style.display = 'none';
    document.getElementById('open-case-icon').innerText = activeCase.icon;
    document.getElementById('open-case-title').innerText = activeCase.title;
    setCaseMult(1, document.querySelector('.x-btn'));
}

function closeCaseScreen() {
    document.getElementById('case-open-screen').style.display = 'none';
    document.getElementById('cases-container').style.display = 'block';
    document.querySelector('.filter-pills').style.display = 'flex';
}

function setCaseMult(m, btn) {
    if (isSpinning) return;
    caseMult = activeCase.price === 0 ? 1 : m;
    document.querySelectorAll('.x-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const total = activeCase.price * caseMult;
    document.getElementById('spin-case-btn').innerText = total === 0 ? 'Открыть бесплатно' : `Открыть за ${total} Д.`;
    buildRouletteRows();
}

function toggleTurbo() {
    isTurbo = !isTurbo;
    document.getElementById('turbo-btn').classList.toggle('active', isTurbo);
}

function buildRouletteRows() {
    const wrap = document.getElementById('roulettes-wrapper');
    wrap.innerHTML = '';
    for (let r = 0; r < caseMult; r++) {
        let stripHtml = '';
        for (let i = 0; i < 30; i++) {
            const gId = activeCase.pool[Math.floor(Math.random() * activeCase.pool.length)];
            const g = GIFTS.find(x => x.id === gId);
            stripHtml += `<div class="r-item" id="r-${r}-${i}"><span>${g.icon}</span><small style="font-size:10px;color:#94a3b8">${g.price} Д.</small></div>`;
        }
        wrap.innerHTML += `
            <div class="roulette-row">
                <div class="roulette-pointer-top">▼</div>
                <div class="roulette-strip" id="strip-${r}">${stripHtml}</div>
                <div class="roulette-pointer-bot">▲</div>
            </div>`;
    }
}
function spinCase() {
    if (isSpinning) return;
    if (activeCase.price === 0) {
        const lastFree = localStorage.getItem('dy_last_free');
        const today = new Date().toDateString();
        if (lastFree === today) return alert('Бесплатный кейс дня уже открыт! Приходи завтра.');
        localStorage.setItem('dy_last_free', today);
    }

    const totalCost = activeCase.price * caseMult;
    if (balance < totalCost) return alert('Не хватает Долгов (Д.)!');
    balance -= totalCost;
    isSpinning = true;
    document.getElementById('multi-drop-result').style.display = 'none';
    buildRouletteRows();

    lastWonBatch = [];
    const dur = isTurbo ? 350 : 2800;

    setTimeout(() => {
        for (let r = 0; r < caseMult; r++) {
            const winId = activeCase.pool[Math.floor(Math.random() * activeCase.pool.length)];
            const winGift = GIFTS.find(x => x.id === winId);
            lastWonBatch.push(winGift);

            const winSlot = document.getElementById(`r-${r}-24`);
            winSlot.innerHTML = `<span>${winGift.icon}</span><small style="font-size:10px;color:#fff">${winGift.price} Д.</small>`;
            winSlot.classList.add('win-slot');

            const strip = document.getElementById(`strip-${r}`);
            strip.style.transition = `transform ${dur}ms cubic-bezier(0.1, 0.85, 0.2, 1)`;
            strip.style.transform = `translateX(-${24 * 76 + 34}px)`;
        }
    }, 30);

    setTimeout(() => {
        isSpinning = false;
        const totalWinVal = lastWonBatch.reduce((s, g) => s + g.price, 0);
        addTurnover(totalCost, totalWinVal >= totalCost);
        lastWonBatch.forEach(g => pushLive("Ты", g));

        document.getElementById('won-items-list').innerHTML = lastWonBatch.map(g =>
            `<div class="mini-item"><div style="font-size:24px">${g.icon}</div><b>${g.name}</b><div>${g.price} Д.</div></div>`
        ).join('');

        document.getElementById('sell-all-dolg').innerText = `Продать (${totalWinVal} Д.)`;
        document.getElementById('sell-all-stars').innerText = `В ⭐️ (${Math.max(1, Math.round(totalWinVal * RATES.STARS.mult))})`;
        document.getElementById('sell-all-usd').innerText = `В $ (${(totalWinVal * RATES.USD.mult).toFixed(2)})`;
        document.getElementById('sell-all-ton').innerText = `В 💎 (${(totalWinVal * RATES.TON.mult).toFixed(3)})`;
        document.getElementById('multi-drop-result').style.display = 'block';
    }, dur + 150);
}

function sellAllWon(cur) {
    const sum = lastWonBatch.reduce((s, g) => s + g.price, 0);
    balance += sum;
    lastWonBatch = [];
    document.getElementById('currency-select').value = cur;
    saveStats();
    document.getElementById('multi-drop-result').style.display = 'none';
}

function keepAllWon() {
    inventory.push(...lastWonBatch);
    lastWonBatch = [];
    saveStats();
    document.getElementById('multi-drop-result').style.display = 'none';
    alert('Все подарки отправлены в инвентарь!');
}

let upgFrom = null, upgTo = null, upgMode = 'from', wheelRot = 0;

function renderUpgradeUI() {
    const grid = document.getElementById('upg-items-grid');
    if (upgMode === 'from') {
        document.getElementById('picker-title').innerText = 'Выбери свой подарок из инвентаря:';
        grid.innerHTML = inventory.length === 0
            ? '<div class="sub" style="grid-column:1/4">Инвентарь пуст — введи сумму с баланса выше!</div>'
            : inventory.map((g, i) => `<div class="mini-item" onclick="pickUpgFrom(${i})"><div style="font-size:22px">${g.icon}</div><b>${g.name}</b><div>${g.price} Д.</div></div>`).join('');
    } else {
        document.getElementById('picker-title').innerText = 'Выбери цель улучшения:';
        grid.innerHTML = GIFTS.map(g => `<div class="mini-item" onclick="pickUpgTo(${g.id})"><div style="font-size:22px">${g.icon}</div><b>${g.name}</b><div>${g.price} Д.</div></div>`).join('');
    }
    updateUpgWheel();
}

function toggleUpgMode(m) { upgMode = m; renderUpgradeUI(); }
function pickUpgFrom(idx) {
    upgFrom = { type: 'item', idx, price: inventory[idx].price, name: inventory[idx].name, icon: inventory[idx].icon };
    document.getElementById('slot-from-val').innerText = `${upgFrom.icon} ${upgFrom.price} Д.`;
    upgMode = 'to'; renderUpgradeUI();
}
function setUpgBetAmount() {
    const val = parseFloat(document.getElementById('upg-bet-input').value);
    if (val > 0) {
        upgFrom = { type: 'bal', price: val, name: val + ' Д.', icon: '💰' };
        document.getElementById('slot-from-val').innerText = `💰 ${val} Д.`;
    } else { upgFrom = null; document.getElementById('slot-from-val').innerText = 'Выбрать'; }
    updateUpgWheel();
}
function pickUpgTo(id) {
    const g = GIFTS.find(x => x.id === id);
    upgTo = { type: 'gift', gift: g, price: g.price, name: g.name, icon: g.icon };
    document.getElementById('slot-to-val').innerText = `${g.icon} ${g.price} Д.`;
    document.getElementById('wheel-center-icon').innerText = g.icon;
    document.getElementById('wheel-center-text').innerText = `${g.name} (${g.price} Д.)`;
    updateUpgWheel();
}
function setUpgMult(m) {
    if (!upgFrom) return alert('Сначала выбери ставку или подарок слева!');
    const targetPrice = Math.round(upgFrom.price * m);
    upgTo = { type: 'cash', price: targetPrice, name: `${targetPrice} Д.`, icon: '💎' };
    document.getElementById('slot-to-val').innerText = `💎 ${targetPrice} Д.`;
    document.getElementById('wheel-center-icon').innerText = '💎';
    document.getElementById('wheel-center-text').innerText = `${targetPrice} Д. (×${m})`;
    updateUpgWheel();
}

function updateUpgWheel() {
    const wheel = document.getElementById('wheel-circle');
    if (!upgFrom || !upgTo || upgTo.price <= upgFrom.price) {
        document.getElementById('upg-chance').innerText = '0 %';
        wheel.style.background = `conic-gradient(var(--purple) 0deg, var(--card2) 0deg)`;
        return 0;
    }
    const chance = Math.min(94, Math.max(1, Math.round((upgFrom.price / upgTo.price) * 95)));
    document.getElementById('upg-chance').innerText = chance + ' %';
    const deg = (chance / 100) * 360;
    wheel.style.background = `conic-gradient(var(--purple) ${deg}deg, var(--card2) ${deg}deg)`;
    return chance;
}

function runUpgrade() {
    const chance = updateUpgWheel();
    if (chance <= 0) return alert('Выбери ставку и цель дороже ставки!');
    if (upgFrom.type === 'bal' && balance < upgFrom.price) return alert('Не хватает Д. на балансе!');

    if (upgFrom.type === 'bal') balance -= upgFrom.price;
    else inventory.splice(upgFrom.idx, 1);

    const godLuck = document.getElementById('god-luck') && document.getElementById('god-luck').checked;
    const win = godLuck ? (Math.random() * 100 < 95) : (Math.random() * 100 < chance);

    const winDeg = (chance / 100) * 360;
    const stopAngle = win ? Math.random() * (winDeg - 4) + 2 : winDeg + Math.random() * (356 - winDeg) + 2;
    wheelRot += 1440 + (360 - stopAngle);
    document.getElementById('wheel-circle').style.transform = `rotate(${wheelRot}deg)`;

    setTimeout(() => {
        addTurnover(upgFrom.price, win);
        if (win) {
            if (upgTo.type === 'gift') { inventory.push(upgTo.gift); pushLive("Ты", upgTo.gift); }
            else { balance += upgTo.price; }
            document.getElementById('upg-status').innerText = `🎉 УСПЕХ! Получено: ${upgTo.name}`;
        } else {
            document.getElementById('upg-status').innerText = `💥 Не повезло в ${(100 - chance)}%...`;
        }
        upgFrom = null;
        document.getElementById('slot-from-val').innerText = 'Выбрать';
        document.getElementById('upg-bet-input').value = '';
        saveStats();
        renderUpgradeUI();
    }, 1250);
}

let cowDiff = 'easy', cowActive = false, cowBet = 0, cowStep = 0, cowChance = 95, cowWin = 0;

function setCowDiff(d, btn) {
    if (cowActive) return;
    cowDiff = d;
    document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    cowChance = d === 'easy' ? 95 : d === 'med' ? 75 : 40;
    document.getElementById('cow-chance').innerText = cowChance + '%';
}

function startCow() {
    cowBet = parseFloat(document.getElementById('cow-bet').value);
    if (isNaN(cowBet) || cowBet <= 0 || cowBet > balance) return alert('Неверная ставка!');
    balance -= cowBet; saveStats();

    cowActive = true; cowStep = 0; cowWin = cowBet;
    cowChance = cowDiff === 'easy' ? 95 : cowDiff === 'med' ? 75 : 40;
    updateCowUI('Коровка на старте! Жми «Сделать шаг» или «Собрать».');
    document.getElementById('cow-start-controls').style.display = 'none';
    document.getElementById('cow-play-controls').style.display = 'grid';
}

function stepCow() {
    if (!cowActive) return;
    const win = Math.random() * 100 < cowChance;
    if (!win) {
        cowActive = false;
        addTurnover(cowBet, false);
        document.getElementById('cow-msg').innerText = `💥 Провалилась в люк на шаге ${cowStep + 1}!`;
        document.getElementById('cow-start-controls').style.display = 'block';
        document.getElementById('cow-play-controls').style.display = 'none';
        return;
    }

    cowStep++;
    if (cowDiff === 'easy') {
        cowWin = +(cowWin * 1.19).toFixed(2);
        cowChance = +(cowChance * 0.98).toFixed(1);
    } else if (cowDiff === 'med') {
        cowWin = +(cowWin * 1.45).toFixed(2);
        cowChance = +(cowChance * 0.95).toFixed(1);
    } else {
        const mult = cowStep === 1 ? 1.5 : (1.5 + (cowStep - 1) * 1.5);
        cowWin = +(cowWin * mult).toFixed(2);
        cowChance = +(cowChance * 0.92).toFixed(1);
    }
    updateCowUI(`✅ Шаг ${cowStep} пройден!`);
}

function collectCow() {
    if (!cowActive) return;
    cowActive = false;
    balance += cowWin;
    addTurnover(cowBet, cowWin > cowBet);
    document.getElementById('cow-msg').innerText = `💰 Забрано ${cowWin.toFixed(2)} Д.!`;
    document.getElementById('cow-start-controls').style.display = 'block';
    document.getElementById('cow-play-controls').style.display = 'none';
}

function updateCowUI(msg) {
    document.getElementById('cow-step').innerText = cowStep;
    document.getElementById('cow-chance').innerText = cowChance + '%';
    document.getElementById('cow-mult').innerText = (cowWin / cowBet).toFixed(2) + 'x';
    document.getElementById('cow-collect-btn').innerText = `Собрать (${cowWin.toFixed(2)} Д.)`;
    document.getElementById('cow-msg').innerText = msg;

    const track = document.getElementById('hatches-track');
    track.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const active = (cowStep % 5) === i;
        track.innerHTML += `<div class="hatch ${active ? 'active-cow' : ''}">${active ? '🐮' : '🕳️'}</div>`;
    }
}

let rocketTimer = null, rMult = 1.00, rCrash = 1.00, rBet = 0, rFlying = false;

function toggleRocket() {
    const btn = document.getElementById('rocket-btn'), multEl = document.getElementById('rocket-mult'), status = document.getElementById('rocket-status'), flyer = document.getElementById('rocket-flyer');
    if (!rFlying) {
        rBet = parseFloat(document.getElementById('rocket-bet').value);
        if (isNaN(rBet) || rBet <= 0 || rBet > balance) return alert('Неверная ставка!');
        balance -= rBet; saveStats();

        rFlying = true; rMult = 1.00;
        rCrash = Math.random() < 0.12 ? 1.02 : parseFloat((1 / (1 - Math.random())).toFixed(2));
        if (rCrash > 25) rCrash = 25.00;

        multEl.style.color = 'var(--green)';
        btn.innerText = 'Забрать'; btn.className = 'btn btn-green';
        status.innerText = 'Корова летит! Жми «Забрать» по чутью...';

        rocketTimer = setInterval(() => {
            rMult = +(rMult + 0.015 * rMult).toFixed(2);
            multEl.innerText = rMult.toFixed(2) + 'x';
            flyer.style.transform = `translateY(-${Math.min(35, (rMult - 1) * 8)}px)`;
            btn.innerText = `Забрать (${(rBet * rMult).toFixed(1)} Д.)`;

            if (rMult >= rCrash) {
                clearInterval(rocketTimer); rFlying = false;
                addTurnover(rBet, false);
                multEl.style.color = 'var(--red)';
                multEl.innerText = `Сломалась на ${rCrash}x`;
                flyer.style.transform = 'translateY(0)';
                status.innerText = '💥 Ракета развалилась!';
                btn.innerText = 'Запустить ракету'; btn.className = 'btn btn-purple';
            }
        }, 120);
    } else {
        clearInterval(rocketTimer); rFlying = false;
        const win = +(rBet * rMult).toFixed(2);
        balance += win; addTurnover(rBet, true);
        flyer.style.transform = 'translateY(0)';
        status.innerText = `🎉 Успел спрыгнуть! Выигрыш: +${win} Д.`;
        btn.innerText = 'Запустить ракету'; btn.className = 'btn btn-purple';
    }
}

function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    const today = new Date().getDate();
    document.getElementById('today-date-label').innerText = `${today} декабря`;
    const claimed = JSON.parse(localStorage.getItem('dy_advent') || '[]');
    grid.innerHTML = '';
    for (let d = 1; d <= 28; d++) {
        const isToday = d === today;
        const isDone = claimed.includes(d);
        grid.innerHTML += `
            <div class="cal-day ${isToday ? 'today' : ''} ${isDone ? 'claimed' : ''}" onclick="claimAdventDay(${d})">
                <div class="cal-num">${d} ${isDone ? '✓' : ''}</div>
                <div class="cal-icon">${d % 3 === 0 ? '🎁' : d % 2 === 0 ? '🧸' : '💰'}</div>
                <div class="cal-prize">+${d * 15} Д.</div>
            </div>`;
    }
}

function claimTodayAdvent() { claimAdventDay(new Date().getDate()); }

function claimAdventDay(d) {
    const today = new Date().getDate();
    if (d !== today) return alert(`Этот подарок откроется ${d} числа!`);
    let claimed = JSON.parse(localStorage.getItem('dy_advent') || '[]');
    if (claimed.includes(d)) return alert('Сегодняшний подарок уже забран!');
    claimed.push(d); localStorage.setItem('dy_advent', JSON.stringify(claimed));
    const prize = d * 15;
    balance += prize; saveStats(); renderCalendar();
    alert(`🎉 Адвент-подарок за ${d} число: +${prize} Д.!`);
}

function renderProfileInv() {
    const list = document.getElementById('profile-inv-grid');
    list.innerHTML = inventory.length === 0
        ? '<div class="sub" style="grid-column:1/3">Пока пусто. Открой кейс!</div>'
        : inventory.map((g, i) => `
            <div class="case-card">
                <div style="font-size:36px">${g.icon}</div>
                <b>${g.name}</b>
                <div style="color:var(--gold);font-size:12px;margin:4px 0">${g.price} Д.</div>
                <button class="btn btn-purple" style="padding:6px;font-size:12px" onclick="sellFromProfile(${i})">Продать</button>
            </div>`).join('');
}

function sellFromProfile(i) {
    balance += inventory[i].price;
    inventory.splice(i, 1);
    saveStats(); renderProfileInv();
}

let tapCount = 0, tapTimer = null;

function secretTap() {
    tapCount++; clearTimeout(tapTimer);
    tapTimer = setTimeout(() => { tapCount = 0; }, 1500);
    if (tapCount >= 5) {
        tapCount = 0;
        if (prompt("PIN разработчика DOLG YM:") === DEV_PIN) switchTab('dev', null);
    }
}

function devAddSelf() {
    const amt = parseFloat(document.getElementById('dev-self-amount').value);
    if (!isNaN(amt)) { balance += amt; saveStats(); alert(`Начислено ${amt} Д.`); }
}

function makeHash(s) {
    let h = 0; const f = s + SECRET_SALT;
    for (let i = 0; i < f.length; i++) { h = ((h << 5) - h) + f.charCodeAt(i); h |= 0; }
    return Math.abs(h).toString(36).toUpperCase().slice(0, 4);
}

function devGeneratePromo() {
    const amt = parseInt(document.getElementById('dev-promo-amount').value);
    if (isNaN(amt) || amt <= 0) return;
    const rnd = Math.random().toString(36).substring(2, 5).toUpperCase();
    const out = document.getElementById('dev-promo-result');
    out.style.display = 'block';
    out.innerText = `DOLG-${amt}-${rnd}-${makeHash(`${amt}-${rnd}`)}`;
}

function redeemPromo() {
    const inp = document.getElementById('promo-input').value.trim().toUpperCase();
    const p = inp.split('-');
    if (p.length !== 4 || p[0] !== 'DOLG' || makeHash(`${p[1]}-${p[2]}`) !== p[3]) return alert('Неверный код!');
    let used = JSON.parse(localStorage.getItem('dy_used') || '[]');
    if (used.includes(inp)) return alert('Код уже активирован!');
    used.push(inp); localStorage.setItem('dy_used', JSON.stringify(used));
    balance += parseInt(p[1]); saveStats();
    alert(`🎉 Активировано +${p[1]} Д.!`);
}
// ==========================================
// КИРПИЧИК 1: ТОЧНАЯ СТРЕЛКА TimeOFF (6 ОБОРОТОВ)
// ==========================================
runUpgrade = function() {
    if (typeof isUpgrading !== 'undefined' && isUpgrading) return;
    const chance = updateUpgWheel();
    if (chance <= 0) return alert('Выбери ставку и цель дороже ставки!');
    if (upgFrom.type === 'bal' && balance < upgFrom.price) return alert('Не хватает Д.!');

    window.isUpgrading = true;
    if (upgFrom.type === 'bal') balance -= upgFrom.price;
    else { inventory.splice(upgFrom.idx, 1); }
    saveStats();

    const godLuck = document.getElementById('god-luck') && document.getElementById('god-luck').checked;
    const win = godLuck ? (Math.random() * 100 < 95) : (Math.random() * 100 < chance);

    // Поле А (0° .. winDeg) — выигрыш, Поле Б (winDeg .. 360°) — проигрыш
    const winDeg = (chance / 100) * 360;
    const targetPoint = win
        ? (Math.random() * (winDeg - 8) + 4)             // Поле А (победа)
        : (winDeg + Math.random() * (352 - winDeg) + 4); // Поле Б (проигрыш)

    // Ровно 6 полных оборотов + остановка строго на нижней стрелке (180°)
    wheelRot = (Math.floor(wheelRot / 360) + 6) * 360 + (180 - targetPoint);
    document.getElementById('wheel-circle').style.transform = `rotate(${wheelRot}deg)`;

    setTimeout(() => {
        window.isUpgrading = false;
        addTurnover(upgFrom.price, win);
        if (win) {
            if (upgTo.type === 'gift') { inventory.push(upgTo.gift); saveStats(); pushLive("Ты", upgTo.gift); }
            else { balance += upgTo.price; saveStats(); }
            document.getElementById('upg-status').innerText = `🎉 УСПЕХ! Получено: ${upgTo.name}`;
        } else {
            document.getElementById('upg-status').innerText = `💥 Не повезло в ${(100 - chance)}%...`;
        }
        upgFrom = null;
        document.getElementById('slot-from-val').innerText = 'Выбрать';
        document.getElementById('upg-bet-input').value = '';
        renderUpgradeUI();
    }, 1250);
};
// ==========================================
// КИРПИЧИК 2: ВЫИГРЫШ В Д. (₽) И КНОПКА «В АПГРЕЙД»
// ==========================================
(function initBrick2() {
    // 1. Добавляем поле ввода желаемого выигрыша в Д. (₽) на баланс
    const betInp = document.getElementById('upg-bet-input');
    if (betInp && !document.getElementById('upg-target-cash')) {
        const targetInp = document.createElement('input');
        targetInp.type = 'number';
        targetInp.id = 'upg-target-cash';
        targetInp.placeholder = 'Или желаемый выигрыш в Д. (₽) на баланс';
        targetInp.oninput = function() {
            const val = parseFloat(targetInp.value);
            if (val > 0) {
                upgTo = { type: 'cash', price: val, name: val + ' Д. (₽)', icon: '💎' };
                document.getElementById('slot-to-val').innerText = '💎 ' + val + ' Д.';
                document.getElementById('wheel-center-icon').innerText = '💎';
                document.getElementById('wheel-center-text').innerText = val + ' Д. на баланс';
            } else {
                upgTo = null;
                document.getElementById('slot-to-val').innerText = 'Выбрать';
            }
            updateUpgWheel();
        };
        betInp.insertAdjacentElement('afterend', targetInp);
    }

    // 2. Добавляем кнопку «Сразу в Апгрейд» после открытия кейса
    const dropBox = document.getElementById('multi-drop-result');
    const sellGrid = dropBox ? dropBox.querySelector('.sell-grid') : null;
    if (sellGrid && !document.getElementById('fast-upg-btn')) {
        const fastBtn = document.createElement('button');
        fastBtn.id = 'fast-upg-btn';
        fastBtn.className = 'btn btn-gold';
        fastBtn.style.marginBottom = '8px';
        fastBtn.innerText = '⚙️ Сразу в Апгрейд';
        fastBtn.onclick = sendDropToUpgrade;
        dropBox.insertBefore(fastBtn, sellGrid);
    }
})();

// Множители ×1.2 .. ×8 ставят награду в Д. (₽) на баланс
setUpgMult = function(m) {
    if (!upgFrom) return alert('Сначала выбери ставку или подарок слева!');
    const targetPrice = Math.round(upgFrom.price * m);
    const targetInp = document.getElementById('upg-target-cash');
    if (targetInp) {
        targetInp.value = targetPrice;
        targetInp.oninput();
    }
};

// При выборе подарка справа очищаем поле денежной цели
const origPickUpgTo = pickUpgTo;
pickUpgTo = function(id) {
    const targetInp = document.getElementById('upg-target-cash');
    if (targetInp) targetInp.value = '';
    origPickUpgTo(id);
};

// Перенос выбитого предмета из кейса сразу в Апгрейдер
function sendDropToUpgrade() {
    if (!lastWonBatch || lastWonBatch.length === 0) return;
    lastWonBatch.sort((a, b) => b.price - a.price);
    inventory.push(...lastWonBatch);
    const targetIdx = inventory.length - lastWonBatch.length;
    lastWonBatch = [];
    saveStats();
    document.getElementById('multi-drop-result').style.display = 'none';

    openGame('upgrade');
    pickUpgFrom(targetIdx);
}
// ==========================================
// КИРПИЧИК 3: ВКЛАДКА «БАНК», СТАРТ 0 Д. И PIN 2013
// ==========================================
(function initBrick3() {
    // 1. Старт с 0 Д. для новых игроков и скрытие халявного +100 бонуса
    if (!localStorage.getItem('dy_v3_init')) {
        balance = 0;
        localStorage.setItem('dy_v3_init', '1');
        saveStats();
    }
    const bonusBtn = document.querySelector('.bonus-mini-btn');
    if (bonusBtn) bonusBtn.style.display = 'none';

    // 2. Автоматически добавляем 4-ю кнопку «Банк» в нижнее меню
    const nav = document.querySelector('.floating-nav');
    if (nav && !document.getElementById('nav-bank')) {
        const bankBtn = document.createElement('button');
        bankBtn.id = 'nav-bank';
        bankBtn.innerText = 'Банк';
        bankBtn.onclick = function() { switchTab('bank', this); };
        nav.appendChild(bankBtn);
    }

    // 3. Автоматически создаём экран вкладки «Банк»
    if (nav && !document.getElementById('tab-bank')) {
        const bankTab = document.createElement('div');
        bankTab.id = 'tab-bank';
        bankTab.className = 'tab';
        bankTab.innerHTML = `
            <h2 class="section-title">Банк</h2>
            <div class="card">
                <div class="row-between" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <h3 style="margin:0;">💸 Микрозайм</h3>
                    <span class="badge-red">×1.3 в день</span>
                </div>
                <p class="sub">Возьми любую сумму в долг. Каждый день сумма долга умножается на 1.3!</p>
                <div id="loan-active-box" class="bank-alert-red" style="display:none;">
                    <div style="font-size:12px;color:#fca5a5;">Текущий долг (прошло дней: <b id="loan-days">0</b>):</div>
                    <div style="font-size:26px;font-weight:900;color:#f87171;margin:4px 0;"><span id="loan-current-debt">0</span> Д.</div>
                    <button class="btn btn-green" onclick="repayLoan()">Оплатить с баланса</button>
                </div>
                <div id="loan-take-box">
                    <input type="number" id="loan-amount-input" value="100" min="10" max="5000" placeholder="Сколько взять (от 10 до 5000 Д.)">
                    <button class="btn btn-red" onclick="takeLoan()">Взять микрозайм</button>
                </div>
            </div>
            <div class="card">
                <div class="row-between" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <h3 style="margin:0;">🏦 Накопительный вклад</h3>
                    <span class="badge-green">+1.3% в день</span>
                </div>
                <p class="sub">Минимальный вклад — 100 Д. (≈ 1.3–2 Д. в день со сотни, с 10 000 Д. — 130 Д./день).</p>
                <div id="deposit-active-box" class="bank-alert-green" style="display:none;">
                    <div style="font-size:12px;color:#86efac;">На вкладе сейчас (дней: <b id="dep-days">0</b>):</div>
                    <div style="font-size:26px;font-weight:900;color:#4ade80;margin:4px 0;"><span id="dep-current-val">0</span> Д.</div>
                    <button class="btn btn-gold" onclick="withdrawDeposit()">Снять вклад с процентами</button>
                </div>
                <div id="deposit-open-box">
                    <input type="number" id="dep-amount-input" value="100" min="100" placeholder="Сумма вклада (от 100 Д.)">
                    <button class="btn btn-green" onclick="openDeposit()">Открыть вклад</button>
                </div>
            </div>
        `;
        nav.parentNode.insertBefore(bankTab, nav);
    }
})();

const origSwitchTab3 = switchTab;
switchTab = function(tabId, btn) {
    origSwitchTab3(tabId, btn);
    if (tabId === 'bank') renderBank();
};

function renderBank() {
    const loan = JSON.parse(localStorage.getItem('dy_loan') || 'null');
    if (loan) {
        const days = Math.floor((Date.now() - loan.time) / 86400000);
        const currentDebt = Math.ceil(loan.amount * Math.pow(1.3, days));
        document.getElementById('loan-days').innerText = days;
        document.getElementById('loan-current-debt').innerText = currentDebt;
        document.getElementById('loan-active-box').style.display = 'block';
        document.getElementById('loan-take-box').style.display = 'none';
    } else {
        document.getElementById('loan-active-box').style.display = 'none';
        document.getElementById('loan-take-box').style.display = 'block';
    }

    const dep = JSON.parse(localStorage.getItem('dy_dep') || 'null');
    if (dep) {
        const days = Math.floor((Date.now() - dep.time) / 86400000);
        const currentVal = +(dep.amount * Math.pow(1.013, days)).toFixed(2);
        document.getElementById('dep-days').innerText = days;
        document.getElementById('dep-current-val').innerText = currentVal;
        document.getElementById('deposit-active-box').style.display = 'block';
        document.getElementById('deposit-open-box').style.display = 'none';
    } else {
        document.getElementById('deposit-active-box').style.display = 'none';
        document.getElementById('deposit-open-box').style.display = 'block';
    }
}

function takeLoan() {
    const amt = parseInt(document.getElementById('loan-amount-input').value);
    if (isNaN(amt) || amt < 10 || amt > 5000) return alert('Введи сумму от 10 до 5000 Д.');
    localStorage.setItem('dy_loan', JSON.stringify({ amount: amt, time: Date.now() }));
    balance += amt; saveStats(); renderBank();
    alert('Выдан микрозайм +' + amt + ' Д.! Каждый день долг умножается на ×1.3.');
}

function repayLoan() {
    const loan = JSON.parse(localStorage.getItem('dy_loan') || 'null');
    if (!loan) return;
    const days = Math.floor((Date.now() - loan.time) / 86400000);
    const currentDebt = Math.ceil(loan.amount * Math.pow(1.3, days));
    if (balance < currentDebt) return alert('Не хватает средств! Нужно ' + currentDebt + ' Д.');
    balance -= currentDebt;
    localStorage.removeItem('dy_loan');
    saveStats(); renderBank();
    alert('Долг полностью погашен!');
}

function openDeposit() {
    const amt = parseFloat(document.getElementById('dep-amount-input').value);
    if (isNaN(amt) || amt < 100) return alert('Минимальный вклад — 100 Д.');
    if (balance < amt) return alert('Не хватает Д. на балансе!');
    balance -= amt;
    localStorage.setItem('dy_dep', JSON.stringify({ amount: amt, time: Date.now() }));
    saveStats(); renderBank();
}

function withdrawDeposit() {
    const dep = JSON.parse(localStorage.getItem('dy_dep') || 'null');
    if (!dep) return;
    const days = Math.floor((Date.now() - dep.time) / 86400000);
    const currentVal = +(dep.amount * Math.pow(1.013, days)).toFixed(2);
    balance += currentVal;
    localStorage.removeItem('dy_dep');
    saveStats(); renderBank();
    alert('Вклад снят! На баланс зачислено ' + currentVal + ' Д.');
}

// Смена PIN админки на 2013 и копирование промокодов в один тап
secretTap = function() {
    tapCount++; clearTimeout(tapTimer);
    tapTimer = setTimeout(() => { tapCount = 0; }, 1500);
    if (tapCount >= 5) {
        tapCount = 0;
        if (prompt("PIN разработчика:") === "2013") switchTab('dev', null);
    }
};

devGeneratePromo = function() {
    const amt = parseInt(document.getElementById('dev-promo-amount').value);
    if (isNaN(amt) || amt <= 0) return;
    const rnd = Math.random().toString(36).substring(2, 5).toUpperCase();
    const code = 'DOLG-' + amt + '-' + rnd + '-' + makeHash(amt + '-' + rnd);
    const out = document.getElementById('dev-promo-result');
    out.style.display = 'block';
    out.style.cursor = 'pointer';
    out.innerText = code + ' (нажми чтобы скопировать)';
    out.onclick = () => {
        if (navigator.clipboard) navigator.clipboard.writeText(code);
        alert('Код ' + code + ' скопирован!');
    };
};
// ==========================================
// КИРПИЧИК 4: 15 НОВЫХ КЕЙСОВ, NFT И ДРОП TON
// ==========================================
const NEW_GIFTS = [
    { id: 1, name: "1 Д. (TON)", icon: "💎", img: "ton.png", price: 1, bg: "#0284c7", isMoney: true },
    { id: 2, name: "3 Д. (TON)", icon: "💎", img: "ton.png", price: 3, bg: "#0284c7", isMoney: true },
    { id: 3, name: "5 Д. (TON)", icon: "💎", img: "ton.png", price: 5, bg: "#0284c7", isMoney: true },
    { id: 4, name: "Heart", icon: "❤️", img: "heart.png", price: 12, bg: "#991b1b" },
    { id: 5, name: "Teddy Bear", icon: "🧸", img: "bear.png", price: 17, bg: "#92400e" },
    { id: 6, name: "Rose", icon: "🌹", img: "rose.png", price: 25, bg: "#9f1239" },
    { id: 7, name: "Gift Box", icon: "🎁", img: "gift_box.png", price: 35, bg: "#6b21a8" },
    { id: 8, name: "Lol Pop", icon: "🍭", img: "lol_pop.png", price: 45, bg: "#9d174d" },
    { id: 9, name: "Homemade Cake", icon: "🎂", img: "cake.png", price: 60, bg: "#b45309" },
    { id: 10, name: "Bouquet", icon: "💐", img: "bouquet.png", price: 75, bg: "#be123c" },
    { id: 11, name: "Rocket", icon: "🚀", img: "rocket.png", price: 110, bg: "#1d4ed8" },
    { id: 12, name: "Champagne", icon: "🍾", img: "champagne.png", price: 130, bg: "#a16207" },
    { id: 13, name: "Star Trophy", icon: "🏆", img: "trophy.png", price: 180, bg: "#b45309" },
    { id: 14, name: "Diamond", icon: "💠", img: "diamond.png", price: 240, bg: "#0e7490" },
    { id: 15, name: "Ring", icon: "💍", img: "ring.png", price: 320, bg: "#1e40af" },
    { id: 16, name: "New Year's Bear", icon: "🧸", img: "ny_bear.png", price: 17, bg: "#991b1b" },
    { id: 17, name: "Cookie Heart", icon: "🍪", img: "cookie_heart.png", price: 25, bg: "#78350f" },
    { id: 18, name: "Candy Cane", icon: "🍬", img: "candy_cane.png", price: 38, bg: "#b91c1c" },
    { id: 19, name: "Party Sparkler", icon: "✨", img: "sparkler.png", price: 65, bg: "#a16207" },
    { id: 20, name: "Xmas Stocking", icon: "🧦", img: "xmas_stocking.png", price: 130, bg: "#991b1b", nft: true },
    { id: 21, name: "Snow Mittens", icon: "🧤", img: "snow_mittens.png", price: 210, bg: "#0369a1", nft: true },
    { id: 22, name: "Winter Wreath", icon: "🌿", img: "winter_wreath.png", price: 300, bg: "#15803d", nft: true },
    { id: 23, name: "Jingle Bells", icon: "🔔", img: "jingle_bells.png", price: 400, bg: "#a16207", nft: true },
    { id: 24, name: "Santa Hat", icon: "🎅", img: "santa_hat.png", price: 500, bg: "#b91c1c", nft: true },
    { id: 25, name: "Holiday Drink", icon: "🥂", img: "holiday_drink.png", price: 95, bg: "#b45309" },
    { id: 26, name: "Ginger Cookie", icon: "🍪", img: "ginger_cookie.png", price: 160, bg: "#92400e" },
    { id: 27, name: "Christmas Tree", icon: "🎄", img: "xmas_tree.png", price: 260, bg: "#166534" },
    { id: 28, name: "Hanging Star", icon: "🌟", img: "hanging_star.png", price: 410, bg: "#ca8a04", nft: true },
    { id: 29, name: "Snow Globe", icon: "🔮", img: "snow_globe.png", price: 560, bg: "#0284c7", nft: true },
    { id: 30, name: "Sleigh Bell", icon: "🛷", img: "sleigh_bell.png", price: 720, bg: "#b91c1c", nft: true },
    { id: 31, name: "Big Year", icon: "🎆", img: "big_year.png", price: 860, bg: "#6b21a8", nft: true },
    { id: 32, name: "Snake Box", icon: "🐍", img: "snake_box.png", price: 1000, bg: "#15803d", nft: true },
    { id: 33, name: "Lunar Snake", icon: "🐉", img: "lunar_snake.png", price: 950, bg: "#047857", nft: true },
    { id: 34, name: "Tama Gadget", icon: "👾", img: "tama_gadget.png", price: 1500, bg: "#5b21b6", nft: true },
    { id: 35, name: "Hoarse Horse", icon: "🐴", img: "hoarse_horse.png", price: 2300, bg: "#78350f", nft: true },
    { id: 36, name: "Trojan Horse", icon: "🐎", img: "trojan_horse.png", price: 3200, bg: "#92400e", nft: true },
    { id: 37, name: "Plush Pepe Winter", icon: "🐸", img: "pepe_winter.png", price: 4000, bg: "#15803d", nft: true },
    { id: 38, name: "Spiced Wine", icon: "🍷", img: "spiced_wine.png", price: 450, bg: "#881337", nft: true },
    { id: 39, name: "Berry Box", icon: "🫐", img: "berry_box.png", price: 950, bg: "#3730a3", nft: true },
    { id: 40, name: "Potion", icon: "🧪", img: "potion.png", price: 1900, bg: "#065f46", nft: true },
    { id: 41, name: "Hex Pot", icon: "⚗️", img: "hex_pot.png", price: 3400, bg: "#5b21b6", nft: true },
    { id: 42, name: "Love Potion", icon: "💘", img: "love_potion.png", price: 6200, bg: "#9d174d", nft: true },
    { id: 43, name: "Magic Potion", icon: "🍶", img: "magic_potion.png", price: 9000, bg: "#1e40af", nft: true },
    { id: 44, name: "Astral Shard", icon: "🧊", img: "astral_shard.png", price: 14000, bg: "#0369a1", nft: true },
    { id: 45, name: "Eternal Rose", icon: "🥀", img: "eternal_rose.png", price: 25000, bg: "#9f1239", nft: true },
    { id: 46, name: "Diamond Ring", icon: "💎", img: "diamond_ring.png", price: 45000, bg: "#1d4ed8", nft: true },
    { id: 47, name: "TG Paper Plane", icon: "✈️", img: "tg_plane.png", price: 120, bg: "#0284c7" },
    { id: 48, name: "TG Star", icon: "⭐️", img: "tg_star.png", price: 180, bg: "#ca8a04" },
    { id: 49, name: "Desk Calendar", icon: "📅", img: "desk_calendar.png", price: 260, bg: "#1e40af", nft: true },
    { id: 50, name: "Bow Tie", icon: "🎀", img: "bow_tie.png", price: 450, bg: "#991b1b", nft: true },
    { id: 51, name: "Top Hat", icon: "🎩", img: "top_hat.png", price: 700, bg: "#334155", nft: true },
    { id: 52, name: "Neko Helmet", icon: "🐱", img: "neko_helmet.png", price: 950, bg: "#9d174d", nft: true },
    { id: 53, name: "Record Player", icon: "📀", img: "record_player.png", price: 1800, bg: "#b45309", nft: true },
    { id: 54, name: "Vintage Cigar", icon: "🚬", img: "vintage_cigar.png", price: 2600, bg: "#78350f", nft: true },
    { id: 55, name: "Durov's Cap", icon: "🧢", img: "durov_cap.png", price: 3800, bg: "#1d4ed8", nft: true },
    { id: 56, name: "Swiss Watch", icon: "⌚️", img: "swiss_watch.png", price: 2200, bg: "#a16207", nft: true },
    { id: 57, name: "Loot Bag", icon: "💰", img: "loot_bag.png", price: 4500, bg: "#15803d", nft: true },
    { id: 58, name: "Heroic Helmet", icon: "🪖", img: "heroic_helmet.png", price: 7500, bg: "#c2410c", nft: true },
    { id: 59, name: "Durov's Cap Black", icon: "🖤", img: "durov_cap_black.png", price: 13000, bg: "#1e293b", nft: true },
    { id: 60, name: "Easter Cake NFT", icon: "🥧", img: "easter_cake.png", price: 470, bg: "#b45309", nft: true },
    { id: 61, name: "Plush Pepe Classic", icon: "🐸", img: "pepe_classic.png", price: 10000, bg: "#15803d", nft: true }
];

const NEW_CASES = [
    { id: 'c_free', cat: 'free', title: 'Подарок дня', icon: '🎁', cover: 'case_free.png', price: 0, drops: [{id:1,w:35},{id:2,w:30},{id:4,w:20},{id:5,w:15}] },
    { id: 'c_dev1', cat: 'dev', title: 'Мелочь из кармана', icon: '🎒', cover: 'case_1.png', price: 10, drops: [{id:1,w:25},{id:2,w:25},{id:3,w:20},{id:4,w:15},{id:5,w:10},{id:9,w:5}] },
    { id: 'c_dev2', cat: 'dev', title: 'Первый разгон', icon: '⚡️', cover: 'case_2.png', price: 25, drops: [{id:4,w:30},{id:5,w:28},{id:6,w:20},{id:8,w:14},{id:10,w:8}] },
    { id: 'c_dev3', cat: 'dev', title: 'Уверенный старт', icon: '🚀', cover: 'case_3.png', price: 75, drops: [{id:8,w:30},{id:10,w:28},{id:11,w:20},{id:13,w:14},{id:15,w:8}] },
    { id: 'c_ny1', cat: 'ny', title: 'Зимний Старт', icon: '❄️', cover: 'case_4.png', price: 45, drops: [{id:16,w:32},{id:17,w:25},{id:18,w:18},{id:19,w:10},{id:20,w:5},{id:21,w:4},{id:22,w:3},{id:23,w:2},{id:24,w:1}] },
    { id: 'c_ny2', cat: 'ny', title: 'Бой Курантов', icon: '🎄', cover: 'case_5.png', price: 130, drops: [{id:12,w:30},{id:25,w:25},{id:26,w:20},{id:27,w:10},{id:28,w:5},{id:29,w:4},{id:30,w:3},{id:31,w:2},{id:32,w:1}] },
    { id: 'c_ny3', cat: 'ny', title: 'Для Богачей', icon: '👑', cover: 'case_6.png', price: 500, drops: [{id:22,w:40},{id:23,w:35},{id:33,w:10},{id:34,w:6},{id:35,w:4},{id:36,w:3},{id:37,w:2}] },
    { id: 'c_bar1', cat: 'bar', title: 'Барная стойка', icon: '🍺', cover: 'case_7.png', price: 600, drops: [{id:12,w:35},{id:38,w:35},{id:39,w:20},{id:40,w:10}] },
    { id: 'c_bar2', cat: 'bar', title: 'Выдержка 50 лет', icon: '🥃', cover: 'case_8.png', price: 2500, drops: [{id:39,w:35},{id:40,w:35},{id:41,w:20},{id:42,w:7},{id:43,w:3}] },
    { id: 'c_bar3', cat: 'bar', title: 'VIP-погреб', icon: '🏺', cover: 'case_9.png', price: 10000, drops: [{id:42,w:40},{id:43,w:32},{id:44,w:18},{id:45,w:7},{id:46,w:3}] },
    { id: 'c_merch1', cat: 'merch', title: 'Гардероб Анонима', icon: '🧢', cover: 'case_10.png', price: 200, drops: [{id:47,w:35},{id:48,w:30},{id:49,w:18},{id:50,w:10},{id:51,w:5},{id:52,w:2}] },
    { id: 'c_merch2', cat: 'merch', title: 'Стиль Павла', icon: '🕶', cover: 'case_11.png', price: 850, drops: [{id:50,w:35},{id:51,w:30},{id:52,w:18},{id:53,w:10},{id:54,w:5},{id:55,w:2}] },
    { id: 'c_merch3', cat: 'merch', title: 'Арсенал Создателя', icon: '💎', cover: 'case_12.png', price: 3000, drops: [{id:56,w:38},{id:54,w:28},{id:57,w:18},{id:58,w:11},{id:59,w:5}] },
    { id: 'c_meme1', cat: 'meme', title: 'Торт или Пирог', icon: '🎂', cover: 'case_13.png', price: 280, drops: [{id:9,w:50},{id:60,w:50}] },
    { id: 'c_meme2', cat: 'meme', title: 'Соц. неравенство', icon: '⚖️', cover: 'case_14.png', price: 100, drops: [{id:1,w:25},{id:3,w:15},{id:5,w:15},{id:9,w:15},{id:32,w:12},{id:53,w:8},{id:55,w:5},{id:61,w:5}] },
    { id: 'c_meme3', cat: 'meme', title: 'Кот в мешке', icon: '🎲', cover: 'case_15.png', price: 777, drops: [{id:5,w:20},{id:18,w:20},{id:28,w:20},{id:39,w:18},{id:55,w:12},{id:44,w:7},{id:46,w:3}] }
];

function renderGiftIcon(g, px = 34) {
    if (!g.img) return '<span>' + g.icon + '</span>';
return '' + g.icon + '';
}
function pickWeightedGift(cObj) {
const sum = cObj.drops.reduce((a, d) => a + d.w, 0);
let r = Math.random() * sum;
for (const d of cObj.drops) {
if (r < d.w) return NEW_GIFTS.find(g => g.id === d.id);
r -= d.w;
}
return NEW_GIFTS.find(g => g.id === cObj.drops[0].id);
}
// Обновляем кнопки фильтров под 5 новых категорий
(function initBrick4() {
const pills = document.querySelector('.filter-pills');
if (pills) {
pills.innerHTML =
'Все' +
'Бесплатный' +
'На развитие' +
'Новогодние' +
'Ящик алкоголя' +
'Мерч ТГ' +
'От балды';
}
})();
renderCases = function(cat) {
const cont = document.getElementById('cases-container');
const filtered = cat === 'all' ? NEW_CASES : NEW_CASES.filter(c => c.cat === cat);
cont.innerHTML = '' + filtered.map(c =>
'' +
'' + c.icon + '' +
'' + c.title + '' +
'' + (c.price === 0 ? 'Бесплатно' : c.price + ' Д.') + '' +
''
).join('') + '';
};
renderCases('all');
selectCase = function(id) {
activeCase = NEW_CASES.find(c => c.id === id);
document.getElementById('cases-container').style.display = 'none';
document.querySelector('.filter-pills').style.display = 'none';
document.getElementById('case-open-screen').style.display = 'block';
document.getElementById('multi-drop-result').style.display = 'none';
document.getElementById('open-case-icon').innerHTML = '' + activeCase.icon + '';
document.getElementById('open-case-title').innerText = activeCase.title;
setCaseMult(1, document.querySelector('.x-btn'));
};
buildRouletteRows = function() {
const wrap = document.getElementById('roulettes-wrapper');
wrap.innerHTML = '';
for (let r = 0; r < caseMult; r++) {
let stripHtml = '';
for (let i = 0; i < 30; i++) {
const g = pickWeightedGift(activeCase);
stripHtml += '' + renderGiftIcon(g, 32) + '' + g.price + ' Д.';
}
wrap.innerHTML += '▼' + stripHtml + '▲';
}
};
spinCase = function() {
if (isSpinning) return;
if (activeCase.price === 0) {
const lastFree = localStorage.getItem('dy_last_free');
const today = new Date().toDateString();
if (lastFree === today) return alert('Подарок дня уже открыт! Приходи завтра.');
localStorage.setItem('dy_last_free', today);
}
const totalCost = activeCase.price * caseMult;
if (balance < totalCost) return alert('Не хватает Долгов (Д.)! Зайди в Банк.');
balance -= totalCost; saveStats();
isSpinning = true;
document.getElementById('multi-drop-result').style.display = 'none';
buildRouletteRows();
lastWonBatch = [];
const dur = isTurbo ? 350 : 2800;
setTimeout(() => {
for (let r = 0; r < caseMult; r++) {
const winGift = pickWeightedGift(activeCase);
lastWonBatch.push(winGift);
const winSlot = document.getElementById('r-' + r + '-24');
winSlot.innerHTML = renderGiftIcon(winGift, 34) + '' + winGift.price + ' Д.';
winSlot.style.background = winGift.bg;
winSlot.classList.add('win-slot');
const strip = document.getElementById('strip-' + r);
strip.style.transition = 'transform ' + dur + 'ms cubic-bezier(0.1, 0.85, 0.2, 1)';
strip.style.transform = 'translateX(-' + (24 * 76 + 34) + 'px)';
}
}, 30);
setTimeout(() => {
isSpinning = false;
const totalWinVal = lastWonBatch.reduce((s, g) => s + g.price, 0);
addTurnover(totalCost, totalWinVal >= totalCost);
lastWonBatch.forEach(g => pushLive("Ты", g));
document.getElementById('won-items-list').innerHTML = lastWonBatch.map(g =>
'' + renderGiftIcon(g, 32) + '' + g.name + '' + g.price + ' Д.'
).join('');
document.getElementById('sell-all-dolg').innerText = 'Забрать (' + totalWinVal + ' Д.)';
document.getElementById('sell-all-stars').innerText = 'В ⭐️ (' + Math.max(1, Math.round(totalWinVal * RATES.STARS.mult)) + ')';
document.getElementById('sell-all-usd').innerText = 'В $ (' + (totalWinVal * RATES.USD.mult).toFixed(2) + ')';
document.getElementById('sell-all-ton').innerText = 'В 💎 (' + (totalWinVal * RATES.TON.mult).toFixed(3) + ')';
document.getElementById('multi-drop-result').style.display = 'block';
}, dur + 150);
};
// Если выпали монеты TON (isMoney) — сразу кидаем их на баланс при сохранении в инвентарь
keepAllWon = function() {
let coins = 0;
lastWonBatch.forEach(g => { if (g.isMoney) coins += g.price; else inventory.push(g); });
if (coins > 0) balance += coins;
lastWonBatch = []; saveStats();
document.getElementById('multi-drop-result').style.display = 'none';
};
// Обновляем Апгрейдер под новые 61 подарок + фильтр «Только NFT»
let upgNftOnly = false;
renderUpgradeUI = function() {
const grid = document.getElementById('upg-items-grid');
const title = document.getElementById('picker-title');
if (upgMode === 'from') {
title.innerHTML = 'Твой инвентарь:';
grid.innerHTML = inventory.length === 0 ? 'Пусто — введи ставку в Д. выше!'
: inventory.map((g, i) => '' + renderGiftIcon(g, 28) + '' + g.name + '' + g.price + ' Д.').join('');
} else {
title.innerHTML = 'Выбери цель: ' + (upgNftOnly ? 'Показать все' : 'Только NFT') + '';
const list = NEW_GIFTS.filter(g => !g.isMoney && (!upgNftOnly || g.nft));
grid.innerHTML = list.map(g => '' + renderGiftIcon(g, 28) + '' + g.name + '' + g.price + ' Д.').join('');
}
updateUpgWheel();
};
pickUpgTo = function(id) {
const g = NEW_GIFTS.find(x => x.id === id);
const targetInp = document.getElementById('upg-target-cash');
if (targetInp) targetInp.value = '';
upgTo = { type: 'gift', gift: g, price: g.price, name: g.name, icon: g.icon };
document.getElementById('slot-to-val').innerText = g.icon + ' ' + g.price + ' Д.';
document.getElementById('wheel-center-icon').innerHTML = renderGiftIcon(g, 36);
document.getElementById('wheel-center-text').innerText = g.name;
updateUpgWheel();
};
function renderGiftIcon(g, px = 34) {
    if (!g.img) return '\x3Cspan>' + g.icon + '\x3C/span>';
    return '\x3Cimg src="img/' + g.img + '" style="width:' + px + 'px;height:' + px + 'px;object-fit:contain;" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-block\';">\x3Cspan style="display:none;">' + g.icon + '\x3C/span>';
}

function pickWeightedGift(cObj) {
    const sum = cObj.drops.reduce((a, d) => a + d.w, 0);
    let r = Math.random() * sum;
    for (const d of cObj.drops) {
        if (r < d.w) return NEW_GIFTS.find(g => g.id === d.id);
        r -= d.w;
    }
    return NEW_GIFTS.find(g => g.id === cObj.drops[0].id);
}

(function initBrick4() {
    const pills = document.querySelector('.filter-pills');
    if (pills) {
        pills.innerHTML =
            '\x3Cbutton class="pill active" onclick="filterCases(\'all\', this)">Все\x3C/button>' +
            '\x3Cbutton class="pill" onclick="filterCases(\'free\', this)">Бесплатный\x3C/button>' +
            '\x3Cbutton class="pill" onclick="filterCases(\'dev\', this)">На развитие\x3C/button>' +
            '\x3Cbutton class="pill" onclick="filterCases(\'ny\', this)">Новогодние\x3C/button>' +
            '\x3Cbutton class="pill" onclick="filterCases(\'bar\', this)">Ящик алкоголя\x3C/button>' +
            '\x3Cbutton class="pill" onclick="filterCases(\'merch\', this)">Мерч ТГ\x3C/button>' +
            '\x3Cbutton class="pill" onclick="filterCases(\'meme\', this)">От балды\x3C/button>';
    }
})();

renderCases = function(cat) {
    const cont = document.getElementById('cases-container');
    const filtered = cat === 'all' ? NEW_CASES : NEW_CASES.filter(c => c.cat === cat);
    cont.innerHTML = '\x3Cdiv class="cases-grid">' + filtered.map(c =>
        '\x3Cdiv class="gift-card" onclick="selectCase(\'' + c.id + '\')">' +
            '\x3Cdiv class="case-art">\x3Cimg src="img/' + c.cover + '" style="width:62px;height:62px;object-fit:contain;" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-block\';">\x3Cspan style="display:none;">' + c.icon + '\x3C/span>\x3C/div>' +
            '\x3Cdiv class="case-title">' + c.title + '\x3C/div>' +
            '\x3Cbutton class="btn btn-purple">' + (c.price === 0 ? 'Бесплатно' : c.price + ' Д.') + '\x3C/button>' +
        '\x3C/div>'
    ).join('') + '\x3C/div>';
};
renderCases('all');

selectCase = function(id) {
    activeCase = NEW_CASES.find(c => c.id === id);
    document.getElementById('cases-container').style.display = 'none';
    document.querySelector('.filter-pills').style.display = 'none';
    document.getElementById('case-open-screen').style.display = 'block';
    document.getElementById('multi-drop-result').style.display = 'none';
    document.getElementById('open-case-icon').innerHTML = '\x3Cimg src="img/' + activeCase.cover + '" style="width:44px;height:44px;object-fit:contain;" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-block\';">\x3Cspan style="display:none;">' + activeCase.icon + '\x3C/span>';
    document.getElementById('open-case-title').innerText = activeCase.title;
    setCaseMult(1, document.querySelector('.x-btn'));
};

buildRouletteRows = function() {
    const wrap = document.getElementById('roulettes-wrapper');
    wrap.innerHTML = '';
    for (let r = 0; r < caseMult; r++) {
        let stripHtml = '';
        for (let i = 0; i < 30; i++) {
            const g = pickWeightedGift(activeCase);
            stripHtml += '\x3Cdiv class="r-item" id="r-' + r + '-' + i + '" style="background:' + g.bg + '44">' + renderGiftIcon(g, 32) + '\x3Csmall style="font-size:10px;color:#cbd5e1">' + g.price + ' Д.\x3C/small>\x3C/div>';
        }
        wrap.innerHTML += '\x3Cdiv class="roulette-row">\x3Cdiv class="roulette-pointer-top">▼\x3C/div>\x3Cdiv class="roulette-strip" id="strip-' + r + '">' + stripHtml + '\x3C/div>\x3Cdiv class="roulette-pointer-bot">▲\x3C/div>\x3C/div>';
    }
};

spinCase = function() {
    if (isSpinning) return;
    if (activeCase.price === 0) {
        const lastFree = localStorage.getItem('dy_last_free');
        const today = new Date().toDateString();
        if (lastFree === today) return alert('Подарок дня уже открыт! Приходи завтра.');
        localStorage.setItem('dy_last_free', today);
    }
    const totalCost = activeCase.price * caseMult;
    if (balance < totalCost) return alert('Не хватает Долгов (Д.)! Зайди в Банк.');
    balance -= totalCost; saveStats();
    isSpinning = true;
    document.getElementById('multi-drop-result').style.display = 'none';
    buildRouletteRows();

    lastWonBatch = [];
    const dur = isTurbo ? 350 : 2800;

    setTimeout(() => {
        for (let r = 0; r < caseMult; r++) {
            const winGift = pickWeightedGift(activeCase);
            lastWonBatch.push(winGift);
            const winSlot = document.getElementById('r-' + r + '-24');
            winSlot.innerHTML = renderGiftIcon(winGift, 34) + '\x3Csmall style="font-size:10px;color:#fff;font-weight:bold;">' + winGift.price + ' Д.\x3C/small>';
            winSlot.style.background = winGift.bg;
            winSlot.classList.add('win-slot');
            const strip = document.getElementById('strip-' + r);
            strip.style.transition = 'transform ' + dur + 'ms cubic-bezier(0.1, 0.85, 0.2, 1)';
            strip.style.transform = 'translateX(-' + (24 * 76 + 34) + 'px)';
        }
    }, 30);

    setTimeout(() => {
        isSpinning = false;
        const totalWinVal = lastWonBatch.reduce((s, g) => s + g.price, 0);
        addTurnover(totalCost, totalWinVal >= totalCost);
        lastWonBatch.forEach(g => pushLive("Ты", g));
        document.getElementById('won-items-list').innerHTML = lastWonBatch.map(g =>
            '\x3Cdiv class="mini-item">' + renderGiftIcon(g, 32) + '\x3Cdiv>\x3Cb>' + g.name + '\x3C/b>\x3C/div>\x3Cdiv style="color:#fde047">' + g.price + ' Д.\x3C/div>\x3C/div>'
        ).join('');
        document.getElementById('sell-all-dolg').innerText = 'Забрать (' + totalWinVal + ' Д.)';
        document.getElementById('sell-all-stars').innerText = 'В ⭐️ (' + Math.max(1, Math.round(totalWinVal * RATES.STARS.mult)) + ')';
        document.getElementById('sell-all-usd').innerText = 'В $ (' + (totalWinVal * RATES.USD.mult).toFixed(2) + ')';
        document.getElementById('sell-all-ton').innerText = 'В 💎 (' + (totalWinVal * RATES.TON.mult).toFixed(3) + ')';
        document.getElementById('multi-drop-result').style.display = 'block';
    }, dur + 150);
};

keepAllWon = function() {
    let coins = 0;
    lastWonBatch.forEach(g => { if (g.isMoney) coins += g.price; else inventory.push(g); });
    if (coins > 0) balance += coins;
    lastWonBatch = []; saveStats();
    document.getElementById('multi-drop-result').style.display = 'none';
};

let upgNftOnly = false;
renderUpgradeUI = function() {
    const grid = document.getElementById('upg-items-grid');
    const title = document.getElementById('picker-title');
    if (upgMode === 'from') {
        title.innerHTML = 'Твой инвентарь:';
        grid.innerHTML = inventory.length === 0 ? '\x3Cdiv class="sub" style="grid-column:1/4">Пусто — введи ставку в Д. выше!\x3C/div>'
            : inventory.map((g, i) => '\x3Cdiv class="mini-item" onclick="pickUpgFrom(' + i + ')">' + renderGiftIcon(g, 28) + '\x3Cdiv>\x3Cb>' + g.name + '\x3C/b>\x3C/div>\x3Cdiv>' + g.price + ' Д.\x3C/div>\x3C/div>').join('');
    } else {
        title.innerHTML = 'Выбери цель: \x3Cbutton class="pill" style="padding:2px 8px;font-size:11px;margin-left:6px;" onclick="upgNftOnly=!upgNftOnly;renderUpgradeUI();">' + (upgNftOnly ? 'Показать все' : 'Только NFT') + '\x3C/button>';
        const list = NEW_GIFTS.filter(g => !g.isMoney && (!upgNftOnly || g.nft));
        grid.innerHTML = list.map(g => '\x3Cdiv class="mini-item" onclick="pickUpgTo(' + g.id + ')">' + renderGiftIcon(g, 28) + '\x3Cdiv>\x3Cb>' + g.name + '\x3C/b>\x3C/div>\x3Cdiv>' + g.price + ' Д.\x3C/div>\x3C/div>').join('');
    }
    updateUpgWheel();
};

pickUpgTo = function(id) {
    const g = NEW_GIFTS.find(x => x.id === id);
    const targetInp = document.getElementById('upg-target-cash');
    if (targetInp) targetInp.value = '';
    upgTo = { type: 'gift', gift: g, price: g.price, name: g.name, icon: g.icon };
    document.getElementById('slot-to-val').innerText = g.icon + ' ' + g.price + ' Д.';
    document.getElementById('wheel-center-icon').innerHTML = renderGiftIcon(g, 36);
    document.getElementById('wheel-center-text').innerText = g.name;
    updateUpgWheel();
};


