const tg = window.Telegram ? window.Telegram.WebApp : null;
if (tg) tg.expand();

const DEV_PIN = "2013";
const SECRET_SALT = "DOLGYM_SECRET_2026";

function haptic(type) {
    try {
        if (tg && tg.HapticFeedback) {
            if (type === 'light') tg.HapticFeedback.impactOccurred('light');
            else if (type === 'med') tg.HapticFeedback.impactOccurred('medium');
            else if (type === 'win') tg.HapticFeedback.notificationOccurred('success');
            else if (type === 'lose') tg.HapticFeedback.notificationOccurred('error');
        }
    } catch (e) {}
}

function makeFallbackAvatar(name) {
    const letter = (name || "Я").replace(/[^a-zA-Zа-яА-Я0-9]/g, '').charAt(0).toUpperCase() || "Д";
    const svg = '<svg xmlns="http://w3.org" width="100" height="100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7c6cff"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/><text x="50" y="64" font-size="46" font-family="Arial, sans-serif" font-weight="bold" fill="#fff" text-anchor="middle">' + letter + '</text></svg>';
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

let currentUserId = "local_" + (localStorage.getItem('dy_uid') || Math.floor(100000 + Math.random() * 900000));
localStorage.setItem('dy_uid', currentUserId.replace('local_', ''));

function initTelegramUser() {
    const user = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    let displayName = "Игрок Ямы";
    let photoUrl = "";
    if (user) {
        displayName = [user.first_name, user.last_name].filter(Boolean).join(' ') || user.username || "Игрок";
        currentUserId = String(user.id);
        photoUrl = user.photo_url || "";
    }
    document.getElementById('prof-name').innerText = '•' + displayName + '•';
    document.getElementById('prof-tg-id').innerText = 'ID: ' + currentUserId;

    const fallback = makeFallbackAvatar(displayName);
    const hImg = document.getElementById('header-avatar');
    const pImg = document.getElementById('prof-avatar');
    hImg.onerror = () => { hImg.src = fallback; };
    pImg.onerror = () => { pImg.src = fallback; };
    hImg.src = photoUrl || fallback;
    pImg.src = photoUrl || fallback;
}
initTelegramUser();

const GIFTS = [
    { id: 1, name: "1 Д. (TON)", icon: "💎", img: "ton.png", price: 1, color: "#38bdf8", isMoney: true },
    { id: 2, name: "3 Д. (TON)", icon: "💎", img: "ton.png", price: 3, color: "#38bdf8", isMoney: true },
    { id: 3, name: "5 Д. (TON)", icon: "💎", img: "ton.png", price: 5, color: "#38bdf8", isMoney: true },
    { id: 4, name: "Heart", icon: "❤️", img: "heart.png", price: 12, color: "#ef4444" },
    { id: 5, name: "Teddy Bear", icon: "🧸", img: "bear.png", price: 17, color: "#d97706" },
    { id: 6, name: "Rose", icon: "🌹", img: "rose.png", price: 25, color: "#e11d48" },
    { id: 7, name: "Gift Box", icon: "🎁", img: "gift_box.png", price: 35, color: "#a855f7" },
    { id: 8, name: "Lol Pop", icon: "🍭", img: "lol_pop.png", price: 45, color: "#ec4899" },
    { id: 9, name: "Homemade Cake", icon: "🎂", img: "cake.png", price: 60, color: "#f59e0b" },
    { id: 10, name: "Bouquet", icon: "💐", img: "bouquet.png", price: 75, color: "#f43f5e" },
    { id: 11, name: "Rocket", icon: "🚀", img: "rocket.png", price: 110, color: "#3b82f6" },
    { id: 12, name: "Champagne", icon: "🍾", img: "champagne.png", price: 130, color: "#eab308" },
    { id: 13, name: "Star Trophy", icon: "🏆", img: "trophy.png", price: 180, color: "#f59e0b" },
    { id: 14, name: "Diamond", icon: "💠", img: "diamond.png", price: 240, color: "#06b6d4" },
    { id: 15, name: "Ring", icon: "💍", img: "ring.png", price: 320, color: "#60a5fa" },
    { id: 16, name: "New Year's Bear", icon: "🧸", img: "ny_bear.png", price: 17, color: "#dc2626" },
    { id: 17, name: "Cookie Heart", icon: "🍪", img: "cookie_heart.png", price: 25, color: "#b45309" },
    { id: 18, name: "Candy Cane", icon: "🍬", img: "candy_cane.png", price: 38, color: "#ef4444" },
    { id: 19, name: "Party Sparkler", icon: "✨", img: "sparkler.png", price: 65, color: "#facc15" },
    { id: 20, name: "Xmas Stocking", icon: "🧦", img: "xmas_stocking.png", price: 130, color: "#dc2626", nft: true },
    { id: 21, name: "Snow Mittens", icon: "🧤", img: "snow_mittens.png", price: 210, color: "#38bdf8", nft: true },
    { id: 22, name: "Winter Wreath", icon: "🌿", img: "winter_wreath.png", price: 300, color: "#22c55e", nft: true },
    { id: 23, name: "Jingle Bells", icon: "🔔", img: "jingle_bells.png", price: 400, color: "#eab308", nft: true },
    { id: 24, name: "Santa Hat", icon: "🎅", img: "santa_hat.png", price: 500, color: "#ef4444", nft: true },
    { id: 25, name: "Holiday Drink", icon: "🥂", img: "holiday_drink.png", price: 95, color: "#f59e0b" },
    { id: 26, name: "Ginger Cookie", icon: "🍪", img: "ginger_cookie.png", price: 160, color: "#d97706" },
    { id: 27, name: "Christmas Tree", icon: "🎄", img: "xmas_tree.png", price: 260, color: "#16a34a" },
    { id: 28, name: "Hanging Star", icon: "🌟", img: "hanging_star.png", price: 410, color: "#facc15", nft: true },
    { id: 29, name: "Snow Globe", icon: "🔮", img: "snow_globe.png", price: 560, color: "#38bdf8", nft: true },
    { id: 30, name: "Sleigh Bell", icon: "🛷", img: "sleigh_bell.png", price: 720, color: "#ef4444", nft: true },
    { id: 31, name: "Big Year", icon: "🎆", img: "big_year.png", price: 860, color: "#a855f7", nft: true },
    { id: 32, name: "Snake Box", icon: "🐍", img: "snake_box.png", price: 1000, color: "#22c55e", nft: true },
    { id: 33, name: "Lunar Snake", icon: "🐉", img: "lunar_snake.png", price: 950, color: "#10b981", nft: true },
    { id: 34, name: "Tama Gadget", icon: "👾", img: "tama_gadget.png", price: 1500, color: "#8b5cf6", nft: true },
    { id: 35, name: "Hoarse Horse", icon: "🐴", img: "hoarse_horse.png", price: 2300, color: "#b45309", nft: true },
    { id: 36, name: "Trojan Horse", icon: "🐎", img: "trojan_horse.png", price: 3200, color: "#d97706", nft: true },
    { id: 37, name: "Plush Pepe Winter", icon: "🐸", img: "pepe_winter.png", price: 4000, color: "#22c55e", nft: true },
    { id: 38, name: "Spiced Wine", icon: "🍷", img: "spiced_wine.png", price: 450, color: "#be123c", nft: true },
    { id: 39, name: "Berry Box", icon: "🫐", img: "berry_box.png", price: 950, color: "#6366f1", nft: true },
    { id: 40, name: "Potion", icon: "🧪", img: "potion.png", price: 1900, color: "#10b981", nft: true },
    { id: 41, name: "Hex Pot", icon: "⚗️", img: "hex_pot.png", price: 3400, color: "#8b5cf6", nft: true },
    { id: 42, name: "Love Potion", icon: "💘", img: "love_potion.png", price: 6200, color: "#ec4899", nft: true },
    { id: 43, name: "Magic Potion", icon: "🍶", img: "magic_potion.png", price: 9000, color: "#3b82f6", nft: true },
    { id: 44, name: "Astral Shard", icon: "🧊", img: "astral_shard.png", price: 14000, color: "#38bdf8", nft: true },
    { id: 45, name: "Eternal Rose", icon: "🥀", img: "eternal_rose.png", price: 25000, color: "#e11d48", nft: true },
    { id: 46, name: "Diamond Ring", icon: "💎", img: "diamond_ring.png", price: 45000, color: "#60a5fa", nft: true },
    { id: 47, name: "TG Paper Plane", icon: "✈️", img: "tg_plane.png", price: 120, color: "#38bdf8" },
    { id: 48, name: "TG Star", icon: "⭐️", img: "tg_star.png", price: 180, color: "#facc15" },
    { id: 49, name: "Desk Calendar", icon: "📅", img: "desk_calendar.png", price: 260, color: "#60a5fa", nft: true },
    { id: 50, name: "Bow Tie", icon: "🎀", img: "bow_tie.png", price: 450, color: "#ef4444", nft: true },
    { id: 51, name: "Top Hat", icon: "🎩", img: "top_hat.png", price: 700, color: "#94a3b8", nft: true },
    { id: 52, name: "Neko Helmet", icon: "🐱", img: "neko_helmet.png", price: 950, color: "#ec4899", nft: true },
    { id: 53, name: "Record Player", icon: "📀", img: "record_player.png", price: 1800, color: "#f59e0b", nft: true },
    { id: 54, name: "Vintage Cigar", icon: "🚬", img: "vintage_cigar.png", price: 2600, color: "#b45309", nft: true },
    { id: 55, name: "Durov's Cap", icon: "🧢", img: "durov_cap.png", price: 3800, color: "#3b82f6", nft: true },
    { id: 56, name: "Swiss Watch", icon: "⌚️", img: "swiss_watch.png", price: 2200, color: "#eab308", nft: true },
    { id: 57, name: "Loot Bag", icon: "💰", img: "loot_bag.png", price: 4500, color: "#22c55e", nft: true },
    { id: 58, name: "Heroic Helmet", icon: "🪖", img: "heroic_helmet.png", price: 7500, color: "#f97316", nft: true },
    { id: 59, name: "Durov's Cap Black", icon: "🖤", img: "durov_cap_black.png", price: 13000, color: "#64748b", nft: true },
    { id: 60, name: "Easter Cake NFT", icon: "🥧", img: "easter_cake.png", price: 470, color: "#f59e0b", nft: true },
    { id: 61, name: "Plush Pepe Classic", icon: "🐸", img: "pepe_classic.png", price: 10000, color: "#22c55e", nft: true }
];
function renderGiftVisual(gift, sizePx = 42) {
    return '<img src="img/' + gift.img + '" style="width:' + sizePx + 'px;height:' + sizePx + 'px;object-fit:contain;" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-block\';"><span style="display:none;font-size:' + Math.round(sizePx * 0.85) + 'px;">' + gift.icon + '</span>';
}

const CASES_DATA = [
    { id: 'c_free', cat: 'free', title: 'Подарок дня', icon: '🎁', cover: 'case_free.png', price: 0, drops: [{id:1,w:35},{id:2,w:30},{id:4,w:20},{id:5,w:15}] },
    { id: 'c_dev1', cat: 'dev', title: 'Мелочь из кармана', icon: '🎒', cover: 'case_1.png', price: 10, drops: [{id:1,w:25},{id:2,w:25},{id:3,w:20},{id:4,w:15},{id:5,w:10},{id:9,w:5}] },
    { id: 'c_dev2', cat: 'dev', title: 'Первый разгон', icon: '⚡️', cover: 'case_2.png', price: 25, drops: [{id:4,w:30},{id:5,w:28},{id:6,w:20},{id:8,w:14},{id:10,w:8}] },
    { id: 'c_dev3', cat: 'dev', title: 'Уверенный старт', icon: '🚀', cover: 'case_3.png', price: 75, drops: [{id:8,w:30},{id:10,w:28},{id:11,w:20},{id:13,w:14},{id:15,w:8}] },
    { id: 'c_ny1', cat: 'ny', title: 'Зимний Старт', icon: '❄️', cover: 'case_4.png', price: 45, drops: [{id:16,w:32},{id:17,w:25},{id:18,w:18},{id:19,w:10},{id:20,w:5},{id:21,w:4},{id:22,w:3},{id:23,w:2},{id:24,w:1}] },
    { id: 'c_ny2', cat: 'ny', title: 'Бой Курантов', icon: '🎄', cover: 'case_5.png', price: 130, drops: [{id:12,w:30},{id:25,w:25},{id:26,w:20},{id:27,w:10},{id:28,w:5},{id:29,w:4},{id:30,w:3},{id:31,w:2},{id:32,w:1}] },
    { id: 'c_ny3', cat: 'ny', title: 'Для Богачей', icon: '👑', cover: 'case_6.png', price: 500, drops: [{id:22,w:40},{id:23,w:35},{id:33,w:10},{id:34,w:6},{id:35,w:4},{id:36,w:3},{id:37,w:2}] },
    { id: 'c_bar1', cat: 'bar', title: 'Барная стойка', icon: '🍺', cover: 'case_7.png', price: 600, drops: [{id:12,w:35},{id:38,w:35},{id:39,w:20},{id:40,w:10}] },
    { id: 'c_bar2', cat: 'bar', title: 'Выдержка 50 лет', icon: '🥃', cover: 'case_8.png', price: 2500, drops: [{id:39,w:35},{id:40,w:35},{id:41,w:20},{id:42,w:7},{id:43,w:3}] },
    { id: 'c_bar3', cat: 'bar', title: 'VIP-погреб Ямы', icon: '🏺', cover: 'case_9.png', price: 10000, drops: [{id:42,w:40},{id:43,w:32},{id:44,w:18},{id:45,w:7},{id:46,w:3}] },
    { id: 'c_merch1', cat: 'merch', title: 'Гардероб Анонима', icon: '🧢', cover: 'case_10.png', price: 200, drops: [{id:47,w:35},{id:48,w:30},{id:49,w:18},{id:50,w:10},{id:51,w:5},{id:52,w:2}] },
    { id: 'c_merch2', cat: 'merch', title: 'Стиль Павла', icon: '🕶', cover: 'case_11.png', price: 850, drops: [{id:50,w:35},{id:51,w:30},{id:52,w:18},{id:53,w:10},{id:54,w:5},{id:55,w:2}] },
    { id: 'c_merch3', cat: 'merch', title: 'Арсенал Создателя', icon: '💎', cover: 'case_12.png', price: 3000, drops: [{id:56,w:38},{id:54,w:28},{id:57,w:18},{id:58,w:11},{id:59,w:5}] },
    { id: 'c_meme1', cat: 'meme', title: 'Торт или Пирог', icon: '🎂', cover: 'case_13.png', price: 280, drops: [{id:9,w:50},{id:60,w:50}] },
    { id: 'c_meme2', cat: 'meme', title: 'Соц. неравенство', icon: '⚖️', cover: 'case_14.png', price: 100, drops: [{id:1,w:25},{id:3,w:15},{id:5,w:15},{id:9,w:15},{id:32,w:12},{id:53,w:8},{id:55,w:5},{id:61,w:5}] },
    { id: 'c_meme3', cat: 'meme', title: 'Кот в мешке', icon: '🎲', cover: 'case_15.png', price: 777, drops: [{id:5,w:20},{id:18,w:20},{id:28,w:20},{id:39,w:18},{id:55,w:12},{id:44,w:7},{id:46,w:3}] }
];

function pickWeightedGift(caseObj) {
    const totalWeight = caseObj.drops.reduce((acc, d) => acc + d.w, 0);
    let rnd = Math.random() * totalWeight;
    for (const d of caseObj.drops) {
        if (rnd < d.w) return GIFTS.find(g => g.id === d.id);
        rnd -= d.w;
    }
    return GIFTS.find(g => g.id === caseObj.drops[0].id);
}

const RATES = {
    DOLG: { mult: 1, dec: 0 },
    STARS: { mult: 0.55, dec: 0 },
    USD: { mult: 0.011, dec: 2 },
    TON: { mult: 0.0018, dec: 3 }
};

let balance = parseFloat(localStorage.getItem('dy2_bal'));
if (isNaN(balance) || balance < 0) balance = 0;
let turnover = parseFloat(localStorage.getItem('dy2_turn')) || 0;
let winsCount = parseInt(localStorage.getItem('dy2_wins')) || 0;
let gamesCount = parseInt(localStorage.getItem('dy2_games')) || 0;
let inventory = JSON.parse(localStorage.getItem('dy2_inv') || '[]');

function changeBalance(delta) {
    balance = +(balance + delta).toFixed(2);
    if (balance < 0) balance = 0;
    saveStats();
}

function saveStats() {
    if (balance < 0) balance = 0;
    localStorage.setItem('dy2_bal', balance);
    localStorage.setItem('dy2_turn', turnover);
    localStorage.setItem('dy2_wins', winsCount);
    localStorage.setItem('dy2_games', gamesCount);
    localStorage.setItem('dy2_inv', JSON.stringify(inventory));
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
    document.getElementById('rank-left').innerText = turnover >= 10000 ? 'Макс. ранг!' : 'ещё ' + Math.floor(10000 - turnover) + ' Д.';
}
renderBalance();

function switchTab(tabId, btn) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    if (btn) {
        document.querySelectorAll('.floating-nav button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }
    document.getElementById('tab-' + tabId).classList.add('active');
    if (tabId === 'cases') { closeCaseScreen(); renderCases('all'); }
    if (tabId === 'bonuses') renderCalendar();
    if (tabId === 'bank') renderBank();
}
function openGame(g) {
    switchTab(g, null);
    if (g === 'upgrade') renderUpgradeUI();
    if (g === 'battle') initBattleSelect();
}
function openProfile() { switchTab('profile', null); renderProfileInv(); }
const FAKE_NAMES = ["мишаня", "Mell_163", "Директор", "Кот_777", "Артём", "Сигма"];
function pushLive(user, gift) {
    const track = document.getElementById('live-track');
    const el = document.createElement('div');
    el.className = 'live-item';
    el.innerHTML = gift.icon + ' <b>' + user + '</b> • <span style="color:#22c55e">' + gift.price + ' Д.</span>';
    track.prepend(el);
    if (track.children.length > 10) track.lastChild.remove();
}
for (let i = 0; i < 5; i++) pushLive(FAKE_NAMES[i], GIFTS[i + 3]);
setInterval(() => {
    const u = FAKE_NAMES[Math.floor(Math.random() * FAKE_NAMES.length)];
    const g = GIFTS[Math.floor(Math.random() * GIFTS.length)];
    pushLive(u, g);
}, 5000);

let activeCase = null, caseMult = 1, isTurbo = false, isSpinning = false, lastWonBatch = [];

function filterCases(cat, btn) {
    document.querySelectorAll('.filter-pills .pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    renderCases(cat);
}

function renderCases(cat) {
    const cont = document.getElementById('cases-container');
    const filtered = cat === 'all' ? CASES_DATA : CASES_DATA.filter(c => c.cat === cat);
    cont.innerHTML = '<div class="cases-grid">' + filtered.map(c =>
        '<div class="gift-card" onclick="selectCase(\'' + c.id + '\')">' +
            '<div class="case-art">' +
                '<img src="img/' + c.cover + '" style="width:68px;height:68px;object-fit:contain;" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-block\';">' +
                '<span style="display:none;">' + c.icon + '</span>' +
            '</div>' +
            '<div class="case-title">' + c.title + '</div>' +
            '<button class="btn btn-glass-accent">' + (c.price === 0 ? 'Бесплатно' : c.price + ' Д.') + '</button>' +
        '</div>'
    ).join('') + '</div>';
}
renderCases('all');

function selectCase(id) {
    activeCase = CASES_DATA.find(c => c.id === id);
    document.getElementById('cases-container').style.display = 'none';
    document.querySelector('.filter-pills').style.display = 'none';
    document.getElementById('case-open-screen').style.display = 'block';
    document.getElementById('multi-drop-result').style.display = 'none';
    document.getElementById('open-case-icon').innerHTML = '<img src="img/' + activeCase.cover + '" style="width:48px;height:48px;object-fit:contain;" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-block\';"><span style="display:none;">' + activeCase.icon + '</span>';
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
    document.getElementById('spin-case-btn').innerText = total === 0 ? 'Открыть бесплатно' : 'Открыть за ' + total + ' Д.';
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
            const g = pickWeightedGift(activeCase);
            stripHtml += '<div class="r-item" id="r-' + r + '-' + i + '" style="--item-glow:' + g.color + '33;--item-border:' + g.color + '66;">' + renderGiftVisual(g, 34) + '<small style="font-size:10px;color:#cbd5e1">' + g.price + ' Д.</small></div>';
        }
        wrap.innerHTML += '<div class="roulette-row"><div class="roulette-pointer-top">▼</div><div class="roulette-strip" id="strip-' + r + '">' + stripHtml + '</div><div class="roulette-pointer-bot">▲</div></div>';
    }
}

function spinCase() {
    if (isSpinning) return;
    if (activeCase.price === 0) {
        const lastFree = localStorage.getItem('dy2_last_free');
        const today = new Date().toDateString();
        if (lastFree === today) return alert('Бесплатный кейс дня уже открыт! Приходи завтра.');
        localStorage.setItem('dy2_last_free', today);
    }

    const totalCost = activeCase.price * caseMult;
    if (balance < totalCost) return alert('Не хватает Долгов (Д.)! Зайди в Банк за микрозаймом.');
    changeBalance(-totalCost);
    isSpinning = true;
    haptic('med');
    document.getElementById('multi-drop-result').style.display = 'none';
    buildRouletteRows();

    lastWonBatch = [];
    const dur = isTurbo ? 350 : 2800;

    setTimeout(() => {
        for (let r = 0; r < caseMult; r++) {
            const winGift = pickWeightedGift(activeCase);
            lastWonBatch.push(winGift);

            const winSlot = document.getElementById('r-' + r + '-24');
            winSlot.innerHTML = renderGiftVisual(winGift, 36) + '<small style="font-size:10px;color:#fff;font-weight:bold;">' + winGift.price + ' Д.</small>';
            winSlot.style.setProperty('--item-glow', winGift.color + '55');
            winSlot.style.setProperty('--item-border', winGift.color);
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
        haptic(totalWinVal >= totalCost ? 'win' : 'light');
        lastWonBatch.forEach(g => pushLive("Ты", g));

        document.getElementById('won-items-list').innerHTML = lastWonBatch.map(g =>
            '<div class="mini-item" style="--item-glow:' + g.color + '44;--item-border:' + g.color + '88;">' + renderGiftVisual(g, 34) + '<div><b>' + g.name + '</b></div><div style="color:#fde047">' + g.price + ' Д.</div></div>'
        ).join('');

        const realGifts = lastWonBatch.filter(g => !g.isMoney);
        document.getElementById('fast-upgrade-btn').style.display = realGifts.length > 0 ? 'block' : 'none';
        document.getElementById('keep-all-btn').style.display = realGifts.length > 0 ? 'block' : 'none';

        document.getElementById('sell-all-dolg').innerText = 'Забрать (' + totalWinVal + ' Д.)';
        document.getElementById('sell-all-stars').innerText = 'В ⭐️ (' + Math.max(1, Math.round(totalWinVal * RATES.STARS.mult)) + ')';
        document.getElementById('sell-all-usd').innerText = 'В $ (' + (totalWinVal * RATES.USD.mult).toFixed(2) + ')';
        document.getElementById('sell-all-ton').innerText = 'В 💎 (' + (totalWinVal * RATES.TON.mult).toFixed(3) + ')';
        document.getElementById('multi-drop-result').style.display = 'block';
    }, dur + 150);
}

function sellAllWon(cur) {
    const sum = lastWonBatch.reduce((s, g) => s + g.price, 0);
    changeBalance(sum);
    lastWonBatch = [];
    document.getElementById('currency-select').value = cur;
    renderBalance();
    document.getElementById('multi-drop-result').style.display = 'none';
}

function keepAllWon() {
    let moneySum = 0;
    lastWonBatch.forEach(g => {
        if (g.isMoney) moneySum += g.price;
        else inventory.push(g);
    });
    if (moneySum > 0) changeBalance(moneySum);
    lastWonBatch = [];
    saveStats();
    document.getElementById('multi-drop-result').style.display = 'none';
    alert(moneySum > 0 ? 'Подарки в инвентаре, а монеты (+' + moneySum + ' Д.) на балансе!' : 'Подарки добавлены в инвентарь!');
}

function sendDropToUpgrade() {
    let moneySum = 0;
    const realGifts = [];
    lastWonBatch.forEach(g => {
        if (g.isMoney) moneySum += g.price;
        else realGifts.push(g);
    });
    if (moneySum > 0) changeBalance(moneySum);
    if (realGifts.length === 0) return;

    realGifts.sort((a, b) => b.price - a.price);
    inventory.push(...realGifts);
    const targetIdx = inventory.length - realGifts.length;
    lastWonBatch = [];
    saveStats();
    document.getElementById('multi-drop-result').style.display = 'none';

    openGame('upgrade');
    pickUpgFrom(targetIdx);
}
// --- БАНК: МИКРОЗАЙМ (×1.3/ДЕНЬ) И ВКЛАД (+1.3%/ДЕНЬ) ---
function renderBank() {
    const loan = JSON.parse(localStorage.getItem('dy2_loan') || 'null');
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

    const dep = JSON.parse(localStorage.getItem('dy2_dep') || 'null');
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
    localStorage.setItem('dy2_loan', JSON.stringify({ amount: amt, time: Date.now() }));
    changeBalance(amt);
    haptic('win');
    renderBank();
    alert('Выдан микрозайм +' + amt + ' Д.! Не забудь вернуть, долг растёт на ×1.3 каждый день.');
}

function repayLoan() {
    const loan = JSON.parse(localStorage.getItem('dy2_loan') || 'null');
    if (!loan) return;
    const days = Math.floor((Date.now() - loan.time) / 86400000);
    const currentDebt = Math.ceil(loan.amount * Math.pow(1.3, days));
    if (balance < currentDebt) return alert('Не хватает средств! Нужно ' + currentDebt + ' Д.');
    changeBalance(-currentDebt);
    localStorage.removeItem('dy2_loan');
    haptic('win');
    renderBank();
    alert('Долг перед Ямой полностью погашен!');
}

function openDeposit() {
    const amt = parseFloat(document.getElementById('dep-amount-input').value);
    if (isNaN(amt) || amt < 100) return alert('Минимальный вклад — 100 Д.');
    if (balance < amt) return alert('Не хватает Д. на балансе!');
    changeBalance(-amt);
    localStorage.setItem('dy2_dep', JSON.stringify({ amount: amt, time: Date.now() }));
    haptic('win');
    renderBank();
}

function withdrawDeposit() {
    const dep = JSON.parse(localStorage.getItem('dy2_dep') || 'null');
    if (!dep) return;
    const days = Math.floor((Date.now() - dep.time) / 86400000);
    const currentVal = +(dep.amount * Math.pow(1.013, days)).toFixed(2);
    changeBalance(currentVal);
    localStorage.removeItem('dy2_dep');
    haptic('win');
    renderBank();
    alert('Вклад закрыт! На баланс зачислено ' + currentVal + ' Д.');
}

// --- ГИБКИЙ АПГРЕЙДЕР ---
let upgFrom = null, upgTo = null, upgMode = 'from', upgFilter = 'all', wheelRot = 0, isUpgrading = false;

function setUpgFilter(f) { upgFilter = f; renderUpgradeUI(); }

function renderUpgradeUI() {
    const grid = document.getElementById('upg-items-grid');
    const filterBox = document.getElementById('upg-nft-filter');
    if (upgMode === 'from') {
        document.getElementById('picker-title').innerText = 'Выбери свой подарок из инвентаря:';
        filterBox.style.display = 'none';
        grid.innerHTML = inventory.length === 0
            ? '<div class="sub" style="grid-column:1/4">Инвентарь пуст — введи ставку в Д. выше!</div>'
            : inventory.map((g, i) => '<div class="mini-item" style="--item-glow:' + g.color + '33;--item-border:' + g.color + '77;" onclick="pickUpgFrom(' + i + ')">' + renderGiftVisual(g, 30) + '<div><b>' + g.name + '</b></div><div>' + g.price + ' Д.</div></div>').join('');
    } else {
        document.getElementById('picker-title').innerText = 'Выбери подарок/NFT или впиши цель в Д.:';
        filterBox.style.display = 'flex';
        const catalog = GIFTS.filter(g => !g.isMoney && (upgFilter === 'all' || g.nft));
        grid.innerHTML = catalog.map(g => '<div class="mini-item" style="--item-glow:' + g.color + '33;--item-border:' + g.color + '77;" onclick="pickUpgTo(' + g.id + ')">' + renderGiftVisual(g, 30) + '<div><b>' + g.name + '</b></div><div>' + g.price + ' Д.</div></div>').join('');
    }
    updateUpgWheel();
}

function toggleUpgMode(m) { upgMode = m; renderUpgradeUI(); }
function pickUpgFrom(idx) {
    const item = inventory[idx];
    upgFrom = { type: 'item', idx, price: item.price, name: item.name, icon: item.icon };
    document.getElementById('slot-from-val').innerText = item.icon + ' ' + item.price + ' Д.';
    document.getElementById('upg-bet-input').value = '';
    upgMode = 'to'; renderUpgradeUI();
}
function setUpgBetAmount() {
    const val = parseFloat(document.getElementById('upg-bet-input').value);
    if (val > 0) {
        upgFrom = { type: 'bal', price: val, name: val + ' Д.', icon: '💎' };
        document.getElementById('slot-from-val').innerText = '💎 ' + val + ' Д.';
    } else { upgFrom = null; document.getElementById('slot-from-val').innerText = 'Выбрать'; }
    updateUpgWheel();
}
function setUpgTargetAmount() {
    const val = parseFloat(document.getElementById('upg-target-input').value);
    if (val > 0) {
        upgTo = { type: 'cash', price: val, name: val + ' Д. (₽)', icon: '💎' };
        document.getElementById('slot-to-val').innerText = '💎 ' + val + ' Д.';
        document.getElementById('wheel-center-icon').innerText = '💎';
        document.getElementById('wheel-center-text').innerText = val + ' Д. на баланс';
    } else { upgTo = null; document.getElementById('slot-to-val').innerText = 'Выбрать'; }
    updateUpgWheel();
}
function pickUpgTo(id) {
    const g = GIFTS.find(x => x.id === id);
    upgTo = { type: 'gift', gift: g, price: g.price, name: g.name, icon: g.icon };
    document.getElementById('slot-to-val').innerText = g.icon + ' ' + g.price + ' Д.';
    document.getElementById('upg-target-input').value = '';
    document.getElementById('wheel-center-icon').innerHTML = renderGiftVisual(g, 38);
    document.getElementById('wheel-center-text').innerText = g.name + ' (' + g.price + ' Д.)';
    updateUpgWheel();
}
function setUpgMult(m) {
    if (!upgFrom) return alert('Сначала выбери ставку или подарок слева!');
    const targetPrice = Math.round(upgFrom.price * m);
    document.getElementById('upg-target-input').value = targetPrice;
    setUpgTargetAmount();
}

function updateUpgWheel() {
    const wheel = document.getElementById('wheel-circle');
    if (!upgFrom || !upgTo || upgTo.price <= upgFrom.price) {
        document.getElementById('upg-chance').innerText = '0 %';
        wheel.style.background = 'conic-gradient(var(--accent) 0deg, rgba(255,255,255,0.08) 0deg)';
        return 0;
    }
    const chance = Math.min(94, Math.max(1, Math.round((upgFrom.price / upgTo.price) * 95)));
    document.getElementById('upg-chance').innerText = chance + ' %';
    const deg = (chance / 100) * 360;
    wheel.style.background = 'conic-gradient(var(--accent) ' + deg + 'deg, rgba(255,255,255,0.08) ' + deg + 'deg)';
    return chance;
}

function runUpgrade() {
    if (isUpgrading) return;
    const chance = updateUpgWheel();
    if (chance <= 0) return alert('Выбери ставку и цель дороже ставки!');
    if (upgFrom.type === 'bal' && balance < upgFrom.price) return alert('Не хватает Д. на балансе!');

    isUpgrading = true;
    haptic('med');
    if (upgFrom.type === 'bal') changeBalance(-upgFrom.price);
    else { inventory.splice(upgFrom.idx, 1); saveStats(); }

    const godLuck = document.getElementById('god-luck') && document.getElementById('god-luck').checked;
    const win = godLuck ? (Math.random() * 100 < 95) : (Math.random() * 100 < chance);

    const winDeg = (chance / 100) * 360;
    const targetSectorAngle = win ? (Math.random() * (winDeg - 6) + 3) : (winDeg + Math.random() * (354 - winDeg) + 3);
    const currentMod = wheelRot % 360;
    wheelRot += 1440 + (180 - targetSectorAngle - currentMod + 360) % 360;
    document.getElementById('wheel-circle').style.transform = 'rotate(' + wheelRot + 'deg)';

    setTimeout(() => {
        isUpgrading = false;
        addTurnover(upgFrom.price, win);
        haptic(win ? 'win' : 'lose');
        if (win) {
            if (upgTo.type === 'gift') { inventory.push(upgTo.gift); saveStats(); pushLive("Ты", upgTo.gift); }
            else { changeBalance(upgTo.price); }
            document.getElementById('upg-status').innerText = '🎉 УСПЕХ! Получено: ' + upgTo.name;
        } else {
            document.getElementById('upg-status').innerText = '💥 Не повезло в ' + (100 - chance) + '%...';
        }
        upgFrom = null;
        document.getElementById('slot-from-val').innerText = 'Выбрать';
        document.getElementById('upg-bet-input').value = '';
        renderUpgradeUI();
    }, 1250);
}

// --- КОРОВКА И РАКЕТКА ---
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
// --- БАНК: МИКРОЗАЙМ (×1.3/ДЕНЬ) И ВКЛАД (+1.3%/ДЕНЬ) ---
function renderBank() {
    const loan = JSON.parse(localStorage.getItem('dy2_loan') || 'null');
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

    const dep = JSON.parse(localStorage.getItem('dy2_dep') || 'null');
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
    localStorage.setItem('dy2_loan', JSON.stringify({ amount: amt, time: Date.now() }));
    changeBalance(amt);
    haptic('win');
    renderBank();
    alert('Выдан микрозайм +' + amt + ' Д.! Не забудь вернуть, долг растёт на ×1.3 каждый день.');
}

function repayLoan() {
    const loan = JSON.parse(localStorage.getItem('dy2_loan') || 'null');
    if (!loan) return;
    const days = Math.floor((Date.now() - loan.time) / 86400000);
    const currentDebt = Math.ceil(loan.amount * Math.pow(1.3, days));
    if (balance < currentDebt) return alert('Не хватает средств! Нужно ' + currentDebt + ' Д.');
    changeBalance(-currentDebt);
    localStorage.removeItem('dy2_loan');
    haptic('win');
    renderBank();
    alert('Долг перед Ямой полностью погашен!');
}

function openDeposit() {
    const amt = parseFloat(document.getElementById('dep-amount-input').value);
    if (isNaN(amt) || amt < 100) return alert('Минимальный вклад — 100 Д.');
    if (balance < amt) return alert('Не хватает Д. на балансе!');
    changeBalance(-amt);
    localStorage.setItem('dy2_dep', JSON.stringify({ amount: amt, time: Date.now() }));
    haptic('win');
    renderBank();
}

function withdrawDeposit() {
    const dep = JSON.parse(localStorage.getItem('dy2_dep') || 'null');
    if (!dep) return;
    const days = Math.floor((Date.now() - dep.time) / 86400000);
    const currentVal = +(dep.amount * Math.pow(1.013, days)).toFixed(2);
    changeBalance(currentVal);
    localStorage.removeItem('dy2_dep');
    haptic('win');
    renderBank();
    alert('Вклад закрыт! На баланс зачислено ' + currentVal + ' Д.');
}

// --- ГИБКИЙ АПГРЕЙДЕР ---
let upgFrom = null, upgTo = null, upgMode = 'from', upgFilter = 'all', wheelRot = 0, isUpgrading = false;

function setUpgFilter(f) { upgFilter = f; renderUpgradeUI(); }

function renderUpgradeUI() {
    const grid = document.getElementById('upg-items-grid');
    const filterBox = document.getElementById('upg-nft-filter');
    if (upgMode === 'from') {
        document.getElementById('picker-title').innerText = 'Выбери свой подарок из инвентаря:';
        filterBox.style.display = 'none';
        grid.innerHTML = inventory.length === 0
            ? '<div class="sub" style="grid-column:1/4">Инвентарь пуст — введи ставку в Д. выше!</div>'
            : inventory.map((g, i) => '<div class="mini-item" style="--item-glow:' + g.color + '33;--item-border:' + g.color + '77;" onclick="pickUpgFrom(' + i + ')">' + renderGiftVisual(g, 30) + '<div><b>' + g.name + '</b></div><div>' + g.price + ' Д.</div></div>').join('');
    } else {
        document.getElementById('picker-title').innerText = 'Выбери подарок/NFT или впиши цель в Д.:';
        filterBox.style.display = 'flex';
        const catalog = GIFTS.filter(g => !g.isMoney && (upgFilter === 'all' || g.nft));
        grid.innerHTML = catalog.map(g => '<div class="mini-item" style="--item-glow:' + g.color + '33;--item-border:' + g.color + '77;" onclick="pickUpgTo(' + g.id + ')">' + renderGiftVisual(g, 30) + '<div><b>' + g.name + '</b></div><div>' + g.price + ' Д.</div></div>').join('');
    }
    updateUpgWheel();
}

function toggleUpgMode(m) { upgMode = m; renderUpgradeUI(); }
function pickUpgFrom(idx) {
    const item = inventory[idx];
    upgFrom = { type: 'item', idx, price: item.price, name: item.name, icon: item.icon };
    document.getElementById('slot-from-val').innerText = item.icon + ' ' + item.price + ' Д.';
    document.getElementById('upg-bet-input').value = '';
    upgMode = 'to'; renderUpgradeUI();
}
function setUpgBetAmount() {
    const val = parseFloat(document.getElementById('upg-bet-input').value);
    if (val > 0) {
        upgFrom = { type: 'bal', price: val, name: val + ' Д.', icon: '💎' };
        document.getElementById('slot-from-val').innerText = '💎 ' + val + ' Д.';
    } else { upgFrom = null; document.getElementById('slot-from-val').innerText = 'Выбрать'; }
    updateUpgWheel();
}
function setUpgTargetAmount() {
    const val = parseFloat(document.getElementById('upg-target-input').value);
    if (val > 0) {
        upgTo = { type: 'cash', price: val, name: val + ' Д. (₽)', icon: '💎' };
        document.getElementById('slot-to-val').innerText = '💎 ' + val + ' Д.';
        document.getElementById('wheel-center-icon').innerText = '💎';
        document.getElementById('wheel-center-text').innerText = val + ' Д. на баланс';
    } else { upgTo = null; document.getElementById('slot-to-val').innerText = 'Выбрать'; }
    updateUpgWheel();
}
function pickUpgTo(id) {
    const g = GIFTS.find(x => x.id === id);
    upgTo = { type: 'gift', gift: g, price: g.price, name: g.name, icon: g.icon };
    document.getElementById('slot-to-val').innerText = g.icon + ' ' + g.price + ' Д.';
    document.getElementById('upg-target-input').value = '';
    document.getElementById('wheel-center-icon').innerHTML = renderGiftVisual(g, 38);
    document.getElementById('wheel-center-text').innerText = g.name + ' (' + g.price + ' Д.)';
    updateUpgWheel();
}
function setUpgMult(m) {
    if (!upgFrom) return alert('Сначала выбери ставку или подарок слева!');
    const targetPrice = Math.round(upgFrom.price * m);
    document.getElementById('upg-target-input').value = targetPrice;
    setUpgTargetAmount();
}

function updateUpgWheel() {
    const wheel = document.getElementById('wheel-circle');
    if (!upgFrom || !upgTo || upgTo.price <= upgFrom.price) {
        document.getElementById('upg-chance').innerText = '0 %';
        wheel.style.background = 'conic-gradient(var(--accent) 0deg, rgba(255,255,255,0.08) 0deg)';
        return 0;
    }
    const chance = Math.min(94, Math.max(1, Math.round((upgFrom.price / upgTo.price) * 95)));
    document.getElementById('upg-chance').innerText = chance + ' %';
    const deg = (chance / 100) * 360;
    wheel.style.background = 'conic-gradient(var(--accent) ' + deg + 'deg, rgba(255,255,255,0.08) ' + deg + 'deg)';
    return chance;
}

function runUpgrade() {
    if (isUpgrading) return;
    const chance = updateUpgWheel();
    if (chance <= 0) return alert('Выбери ставку и цель дороже ставки!');
    if (upgFrom.type === 'bal' && balance < upgFrom.price) return alert('Не хватает Д. на балансе!');

    isUpgrading = true;
    haptic('med');
    if (upgFrom.type === 'bal') changeBalance(-upgFrom.price);
    else { inventory.splice(upgFrom.idx, 1); saveStats(); }

    const godLuck = document.getElementById('god-luck') && document.getElementById('god-luck').checked;
    const win = godLuck ? (Math.random() * 100 < 95) : (Math.random() * 100 < chance);

    const winDeg = (chance / 100) * 360;
    const targetSectorAngle = win ? (Math.random() * (winDeg - 6) + 3) : (winDeg + Math.random() * (354 - winDeg) + 3);
    const currentMod = wheelRot % 360;
    wheelRot += 1440 + (180 - targetSectorAngle - currentMod + 360) % 360;
    document.getElementById('wheel-circle').style.transform = 'rotate(' + wheelRot + 'deg)';

    setTimeout(() => {
        isUpgrading = false;
        addTurnover(upgFrom.price, win);
        haptic(win ? 'win' : 'lose');
        if (win) {
            if (upgTo.type === 'gift') { inventory.push(upgTo.gift); saveStats(); pushLive("Ты", upgTo.gift); }
            else { changeBalance(upgTo.price); }
            document.getElementById('upg-status').innerText = '🎉 УСПЕХ! Получено: ' + upgTo.name;
        } else {
            document.getElementById('upg-status').innerText = '💥 Не повезло в ' + (100 - chance) + '%...';
        }
        upgFrom = null;
        document.getElementById('slot-from-val').innerText = 'Выбрать';
        document.getElementById('upg-bet-input').value = '';
        renderUpgradeUI();
    }, 1250);
}

// --- КОРОВКА И РАКЕТКА ---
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
// --- АДВЕНТ-КАЛЕНДАРЬ, ПРОФИЛЬ И АДМИНКА ---
function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    const today = new Date().getDate();
    document.getElementById('today-date-label').innerText = today + ' декабря';
    const claimed = JSON.parse(localStorage.getItem('dy2_advent') || '[]');
    grid.innerHTML = '';
    for (let d = 1; d <= 28; d++) {
        const isToday = d === today, isDone = claimed.includes(d);
        grid.innerHTML += '<div class="cal-day ' + (isToday ? 'today' : '') + ' ' + (isDone ? 'claimed' : '') + '" onclick="claimAdventDay(' + d + ')"><div class="cal-num">' + d + ' ' + (isDone ? '✓' : '') + '</div><div class="cal-icon">' + (d % 3 === 0 ? '🎁' : d % 2 === 0 ? '🧸' : '💎') + '</div><div class="cal-prize">+' + (d * 15) + ' Д.</div></div>';
    }
}
function claimTodayAdvent() { claimAdventDay(new Date().getDate()); }
function claimAdventDay(d) {
    if (d !== new Date().getDate()) return alert('Этот подарок откроется ' + d + ' числа!');
    let claimed = JSON.parse(localStorage.getItem('dy2_advent') || '[]');
    if (claimed.includes(d)) return alert('Сегодняшний подарок уже забран!');
    claimed.push(d); localStorage.setItem('dy2_advent', JSON.stringify(claimed));
    const prize = d * 15;
    changeBalance(prize); haptic('win'); renderCalendar();
    alert('🎉 Адвент-подарок за ' + d + ' число: +' + prize + ' Д.!');
}

function renderProfileInv() {
    const list = document.getElementById('profile-inv-grid');
    list.innerHTML = inventory.length === 0
        ? '<div class="sub" style="grid-column:1/3">Пока пусто. Открой кейс!</div>'
        : inventory.map((g, i) =>
            '<div class="gift-card" style="--item-glow:' + g.color + '33;--item-border:' + g.color + '77;">' +
                '<div class="case-art">' + renderGiftVisual(g, 48) + '</div>' +
                '<b>' + g.name + '</b>' +
                '<div style="color:#fde047;font-size:12px;margin:4px 0">' + g.price + ' Д.</div>' +
                '<button class="btn btn-glass-accent" style="padding:6px;font-size:12px" onclick="sellFromProfile(' + i + ')">Продать</button>' +
            '</div>'
        ).join('');
}
function sellFromProfile(i) {
    changeBalance(inventory[i].price);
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
    if (!isNaN(amt) && amt > 0) { changeBalance(amt); alert('Начислено +' + amt + ' Д.'); }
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
    const code = 'DOLG-' + amt + '-' + rnd + '-' + makeHash(amt + '-' + rnd);
    const out = document.getElementById('dev-promo-result');
    out.style.display = 'block';
    out.innerText = code + ' (нажми чтобы скопировать)';
    out.onclick = () => {
        if (navigator.clipboard) navigator.clipboard.writeText(code);
        alert('Код ' + code + ' скопирован!');
    };
}
function redeemPromo() {
    const inp = document.getElementById('promo-input').value.trim().toUpperCase();
    const p = inp.split('-');
    if (p.length !== 4 || p[0] !== 'DOLG' || makeHash(p[1] + '-' + p[2]) !== p[3]) return alert('Неверный код!');
    let used = JSON.parse(localStorage.getItem('dy2_used') || '[]');
    if (used.includes(inp)) return alert('Код уже активирован!');
    used.push(inp); localStorage.setItem('dy2_used', JSON.stringify(used));
    changeBalance(parseInt(p[1])); haptic('win');
    alert('🎉 Активировано +' + p[1] + ' Д.!');
}

// ==========================================
// ОБЛАЧНЫЙ СЕРВЕР FIREBASE + КЕЙС-БАТЛ 1 НА 1
// ==========================================
const firebaseConfig = {
    apiKey: "AIzaSyADZxUPq49UqSL79tTkpnQYVCDmIULQ3N8",
    authDomain: "https://firebaseapp.com",
    databaseURL: "https://firebaseio.com",
    projectId: "dolgym-668cc",
    storageBucket: "dolgym-668cc.firebasestorage.app",
    messagingSenderId: "722929344934"
};

let db = null;
try {
    if (window.firebase) {
        firebase.initializeApp(firebaseConfig);
        db = firebase.database();
    }
} catch (e) {}

function syncUserToCloud() {
    if (!db || !currentUserId) return;
    const userName = document.getElementById('prof-name').innerText.replace(/•/g, '');
    db.ref('users/' + currentUserId).set({
        name: userName, balance: balance, turnover: turnover,
        wins: winsCount, games: gamesCount, inventory: inventory, updatedAt: Date.now()
    });
}

function loadUserFromCloud() {
    if (!db || !currentUserId) return;
    db.ref('users/' + currentUserId).once('value').then((snap) => {
        const data = snap.val();
        if (data) {
            balance = parseFloat(data.balance) || 0;
            turnover = parseFloat(data.turnover) || 0;
            winsCount = parseInt(data.wins) || 0;
            gamesCount = parseInt(data.games) || 0;
            inventory = data.inventory || [];
            saveStatsLocalOnly();
        } else { syncUserToCloud(); }
    });
}

const saveStatsLocalOnly = saveStats;
saveStats = function() { saveStatsLocalOnly(); syncUserToCloud(); };

if (db) {
    loadUserFromCloud();
    db.ref('live').limitToLast(10).on('child_added', (snap) => {
        const item = snap.val();
        if (!item) return;
        const track = document.getElementById('live-track');
        const el = document.createElement('div');
        el.className = 'live-item';
        el.innerHTML = item.icon + ' <b>' + item.user + '</b> • <span style="color:#22c55e">' + item.price + ' Д.</span>';
        track.prepend(el);
        if (track.children.length > 12) track.lastChild.remove();
    });
}

const origPushLive = pushLive;
pushLive = function(user, gift) {
    if (db && user === "Ты") {
        const realName = document.getElementById('prof-name').innerText.replace(/•/g, '') || "Игрок";
        db.ref('live').push({ user: realName, icon: gift.icon, price: gift.price, ts: Date.now() });
    } else if (!db) { origPushLive(user, gift); }
};

function initBattleSelect() {
    const sel = document.getElementById('battle-case-select');
    sel.innerHTML = CASES_DATA.filter(c => c.price > 0).map(c => '<option value="' + c.id + '">' + c.title + ' (' + c.price + ' Д.)</option>').join('');
}

let activeBattleCode = null, battleListener = null;

function createBattleRoom() {
    if (!db) return alert('База данных не подключена!');
    const caseId = document.getElementById('battle-case-select').value;
    const cObj = CASES_DATA.find(c => c.id === caseId);
    if (!cObj || balance < cObj.price) return alert('Не хватает Долгов (Д.)!');

    changeBalance(-cObj.price);
    const code = String(Math.floor(10000 + Math.random() * 90000));
    const myName = document.getElementById('prof-name').innerText.replace(/•/g, '') || "Игрок 1";
    const myDrop = pickWeightedGift(cObj);

    db.ref('battles/' + code).set({
        code: code, caseId: cObj.id, casePrice: cObj.price, status: 'waiting',
        p1: { id: currentUserId, name: myName, drop: myDrop }, p2: null
    }).then(() => enterBattleArena(code));
}

function joinBattleRoom() {
    if (!db) return alert('База данных не подключена!');
    const code = document.getElementById('battle-code-input').value.trim();
    if (code.length !== 5) return alert('Введи 5-значный код комнаты!');

    db.ref('battles/' + code).once('value').then((snap) => {
        const room = snap.val();
        if (!room) return alert('Комната не найдена!');
        if (room.status !== 'waiting') return alert('Дуэль уже завершена!');
        if (room.p1 && room.p1.id === currentUserId) return alert('Нельзя зайти в свою же комнату!');
        if (balance < room.casePrice) return alert('Не хватает Долгов (Д.)!');

        changeBalance(-room.casePrice);
        const cObj = CASES_DATA.find(c => c.id === room.caseId);
        const myName = document.getElementById('prof-name').innerText.replace(/•/g, '') || "Игрок 2";
        const myDrop = pickWeightedGift(cObj);

        db.ref('battles/' + code).update({
            status: 'finished', p2: { id: currentUserId, name: myName, drop: myDrop }
        }).then(() => enterBattleArena(code));
    });
}

function enterBattleArena(code) {
    activeBattleCode = code;
    document.getElementById('battle-lobby').style.display = 'none';
    document.getElementById('battle-arena').style.display = 'block';
    const codeEl = document.getElementById('battle-room-code');
    codeEl.innerText = code + ' (копировать)';
    codeEl.onclick = () => { if (navigator.clipboard) navigator.clipboard.writeText(code); alert('Код ' + code + ' скопирован!'); };

    document.getElementById('battle-p1-drop').innerText = '❓';
    document.getElementById('battle-p1-val').innerText = 'Ожидание...';
    document.getElementById('battle-p2-drop').innerText = '❓';
    document.getElementById('battle-p2-val').innerText = 'Ожидание...';
    document.getElementById('battle-status-text').innerText = 'Ждём подключения соперника...';

    let rewardGiven = false;
    battleListener = db.ref('battles/' + code).on('value', (snap) => {
        const room = snap.val();
        if (!room) return;
        if (room.p1) document.getElementById('battle-p1-name').innerText = room.p1.name;
if (room.p2) document.getElementById('battle-p2-name').innerText = room.p2.name;
if (room.status === 'finished' && room.p1 && room.p2 && !rewardGiven) {
rewardGiven = true;
document.getElementById('battle-status-text').innerText = '⚔️ Крутим кейсы...';
haptic('med');
setTimeout(() => {
const d1 = room.p1.drop, d2 = room.p2.drop;
document.getElementById('battle-p1-drop').innerHTML = renderGiftVisual(d1, 40);
document.getElementById('battle-p1-val').innerText = d1.name + ' (' + d1.price + ' Д.)';
document.getElementById('battle-p2-drop').innerHTML = renderGiftVisual(d2, 40);
document.getElementById('battle-p2-val').innerText = d2.name + ' (' + d2.price + ' Д.)';
const iAmP1 = (room.p1.id === currentUserId);
const myVal = iAmP1 ? d1.price : d2.price;
const oppVal = iAmP1 ? d2.price : d1.price;
if (myVal > oppVal) {
haptic('win'); addTurnover(room.casePrice, true); giveBattleLoot([d1, d2]);
document.getElementById('battle-status-text').innerText = '🏆 ПОБЕДА! Забрано: ' + (d1.price + d2.price) + ' Д.!';
} else if (myVal < oppVal) {
haptic('lose'); addTurnover(room.casePrice, false);
document.getElementById('battle-status-text').innerText = '💀 Поражение! Соперник забрал весь дроп.';
} else {
haptic('light'); giveBattleLoot([iAmP1 ? d1 : d2]);
document.getElementById('battle-status-text').innerText = '🤝 Ничья! Каждый забрал свой приз.';
}
}, 1500);
}
});
}
function giveBattleLoot(items) {
let cash = 0;
items.forEach(item => { if (item.isMoney) cash += item.price; else inventory.push(item); });
if (cash > 0) changeBalance(cash);
saveStats();
}
function leaveBattleRoom() {
if (db && activeBattleCode && battleListener) db.ref('battles/' + activeBattleCode).off('value', battleListener);
activeBattleCode = null;
document.getElementById('battle-arena').style.display = 'none';
document.getElementById('battle-lobby').style.display = 'block';
}
            const el = document.createElement('div');
            el.style.cssText = 'position:absolute;left:' + x + 'px;top:' + y + 'px;transform:translate(-50%,-50%);width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.16);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:17px;line-height:1;';

            const ic = document.createElement('span');
            ic.innerText = slot.icon;
            const sm = document.createElement('small');
            sm.style.fontSize = '9px';
            sm.style.color = '#fde047';
            sm.innerText = slot.price;

            el.appendChild(ic);
            el.appendChild(sm);
            ring.appendChild(el);
        });
    }
}

