// 景品を追加するときは、この配列へ同じ形式のオブジェクトを足してください。
// image に画像パスを入れると、標準アイコンの代わりにその画像が表示されます。
const prizes = [
  { name: "MILKエナジードリンク", description: "今日は一歩踏み出そう！", category: "飲み物系", icon: "drink", color: "#f6a6b8", image: "assets/prizes/milk-energy-drink.png" },
  { name: "MILKいちごミルク", description: "自分を甘やかしてもいい日。", category: "飲み物系", icon: "strawberry", color: "#ffb7c9", image: "assets/prizes/milk-strawberry-milk.png" },
  { name: "MILKホットココア", description: "あたたかい休息をどうぞ。", category: "飲み物系", icon: "cocoa", color: "#a87558", image: "assets/prizes/milk-hot-cocoa.png" },
  { name: "MILKバナナシェイク", description: "元気チャージ完了！", category: "飲み物系", icon: "banana", color: "#ffe082", image: "assets/prizes/milk-banana-shake.png" },
  { name: "MILKバタートースト", description: "まずは朝ごはん♪", category: "食べ物系", icon: "toast", color: "#e6ad5b", image: "assets/prizes/milk-butter-toast.png" },
  { name: "MILKクッキー", description: "小さなご褒美をどうぞ。", category: "食べ物系", icon: "cookie", color: "#d8a365", image: "assets/prizes/milk-cookie.png" },
  { name: "MILKキャラメル", description: "急がなくても大丈夫。", category: "食べ物系", icon: "caramel", color: "#c78445", image: "assets/prizes/milk-caramel.png" },
  { name: "MILKどら焼き", description: "ひと息つこう。", category: "食べ物系", icon: "dorayaki", color: "#b56c38", image: "assets/prizes/milk-dorayaki.png" },
  { name: "金色のMILKコイン", description: "今日はラッキー！", category: "食べ物系", icon: "coin", color: "#ffd66b", image: "assets/prizes/golden-milk-coin.png" },
  { name: "伝説のMILKプリン", description: "超レア景品！", category: "食べ物系", icon: "pudding", color: "#ffcf69", rare: true, image: "assets/prizes/legendary-milk-pudding.png" },
  { name: "MILK味プロテイン", description: "成長中！", category: "元気アイテム系", icon: "protein", color: "#b9e8cf", image: "assets/prizes/milk-protein.png" },
  { name: "MILKの幸運コイン", description: "運気アップ♪", category: "元気アイテム系", icon: "luckyCoin", color: "#ffe082", image: "assets/prizes/milk-lucky-coin.png" },
  { name: "MILKのお守り", description: "大丈夫。ちゃんと進んでる。", category: "元気アイテム系", icon: "charm", color: "#f6a6b8", image: "assets/prizes/milk-charm.png" },
  { name: "MILK研究員バッジ", description: "今日から研究員認定！", category: "元気アイテム系", icon: "badge", color: "#65b793", image: "assets/prizes/milk-researcher-badge.png" },
  { name: "MILKのお告げカード", description: "わくわくする方へ進もう。", category: "メッセージ系", icon: "card", color: "#fff2a8", image: "assets/prizes/milk-oracle-card.png" },
  { name: "JINのしおり", description: "今日は本を1ページ読んでみよう。", category: "メッセージ系", icon: "bookmark", color: "#a8d8ff", image: "assets/prizes/jin-bookmark.png" },
  { name: "YUTAKAのらくがき", description: "今日はたくさん遊ぼう！", category: "メッセージ系", icon: "drawing", color: "#ffc9a8", image: "assets/prizes/yutaka-drawing.png" },
  { name: "MILK商店街 年間パスポート", description: "今日は自分に100点をあげよう。", category: "特賞", icon: "passport", color: "#ffd66b", rare: true, special: true, image: "assets/prizes/milk-annual-passport.png" }
];

const drawButton = document.querySelector("#draw-button");
const againButton = document.querySelector("#again-button");
const statusText = document.querySelector("#status-text");
const machinePanel = document.querySelector(".machine-panel");
const resultCard = document.querySelector("#result-card");
const rareRibbon = document.querySelector("#rare-ribbon");
const prizeImage = document.querySelector("#prize-image");
const prizeCategory = document.querySelector("#prize-category");
const prizeName = document.querySelector("#prize-name");
const prizeDescription = document.querySelector("#prize-description");

let isDrawing = false;
let lastPrizeIndex = -1;

drawButton.addEventListener("click", drawLottery);
againButton.addEventListener("click", drawLottery);

function drawLottery() {
  if (isDrawing) return;

  isDrawing = true;
  drawButton.disabled = true;
  resultCard.hidden = true;
  resultCard.classList.remove("show", "special", "celebrate");
  machinePanel.classList.add("is-spinning");
  statusText.textContent = "くるくるくる... 景品を選んでいます。";
  playSpinSound();

  window.setTimeout(() => {
    const prize = pickPrize();
    showPrize(prize);
    machinePanel.classList.remove("is-spinning");
    drawButton.disabled = false;
    statusText.textContent = prize.special ? "特賞です！おめでとうございます♪" : "元気アイテムが出ました♪";
    isDrawing = false;
  }, 1500);
}