function spinClockWheel() {
    if (isClockSpinning) return;
    const cfg = CLOCK_MODES[activeClockMode];

    if (typeof getTotalDebt === 'function' && getTotalDebt() > 0 && cfg.cost > 500) {
        return alert('⛔️ Куда на Часовую стрелку с долгами (' + getTotalDebt() + ' Д.)? Лимит для должников до 500 Д.!');
    }
    if (balance < cfg.cost) return alert('Не хватает Долгов (Д.)!');

    balance -= cfg.cost;
    saveStats();
    isClockSpinning = true;

    const vig = document.getElementById('timeoff-vignette');
    if (vig) {
        vig.style.background = activeClockMode === 'hour'
            ? 'radial-gradient(circle at center, transparent 28%, rgba(127, 29, 29, 0.94) 95%)'
            : 'radial-gradient(circle at center, transparent 32%, rgba(0, 0, 0, 0.92) 95%)';
        vig.style.opacity = '1';
    }

    const sumW = cfg.slots.reduce((s, x) => s + x.w, 0);
    let r = Math.random() * sumW;
    let winIdx = 0;
    for (let i = 0; i < cfg.slots.length; i++) {
        if (r < cfg.slots.at(i).w) { winIdx = i; break; }
        r -= cfg.slots.at(i).w;
    }
    const wonSlot = cfg.slots.at(winIdx);

    const stepDeg = 360 / cfg.slots.length;
    const targetSectorAngle = winIdx * stepDeg;
    const currentMod = ((clockHandDeg % 360) + 360) % 360;
    let delta = targetSectorAngle - currentMod;
    if (delta < 0) delta += 360;
    clockHandDeg += cfg.turns * 360 + delta;

    const hand = document.getElementById('clock-hand');
    if (hand) {
        hand.style.transition = 'transform ' + cfg.dur + 'ms cubic-bezier(0.12, 0.85, 0.22, 1)';
        hand.style.transform = 'rotate(' + clockHandDeg + 'deg)';
    }

    document.getElementById('clock-status').innerText = '⏱ Время замедляется...';

    const startTime = Date.now();
    let tickCount = 0;
    const timerInt = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const sec = Math.floor(elapsed / 1000);
        const ms = Math.floor((elapsed % 1000) / 10);
        const tEl = document.getElementById('clock-timer-val');
        if (tEl) tEl.innerText = '00:0' + sec + '.' + (ms < 10 ? '0' + ms : ms);

        tickCount++;
        const tickStep = elapsed < cfg.dur * 0.5 ? 2 : (elapsed < cfg.dur * 0.8 ? 4 : 7);
        if (tickCount % tickStep === 0) playClockTickSound(activeClockMode === 'hour' ? 420 : 680);
    }, 35);

    setTimeout(() => {
        clearInterval(timerInt);
        isClockSpinning = false;
        if (vig) vig.style.opacity = '0';

        let finalPrice = wonSlot.price;
        let timeOffTriggered = false;

        if (finalPrice < cfg.cost && Math.random() < 0.04) {
            timeOffTriggered = true;
            finalPrice = Math.round(finalPrice * 1.5);
        }

        const giftObj = GIFTS.find(g => g.id === wonSlot.id);
        if (giftObj && !giftObj.isMoney && !timeOffTriggered) {
            inventory.push(giftObj);
            pushLive('Ты', giftObj);
        } else {
            const net = (typeof applyCollectorTax === 'function' && typeof getTotalDebt === 'function' && getTotalDebt() > 0)
                ? applyCollectorTax(finalPrice)
                : finalPrice;
            balance += net;
        }

        saveStats();
        addTurnover(cfg.cost, finalPrice >= cfg.cost);

        if (window.Telegram && Telegram.WebApp && Telegram.WebApp.HapticFeedback) {
            Telegram.WebApp.HapticFeedback.notificationOccurred(finalPrice >= cfg.cost ? 'success' : 'warning');
        }

        document.getElementById('clock-status').innerText = timeOffTriggered
            ? '⏱ TIME OFF! Время замерло — приз ×1.5: +' + finalPrice + ' Д.!'
            : '🎯 Стрелка замерла: ' + wonSlot.icon + ' ' + wonSlot.name + ' (' + finalPrice + ' Д.)';
    }, cfg.dur + 80);
}

// =========================================================================
// ⏱⏱⏱ КОНЕЦ КИРПИЧИКА 13: ИГРА «ЦИФЕРБЛАТ» ⏱⏱⏱
// =========================================================================
// ==========================================
// КИРПИЧИК 13.1: ПРИВЯЗКА ПЛИТКИ «ЦИФЕРБЛАТ» РЯДОМ С ИГРАМИ
// ==========================================
(function attachClockTileSmart() {
    if (document.getElementById('tile-clock')) return;
    const anyTile = document.querySelector('[onclick*="openGame"]');
    if (anyTile && anyTile.parentElement) {
        const tile = document.createElement('div');
        tile.id = 'tile-clock';
        tile.className = anyTile.className;
        tile.style.background = 'linear-gradient(145deg, rgba(251,191,36,0.22), rgba(15,23,42,0.85))';
        tile.style.border = '1px solid rgba(251,191,36,0.45)';
        tile.onclick = function() { openGame('clock'); };
        tile.innerHTML =
            '<div class="online-pill"><span class="dot" style="background:#fbbf24;"></span> NEW</div>' +
            '<div class="tile-emoji">⏱</div>' +
            '<div class="tile-name">Циферблат</div>';
        anyTile.parentElement.insertBefore(tile, anyTile);
    }
})();