function pickPrize() {
  // 連続で同じ景品が出にくいよう、前回と違う番号を選びます。
  let nextIndex = Math.floor(Math.random() * prizes.length);
  if (prizes.length > 1) {
    while (nextIndex === lastPrizeIndex) {
      nextIndex = Math.floor(Math.random() * prizes.length);
    }
  }
  lastPrizeIndex = nextIndex;
  return prizes[nextIndex];
}

function showPrize(prize) {
  prizeImage.classList.toggle("with-card", Boolean(prize.image));
  prizeImage.innerHTML = prize.image
    ? `<img src="${prize.image}" alt="${prize.name}の景品画像">`
    : createPrizeIcon(prize.icon, prize.color);

  prizeCategory.textContent = prize.category;
  prizeName.textContent = prize.name;
  prizeDescription.textContent = prize.description;
  rareRibbon.hidden = !prize.rare;
  resultCard.hidden = false;
  resultCard.classList.toggle("special", Boolean(prize.special));
  resultCard.classList.add("show", "celebrate");
  playResultSound(Boolean(prize.special));

  window.setTimeout(() => resultCard.classList.remove("celebrate"), 950);
}

function playSpinSound() {
  const audio = createAudioContext();
  if (!audio) return;
  const now = audio.currentTime;
  [0, 0.12, 0.24, 0.36, 0.48].forEach((offset, index) => {
    playTone(audio, 360 + index * 35, now + offset, 0.07, "triangle", 0.035);
  });
}

function playResultSound(isSpecial) {
  const audio = createAudioContext();
  if (!audio) return;
  const now = audio.currentTime;
  const notes = isSpecial ? [523, 659, 784, 1046] : [523, 659, 784];
  notes.forEach((note, index) => {
    playTone(audio, note, now + index * 0.11, 0.12, "sine", isSpecial ? 0.07 : 0.05);
  });
}

function createAudioContext() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  return AudioContext ? new AudioContext() : null;
}

function playTone(audio, frequency, start, duration, type, volume) {
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

function createPrizeIcon(type, color) {
  const safeColor = color || "#b9e8cf";
  const iconMap = {
    drink: bottleIcon(safeColor, "ENERGY"),
    strawberry: bottleIcon(safeColor, "いちご"),
    cocoa: mugIcon(safeColor),
    banana: shakeIcon(safeColor),
    toast: toastIcon(safeColor),
    cookie: cookieIcon(safeColor),
    caramel: candyIcon(safeColor),
    dorayaki: dorayakiIcon(safeColor),
    coin: coinIcon(safeColor, "M"),
    pudding: puddingIcon(safeColor),
    protein: bottleIcon(safeColor, "POWER"),
    luckyCoin: coinIcon(safeColor, "LUCK"),
    charm: charmIcon(safeColor),
    badge: badgeIcon(safeColor),
    card: cardIcon(safeColor),
    bookmark: bookmarkIcon(safeColor),
    drawing: drawingIcon(safeColor),
    passport: passportIcon(safeColor)
  };
  return iconMap[type] || cardIcon(safeColor);
}

function svg(content) {
  return `<svg viewBox="0 0 120 120" role="img" focusable="false" aria-hidden="true">${content}</svg>`;
}

function bottleIcon(color, label) {
  return svg(`
    <rect x="45" y="12" width="30" height="20" rx="5" fill="#fff8df" stroke="#574735" stroke-width="3"/>
    <rect x="36" y="28" width="48" height="72" rx="16" fill="${color}" stroke="#574735" stroke-width="4"/>
    <rect x="43" y="50" width="34" height="26" rx="8" fill="#fffdf3"/>
    <text x="60" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#574735">${label}</text>
  `);
}

function mugIcon(color) {
  return svg(`
    <path d="M32 42h52v34c0 14-10 24-24 24h-4c-14 0-24-10-24-24z" fill="${color}" stroke="#574735" stroke-width="4"/>
    <path d="M84 52h8c10 0 10 22 0 22h-8" fill="none" stroke="#574735" stroke-width="5"/>
    <path d="M44 30c-5-7 8-10 3-17M62 30c-5-7 8-10 3-17" fill="none" stroke="#fff8df" stroke-width="4" stroke-linecap="round"/>
  `);
}

function shakeIcon(color) {
  return svg(`
    <path d="M40 30h40l-6 72H46z" fill="${color}" stroke="#574735" stroke-width="4"/>
    <path d="M37 30h46" stroke="#574735" stroke-width="5" stroke-linecap="round"/>
    <path d="M67 28l18-18" stroke="#574735" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="64" r="14" fill="#fffdf3"/>
  `);
}

function toastIcon(color) {
  return svg(`
    <path d="M28 52c0-25 18-36 32-20 14-16 32-5 32 20v42H28z" fill="${color}" stroke="#574735" stroke-width="4"/>
    <rect x="42" y="58" width="36" height="24" rx="8" fill="#fff09a"/>
  `);
}

function cookieIcon(color) {
  return svg(`
    <circle cx="60" cy="60" r="38" fill="${color}" stroke="#574735" stroke-width="4"/>
    <circle cx="45" cy="48" r="5" fill="#8c6049"/><circle cx="68" cy="42" r="4" fill="#8c6049"/>
    <circle cx="76" cy="68" r="5" fill="#8c6049"/><circle cx="52" cy="76" r="4" fill="#8c6049"/>
  `);
}

function candyIcon(color) {
  return svg(`
    <path d="M18 46l22 10v8L18 74zM102 46L80 56v8l22 10z" fill="#fff8df" stroke="#574735" stroke-width="4"/>
    <rect x="38" y="38" width="44" height="44" rx="10" fill="${color}" stroke="#574735" stroke-width="4"/>
    <path d="M50 42l28 34" stroke="#fff8df" stroke-width="5" stroke-linecap="round"/>
  `);
}

function dorayakiIcon(color) {
  return svg(`
    <ellipse cx="60" cy="62" rx="42" ry="28" fill="${color}" stroke="#574735" stroke-width="4"/>
    <path d="M24 62c10 10 62 10 72 0" fill="none" stroke="#fff2a8" stroke-width="5" stroke-linecap="round"/>
  `);
}

function coinIcon(color, label) {
  return svg(`
    <circle cx="60" cy="60" r="40" fill="${color}" stroke="#8a5721" stroke-width="5"/>
    <circle cx="60" cy="60" r="28" fill="none" stroke="#fff8c8" stroke-width="4"/>
    <text x="60" y="68" text-anchor="middle" font-size="20" font-weight="700" fill="#8a5721">${label}</text>
  `);
}

function puddingIcon(color) {
  return svg(`
    <path d="M35 42h50l-6 48c-1 9-8 14-19 14s-18-5-19-14z" fill="${color}" stroke="#574735" stroke-width="4"/>
    <path d="M38 42c4-18 40-18 44 0z" fill="#8c6049" stroke="#574735" stroke-width="4"/>
    <circle cx="78" cy="24" r="8" fill="#f06f86" stroke="#574735" stroke-width="3"/>
  `);
}

function charmIcon(color) {
  return svg(`
    <path d="M42 28h36l12 18-8 54H38l-8-54z" fill="${color}" stroke="#574735" stroke-width="4"/>
    <path d="M46 22c8-10 20-10 28 0" fill="none" stroke="#574735" stroke-width="4" stroke-linecap="round"/>
    <text x="60" y="72" text-anchor="middle" font-size="22" font-weight="700" fill="#fffdf3">守</text>
  `);
}

function badgeIcon(color) {
  return svg(`
    <circle cx="60" cy="50" r="32" fill="${color}" stroke="#574735" stroke-width="4"/>
    <path d="M42 76l-8 24 20-10 6 18 6-18 20 10-8-24" fill="#fff8df" stroke="#574735" stroke-width="4"/>
    <text x="60" y="59" text-anchor="middle" font-size="24" font-weight="700" fill="#fff">M</text>
  `);
}

function cardIcon(color) {
  return svg(`
    <rect x="32" y="24" width="56" height="76" rx="8" fill="${color}" stroke="#574735" stroke-width="4"/>
    <path d="M45 48h30M45 64h30M45 80h20" stroke="#574735" stroke-width="4" stroke-linecap="round"/>
  `);
}

function bookmarkIcon(color) {
  return svg(`
    <path d="M40 18h40v84L60 88l-20 14z" fill="${color}" stroke="#574735" stroke-width="4"/>
    <text x="60" y="58" text-anchor="middle" font-size="18" font-weight="700" fill="#574735">JIN</text>
  `);
}

function drawingIcon(color) {
  return svg(`
    <rect x="28" y="28" width="64" height="64" rx="8" fill="#fffdf3" stroke="#574735" stroke-width="4"/>
    <path d="M42 70c10-26 24 18 38-12" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="46" cy="48" r="5" fill="#574735"/><circle cx="74" cy="48" r="5" fill="#574735"/>
  `);
}

function passportIcon(color) {
  return svg(`
    <rect x="30" y="18" width="60" height="84" rx="8" fill="${color}" stroke="#8a5721" stroke-width="5"/>
    <path d="M42 38h36M42 82h36" stroke="#8a5721" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="60" r="14" fill="#fff8df" stroke="#8a5721" stroke-width="4"/>
    <text x="60" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#8a5721">MILK</text>
  `);
}
