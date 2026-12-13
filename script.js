/* =========================================================
   From Our Oven: home baking for friends & family
   Edit the data below to change breads, costs and options.
   ========================================================= */

// Currency used for the "ingredients usually cost" hints.
const CURRENCY = { symbol: "Kč", before: false };

const fmt = (n) => {
  const v = Math.round(n / 10) * 10;
  const s = v.toLocaleString("en-US").replace(/,/g, " ");
  return CURRENCY.before ? `${CURRENCY.symbol}${s}` : `${s} ${CURRENCY.symbol}`;
};

/* ---------- breads & pastries ----------
   cost  = what the ingredients for one batch usually cost
   batch = what one batch makes                                  */
const PASTRIES = [
  { name: "Pandesal", desc: "Soft, slightly sweet breakfast rolls rolled in breadcrumbs. Best warm with butter or cheese.",
    batch: "about 20 rolls", cost: 90, art: { type: "bun", color: "#e2a85f", top: "crumbs", count: 3, size: 0.7 }, bg: "#fff1dc" },
  { name: "Spanish Rolls", desc: "Buttery rolls with a sweet brown-sugar and butter filling, coated in breadcrumbs.",
    batch: "about 16 rolls", cost: 130, art: { type: "roll", color: "#dca061" }, bg: "#fdebd7" },
  { name: "Coconut Buns", desc: "Fluffy buns filled with sweet grated coconut cooked in brown sugar.",
    batch: "about 12 buns", cost: 140, art: { type: "bun", color: "#e6b273", top: "coconut" }, bg: "#f3f8ec" },
  { name: "Ensaymada", desc: "Rich, brioche-like spirals topped with buttercream, sugar and lots of grated cheese.",
    batch: "about 12 pieces", cost: 190, art: { type: "swirl", color: "#f0c26e" }, bg: "#fff6d6" },
  { name: "Pandeciosa", desc: "Soft bread pockets with a creamy coconut and cheese filling, a sweet surprise inside.",
    batch: "about 12 pieces", cost: 150, art: { type: "bun", color: "#e9b06b", top: "peek" }, bg: "#fdf0e6" },
  { name: "Roti Bun", desc: "Buns with a crisp coffee-cookie crust on top and a soft buttery middle. The smell alone!",
    batch: "about 10 buns", cost: 140, art: { type: "bun", color: "#b9773d", top: "coffee" }, bg: "#f6ece3" },
  { name: "Monay", desc: "Dense, slightly sweet classic bread with its signature split on top. Perfect with coffee.",
    batch: "about 12 pieces", cost: 90, art: { type: "bun", color: "#d99a52", top: "split" }, bg: "#fff3e3" },
  { name: "Sans Rival", desc: "Layers of crunchy cashew meringue and silky French buttercream, finished with toasted cashews.",
    batch: "one cake, about 12 slices", cost: 380, art: { type: "layer" }, bg: "#fbefe6" },
  { name: "Siopao", desc: "Steamed buns filled with savory-sweet asado pork (or bola-bola on request).",
    batch: "about 10 buns", cost: 210, art: { type: "bun", color: "#fbf7f0", top: "pleat" }, bg: "#eef3f7" },
];

/* ---------- cake builder options ---------- */
const OPTIONS = {
  shape: [
    { id: "round", label: "Round" },
    { id: "square", label: "Square" },
  ],
  size: [
    { id: "small", label: "Small · 15 cm (6–8 people)", w: 0.82, base: 260 },
    { id: "medium", label: "Medium · 20 cm (10–14 people)", w: 0.92, base: 400 },
    { id: "large", label: "Large · 25 cm (16–22 people)", w: 1.0, base: 580 },
  ],
  sponge: [
    { id: "vanilla", label: "Vanilla (light)", color: "#f4d58d", extra: 0 },
    { id: "chocolate", label: "Chocolate (dark)", color: "#5c3420", extra: 40 },
    { id: "ube", label: "Ube", color: "#8a59b3", extra: 60 },
    { id: "pandan", label: "Pandan", color: "#a6cf6e", extra: 30 },
    { id: "mocha", label: "Mocha", color: "#a8724a", extra: 30 },
    { id: "redvelvet", label: "Red velvet", color: "#b23040", extra: 40 },
  ],
  filling: [
    { id: "custard", label: "Custard", color: "#f6cd52", extra: 40 },
    { id: "strawberry", label: "Strawberry jam", color: "#d8445a", extra: 50 },
    { id: "mango", label: "Mango", color: "#f8a531", extra: 80 },
    { id: "macapuno", label: "Macapuno (coconut)", color: "#f3eee0", extra: 70 },
    { id: "ganache", label: "Chocolate ganache", color: "#3f2216", extra: 60 },
    { id: "caramel", label: "Dulce de leche", color: "#c4843a", extra: 50 },
    { id: "cookies", label: "Cookies & cream", color: "#6b6b6b", extra: 50 },
    { id: "berries", label: "Fresh berries", color: "#9c2b55", extra: 100 },
  ],
  cream: [
    { id: "whipped", label: "Whipped cream", color: "#fffaf3", shade: "#efe4d5", extra: 0 },
    { id: "buttercream", label: "Vanilla buttercream", color: "#fff1cf", shade: "#ecd8a8", extra: 40 },
    { id: "creamcheese", label: "Cream cheese", color: "#fbf6ea", shade: "#e8dcc4", extra: 70 },
    { id: "chocolate", label: "Chocolate ganache", color: "#5a321f", shade: "#3e2215", extra: 80, drip: true },
    { id: "ube", label: "Ube buttercream", color: "#c6a3e3", shade: "#a27fc4", extra: 60 },
    { id: "strawberry", label: "Strawberry cream", color: "#ffc9d3", shade: "#f2a2b2", extra: 50 },
    { id: "mocha", label: "Mocha buttercream", color: "#d6ad85", shade: "#b88d63", extra: 40 },
    { id: "pandan", label: "Pandan cream", color: "#cfe8b0", shade: "#a9cd84", extra: 40 },
  ],
  hobby: [
    { id: "football", label: "Football", icon: "⚽", color: "#3fa34d" },
    { id: "basketball", label: "Basketball", icon: "🏀", color: "#f08a24" },
    { id: "gaming", label: "Video games", icon: "🎮", color: "#5b5fd6" },
    { id: "dinosaurs", label: "Dinosaurs", icon: "🦖", color: "#5aa14a" },
    { id: "unicorns", label: "Unicorns", icon: "🦄", color: "#e58bd0" },
    { id: "princess", label: "Princesses", icon: "👑", color: "#f2c037" },
    { id: "cars", label: "Cars", icon: "🏎️", color: "#e23b3b" },
    { id: "space", label: "Space", icon: "🚀", color: "#3756a8" },
    { id: "music", label: "Music", icon: "🎵", color: "#8e44ad" },
    { id: "books", label: "Reading", icon: "📚", color: "#2f8f9d" },
    { id: "art", label: "Drawing & art", icon: "🎨", color: "#f06292" },
    { id: "ballet", label: "Ballet & dance", icon: "🩰", color: "#f4a6c1" },
    { id: "animals", label: "Dogs", icon: "🐶", color: "#b07a4f" },
    { id: "cats", label: "Cats", icon: "🐱", color: "#f0a050" },
    { id: "mermaids", label: "Mermaids", icon: "🧜‍♀️", color: "#2ab3b1" },
    { id: "superheroes", label: "Superheroes", icon: "🦸", color: "#d32f2f" },
    { id: "flowers", label: "Flowers", icon: "🌸", color: "#f48fb1" },
    { id: "travel", label: "Travel", icon: "✈️", color: "#4a90d9" },
  ],
};

// Words people might type -> an icon for the cake picture.
const HOBBY_KEYWORDS = [
  [["horse", "pony", "riding"], "🐴", "#a0522d"], [["guitar"], "🎸", "#c0392b"],
  [["piano", "keyboard"], "🎹", "#333333"], [["drum"], "🥁", "#c0392b"],
  [["minecraft", "lego", "block", "build"], "🧱", "#d35400"], [["swim", "pool"], "🏊", "#2e86c1"],
  [["fish"], "🎣", "#2471a3"], [["cook", "bak", "chef"], "🧁", "#e07a8a"],
  [["tennis"], "🎾", "#b5c934"], [["volley"], "🏐", "#f1c40f"], [["baseball"], "⚾", "#c0392b"],
  [["golf"], "⛳", "#27ae60"], [["bike", "cycl", "bicycle"], "🚲", "#16a085"],
  [["ski", "snow"], "⛷️", "#5dade2"], [["camp", "hik", "mountain", "outdoor"], "🏕️", "#6b8e23"],
  [["beach", "surf", "ocean", "sea"], "🏖️", "#48c9b0"], [["photo", "camera"], "📷", "#555555"],
  [["movie", "film", "cinema"], "🎬", "#2c3e50"], [["sing", "karaoke"], "🎤", "#8e44ad"],
  [["garden", "plant"], "🌱", "#58a55c"], [["butterfl"], "🦋", "#5dade2"], [["bunny", "rabbit"], "🐰", "#f5b7b1"],
  [["bear", "teddy"], "🧸", "#b9770e"], [["panda"], "🐼", "#333333"], [["frog"], "🐸", "#58d68d"],
  [["train"], "🚂", "#922b21"], [["truck", "tractor", "farm"], "🚜", "#27ae60"], [["plane", "pilot", "fly"], "✈️", "#4a90d9"],
  [["boat", "sail"], "⛵", "#2e86c1"], [["robot", "tech", "coding", "computer"], "🤖", "#7f8c8d"],
  [["science", "chemi", "lab"], "🧪", "#16a085"], [["math"], "➗", "#2c3e50"], [["chess"], "♟️", "#333333"],
  [["star", "astro"], "⭐", "#f4d03f"], [["rainbow"], "🌈", "#e74c3c"], [["heart", "love"], "❤️", "#e74c3c"],
  [["coffee"], "☕", "#6f4e37"], [["wine"], "🍷", "#7b241c"], [["beer"], "🍺", "#d4ac0d"],
  [["pizza"], "🍕", "#e67e22"], [["ice cream"], "🍦", "#f5b7b1"], [["fairy", "magic", "wizard"], "🪄", "#8e44ad"],
  [["pirate"], "🏴‍☠️", "#333333"], [["knight", "castle"], "🏰", "#95a5a6"], [["shark"], "🦈", "#5d6d7e"],
  [["dolphin"], "🐬", "#5dade2"], [["turtle"], "🐢", "#28b463"], [["bird"], "🐦", "#3498db"],
  [["hockey"], "🏒", "#34495e"], [["box", "martial", "karate", "judo"], "🥋", "#c0392b"], [["run", "marathon"], "🏃", "#e67e22"],
  [["gym", "fitness", "weight"], "🏋️", "#555555"], [["yoga"], "🧘", "#9b59b6"], [["read", "book"], "📚", "#2f8f9d"],
  [["dog", "puppy"], "🐶", "#b07a4f"], [["cat", "kitten"], "🐱", "#f0a050"], [["game"], "🎮", "#5b5fd6"],
  [["soccer", "football"], "⚽", "#3fa34d"], [["music"], "🎵", "#8e44ad"], [["paint", "draw", "art"], "🎨", "#f06292"],
];

/* ---------- state ---------- */
const state = {
  shape: ["round"], size: ["medium"], sponge: ["vanilla"],
  filling: ["custard"], cream: ["whipped"], hobby: [],
  name: "", age: "",
};

const byId = (group, id) => OPTIONS[group].find((o) => o.id === id);
const pick = (group) => byId(group, state[group][0]);

/* =========================================================
   Pastry cards
   ========================================================= */
function pastrySVG(a) {
  const shadow = `<ellipse cx="75" cy="104" rx="56" ry="8" fill="rgba(80,50,30,.12)"/>`;
  const dots = (n, color, x0, y0, rx, ry, r = 1.6, seed = 1) => {
    let s = "", k = seed;
    for (let i = 0; i < n; i++) {
      k = (k * 9301 + 49297) % 233280;
      const t = (k / 233280) * Math.PI * 2;
      k = (k * 9301 + 49297) % 233280;
      const d = Math.sqrt(k / 233280);
      s += `<circle cx="${(x0 + Math.cos(t) * rx * d).toFixed(1)}" cy="${(y0 + Math.sin(t) * ry * d).toFixed(1)}" r="${r}" fill="${color}"/>`;
    }
    return s;
  };

  if (a.type === "layer") {
    const layers = ["#f4e3c3", "#e9c99a", "#f4e3c3", "#e9c99a", "#f4e3c3"];
    let s = shadow + `<path d="M28 44 L98 30 L126 44 L56 58 Z" fill="#f7ead2"/>`;
    layers.forEach((c, i) => {
      const y = 58 + i * 8;
      s += `<path d="M28 ${y - 14} L56 ${y} L56 ${y + 8} L28 ${y - 6} Z" fill="${c}" opacity=".85"/>`;
      s += `<rect x="56" y="${y}" width="70" height="8" fill="${c}"/>`;
    });
    s += `<path d="M56 58 L126 44 L126 98 L56 98 Z" fill="none"/>`;
    s += `<polygon points="56,58 126,44 126,84 56,98" fill="none"/>`;
    s += dots(40, "#c58a4a", 77, 44, 40, 9, 2.2, 7);
    return s;
  }

  if (a.type === "roll") {
    let s = shadow;
    [[50, 70, -14], [92, 68, -14]].forEach(([x, y, rot], i) => {
      s += `<g transform="rotate(${rot} ${x} ${y})">
        <rect x="${x - 34}" y="${y - 17}" width="68" height="34" rx="17" fill="${a.color}"/>
        <rect x="${x - 30}" y="${y - 15}" width="60" height="10" rx="5" fill="#fff" opacity=".18"/>
        ${dots(30, "#b9773d", x, y, 30, 14, 1.4, 3 + i)}
        ${dots(18, "#f4dcb0", x, y, 30, 14, 1.2, 11 + i)}
      </g>`;
    });
    return s;
  }

  if (a.type === "swirl") {
    return shadow + `
      <ellipse cx="75" cy="70" rx="54" ry="32" fill="${a.color}"/>
      <ellipse cx="75" cy="64" rx="50" ry="24" fill="#f7d58e"/>
      <path d="M75 64 m-4 0 a4 3 0 1 1 8 0 a10 7 0 1 1 -18 0 a16 11 0 1 1 30 0 a22 15 0 1 1 -42 0 a28 19 0 1 1 52 0"
        fill="none" stroke="#d99b46" stroke-width="3" stroke-linecap="round"/>
      ${dots(40, "#ffe066", 75, 62, 42, 18, 1.8, 5)}
      ${dots(25, "#fff", 75, 62, 42, 18, 1.1, 9)}`;
  }

  // bun family
  const n = a.count || 1, sz = a.size || 1;
  const positions = n === 3 ? [[48, 76], [102, 76], [75, 60]] : [[75, 68]];
  let s = shadow;
  positions.forEach(([x, y], i) => {
    const rx = 48 * sz, ry = 34 * sz;
    s += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${a.color}"/>`;
    s += `<ellipse cx="${x - rx * 0.25}" cy="${y - ry * 0.45}" rx="${rx * 0.45}" ry="${ry * 0.25}" fill="#fff" opacity=".22"/>`;
    if (a.top === "crumbs") s += dots(40, "#f3d29a", x, y, rx * 0.95, ry * 0.95, 1.5, 2 + i) + dots(25, "#b9773d", x, y, rx * .9, ry * .9, 1.2, 8 + i);
    if (a.top === "coconut") s += dots(30, "#fffaf0", x, y - 4, rx * 0.7, ry * 0.6, 1.8, 4);
    if (a.top === "split") s += `<path d="M${x - rx * .55} ${y - 4} Q${x} ${y - 14} ${x + rx * .55} ${y - 4}" stroke="#f7dcae" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (a.top === "peek") s += `<path d="M${x - 18} ${y - 6} Q${x} ${y + 6} ${x + 18} ${y - 6}" stroke="#fff6dd" stroke-width="7" fill="none" stroke-linecap="round"/>${dots(10, "#ffe9a8", x, y - 2, 14, 4, 1.4, 6)}`;
    if (a.top === "coffee") s += `<path d="M${x - rx} ${y + 2} Q${x - rx * .7} ${y + 14} ${x - rx * .5} ${y + 6} Q${x - rx * .25} ${y + 16} ${x} ${y + 8} Q${x + rx * .3} ${y + 18} ${x + rx * .5} ${y + 6} Q${x + rx * .75} ${y + 14} ${x + rx} ${y + 2} A${rx} ${ry} 0 0 0 ${x - rx} ${y + 2} Z" fill="#7d4a22" opacity=".85"/>`;
    if (a.top === "pleat") {
      for (let k = -3; k <= 3; k++) s += `<path d="M${x} ${y - 26} Q${x + k * 9} ${y - 20} ${x + k * 13} ${y - 8}" stroke="#e5dccd" stroke-width="2" fill="none"/>`;
      s += `<circle cx="${x}" cy="${y - 26}" r="4" fill="#d9413d"/>`;
    }
  });
  return s;
}

function renderPastries() {
  const grid = document.getElementById("pastry-grid");
  grid.innerHTML = PASTRIES.map((p) => `
    <article class="card">
      <div class="card-art" style="background:${p.bg}">
        <svg viewBox="0 0 150 120" aria-hidden="true">${pastrySVG(p.art)}</svg>
      </div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="cost"><span>Ingredients usually cost<br><small>${p.batch}</small></span><strong>~${fmt(p.cost)}</strong></div>
      </div>
    </article>`).join("");
}

/* =========================================================
   Builder controls
   ========================================================= */
function renderChips() {
  document.querySelectorAll(".chips[data-group]").forEach((box) => {
    const group = box.dataset.group;
    box.innerHTML = OPTIONS[group].map((o) => {
      const on = state[group].includes(o.id);
      const sw = o.icon ? `<span aria-hidden="true">${o.icon}</span>`
        : o.color ? `<span class="swatch" style="background:${o.color}"></span>` : "";
      const rm = o.custom ? `<span class="remove" data-remove="${o.id}" title="Remove">×</span>` : "";
      return `<button type="button" class="chip" data-id="${o.id}" aria-pressed="${on}">${sw}${o.label}${rm}</button>`;
    }).join("");
  });
}

function onChipClick(e) {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const box = chip.closest(".chips");
  const group = box.dataset.group;
  const id = chip.dataset.id;

  if (e.target.dataset.remove) {
    OPTIONS.hobby = OPTIONS.hobby.filter((o) => o.id !== id);
    state.hobby = state.hobby.filter((h) => h !== id);
    update();
    return;
  }

  const max = Number(box.dataset.multi || 1);
  let sel = state[group];
  if (max === 1) sel = [id];
  else if (sel.includes(id)) sel = sel.filter((x) => x !== id);
  else { sel = [...sel, id]; if (sel.length > max) sel.shift(); }
  if (sel.length === 0 && group === "filling") sel = [id]; // keep at least one filling
  state[group] = sel;
  update();
}

function addCustomHobby() {
  const input = document.getElementById("hobby-input");
  const text = input.value.trim();
  if (!text) return;
  const lower = text.toLowerCase();
  const match = HOBBY_KEYWORDS.find(([words]) => words.some((w) => lower.includes(w)));
  const id = "custom-" + lower.replace(/[^a-z0-9]+/g, "-");
  if (!OPTIONS.hobby.some((o) => o.id === id)) {
    OPTIONS.hobby.push({
      id, label: text.charAt(0).toUpperCase() + text.slice(1),
      icon: match ? match[1] : "⭐", color: match ? match[2] : "#e8b04a", custom: true,
    });
  }
  if (!state.hobby.includes(id)) {
    state.hobby = [...state.hobby, id];
    if (state.hobby.length > 3) state.hobby.shift();
  }
  input.value = "";
  update();
}

/* =========================================================
   Cake picture (SVG, generated from the choices)
   ========================================================= */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function seededRandom(seed) {
  let k = seed;
  return () => { k = (k * 9301 + 49297) % 233280; return k / 233280; };
}

function isDark(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 < 140;
}

function cakeSVG() {
  const W = 400, H = 420;
  const shape = state.shape[0];
  const size = pick("size");
  const sponge = pick("sponge");
  const cream = pick("cream");
  const fillings = state.filling.map((f) => byId("filling", f));
  const hobbies = state.hobby.map((h) => byId("hobby", h)).filter(Boolean);
  const accent = hobbies[0]?.color || "#d9667a";
  const textColor = isDark(cream.color) ? "#fff4e0" : accent;

  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">`;
  s += `<defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdeef0"/><stop offset="1" stop-color="#fff6e8"/></linearGradient>
    <linearGradient id="side" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${cream.shade}"/><stop offset=".35" stop-color="${cream.color}"/>
      <stop offset=".7" stop-color="${cream.color}"/><stop offset="1" stop-color="${cream.shade}"/>
    </linearGradient>
  </defs>`;
  s += `<rect width="${W}" height="${H}" fill="url(#bg)"/>`;

  // confetti in the hobby colours
  const confettiColors = hobbies.length ? hobbies.map((h) => h.color) : ["#f4a6b4", "#f6d28b", "#bfe3d0"];
  const rnd = seededRandom(hobbies.length * 31 + 7);
  for (let i = 0; i < 34; i++) {
    const x = rnd() * W, y = rnd() * 190 + 10;
    if (x < 140 && y < 120) continue; // keep the "inside" box clear
    const c = confettiColors[i % confettiColors.length];
    s += i % 3 === 0
      ? `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="8" height="3" rx="1.5" fill="${c}" opacity=".55" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`
      : `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2 + rnd() * 3).toFixed(1)}" fill="${c}" opacity=".45"/>`;
  }

  // plate
  s += `<ellipse cx="200" cy="362" rx="178" ry="32" fill="#e9dccd"/>`;
  s += `<ellipse cx="200" cy="356" rx="178" ry="30" fill="#ffffff"/>`;
  s += `<ellipse cx="200" cy="356" rx="150" ry="22" fill="#f6f0e8"/>`;

  const cakeH = 118;
  const bottom = 350;
  const top = bottom - cakeH;
  let topCenter, topRx, topRy;

  const pipe = (x, y, r = 6) =>
    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${cream.color}" stroke="${cream.shade}" stroke-width="1.2"/>`;

  if (shape === "round") {
    const rx = 140 * size.w, ry = rx * 0.26, cx = 200;
    const x0 = cx - rx, x1 = cx + rx;
    s += `<path d="M${x0} ${top} L${x0} ${bottom} A${rx} ${ry} 0 0 0 ${x1} ${bottom} L${x1} ${top} Z" fill="url(#side)"/>`;
    s += `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${cream.color}"/>`;
    s += `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="none" stroke="${cream.shade}" stroke-width="1.5" opacity=".6"/>`;
    if (cream.drip) s += dripPath(x0, x1, top, (x) => top + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2)), cream);
    // side ribbon in accent colour
    s += `<path d="M${x0} ${bottom - 18} A${rx} ${ry} 0 0 0 ${x1} ${bottom - 18} L${x1} ${bottom - 8} A${rx} ${ry} 0 0 1 ${x0} ${bottom - 8} Z" fill="${accent}" opacity=".85"/>`;
    for (let t = 0; t <= Math.PI + 0.001; t += Math.PI / 18) s += pipe(cx + rx * Math.cos(t), bottom + ry * Math.sin(t));
    for (let t = Math.PI; t <= 2 * Math.PI; t += Math.PI / 16) s += pipe(cx + rx * 0.97 * Math.cos(t), top + ry * 0.97 * Math.sin(t), 5);
    for (let t = 0; t <= Math.PI; t += Math.PI / 16) s += pipe(cx + rx * 0.97 * Math.cos(t), top + ry * 0.97 * Math.sin(t), 5.5);
    topCenter = [cx, top]; topRx = rx; topRy = ry;
  } else {
    const fw = 230 * size.w, dx = fw * 0.32, dy = fw * 0.2;
    const x0 = 200 - (fw + dx) / 2, x1 = x0 + fw;
    const b = bottom + 6, t = b - cakeH;
    // side face
    s += `<polygon points="${x1},${t} ${x1 + dx},${t - dy} ${x1 + dx},${b - dy} ${x1},${b}" fill="${cream.shade}"/>`;
    // front face
    s += `<rect x="${x0}" y="${t}" width="${fw}" height="${cakeH}" fill="url(#side)"/>`;
    // top face
    s += `<polygon points="${x0},${t} ${x1},${t} ${x1 + dx},${t - dy} ${x0 + dx},${t - dy}" fill="${cream.color}" stroke="${cream.shade}" stroke-width="1.2"/>`;
    if (cream.drip) s += dripPath(x0, x1, t, () => t, cream);
    s += `<rect x="${x0}" y="${b - 18}" width="${fw}" height="10" fill="${accent}" opacity=".85"/>`;
    s += `<polygon points="${x1},${b - 18} ${x1 + dx},${b - 18 - dy} ${x1 + dx},${b - 8 - dy} ${x1},${b - 8}" fill="${accent}" opacity=".6"/>`;
    for (let i = 0; i <= 14; i++) s += pipe(x0 + (fw * i) / 14, b);
    for (let i = 1; i <= 6; i++) s += pipe(x1 + (dx * i) / 6, b - (dy * i) / 6);
    for (let i = 0; i <= 6; i++) s += pipe(x0 + (dx * i) / 6, t - (dy * i) / 6, 5);
    for (let i = 0; i <= 14; i++) s += pipe(x0 + dx + (fw * i) / 14, t - dy, 5);
    for (let i = 0; i <= 6; i++) s += pipe(x1 + (dx * i) / 6, t - (dy * i) / 6, 5);
    for (let i = 0; i <= 14; i++) s += pipe(x0 + (fw * i) / 14, t, 5.5);
    topCenter = [x0 + dx / 2 + fw / 2, t - dy / 2]; topRx = fw / 2; topRy = dy / 2;
  }

  // name on the front
  const name = state.name.trim();
  if (name) {
    const frontX = shape === "round" ? 200 : 200 - (230 * size.w * 0.32) / 2;
    const fs = Math.max(22, Math.min(40, 300 / Math.max(name.length, 4)));
    s += `<text x="${frontX}" y="${bottom - 40}" text-anchor="middle" font-family="'Brush Script MT','Segoe Script','Comic Sans MS',cursive" font-size="${fs}" font-weight="700" fill="${textColor}" stroke="${isDark(cream.color) ? "none" : "#ffffff"}" stroke-width="4" paint-order="stroke">${esc(name)}</text>`;
  }

  // number candle(s) at the back
  const age = String(state.age || "").replace(/\D/g, "").slice(0, 3);
  const [tcx, tcy] = topCenter;
  if (age) {
    const fs = 62, by = tcy - topRy * 0.35;
    s += `<text x="${tcx}" y="${by}" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${fs}" fill="#ffd35c" stroke="#c98a14" stroke-width="2.5" paint-order="stroke">${age}</text>`;
    const charW = fs * 0.62, startX = tcx - (charW * (age.length - 1)) / 2;
    for (let i = 0; i < age.length; i++) {
      const fx = startX + charW * i, fy = by - fs * 0.8;
      s += `<line x1="${fx}" y1="${fy + 6}" x2="${fx}" y2="${fy - 2}" stroke="#333" stroke-width="1.5"/>`;
      s += `<path d="M${fx} ${fy - 18} Q${fx + 7} ${fy - 6} ${fx} ${fy - 1} Q${fx - 7} ${fy - 6} ${fx} ${fy - 18} Z" fill="#ff9b2f"/>`;
      s += `<path d="M${fx} ${fy - 11} Q${fx + 3} ${fy - 5} ${fx} ${fy - 2} Q${fx - 3} ${fy - 5} ${fx} ${fy - 11} Z" fill="#fff3a6"/>`;
    }
  }

  // hobby toppers in front
  const slots = (age
    ? { 1: [[0.45, 0.45]], 2: [[-0.5, 0.4], [0.5, 0.4]], 3: [[-0.6, 0.3], [0.6, 0.3], [0, 0.95]] }
    : { 1: [[0, 0.35]], 2: [[-0.42, 0.3], [0.42, 0.3]], 3: [[-0.55, 0.15], [0, 0.55], [0.55, 0.15]] })[hobbies.length] || [];
  hobbies.forEach((h, i) => {
    const [ox, oy] = slots[i];
    const x = tcx + ox * topRx, y = tcy + oy * topRy;
    s += `<ellipse cx="${x}" cy="${y + 2}" rx="20" ry="5" fill="rgba(0,0,0,.12)"/>`;
    s += `<text x="${x}" y="${y}" text-anchor="middle" font-size="${hobbies.length === 3 ? 48 : 56}">${h.icon}</text>`;
  });

  // "inside" cross-section
  s += insideBox(sponge, fillings, cream);
  s += `</svg>`;
  return s;
}

function dripPath(x0, x1, yTop, edgeY, cream) {
  let d = `M${x0} ${yTop} `;
  const steps = 14, rnd = seededRandom(3);
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    const base = edgeY(x);
    const len = 10 + rnd() * 22;
    d += `L${x.toFixed(1)} ${(base + (i % 2 ? len : 6)).toFixed(1)} `;
  }
  d += `L${x1} ${yTop} Z`;
  return `<path d="${d}" fill="${cream.color}" stroke-linejoin="round" stroke="${cream.color}" stroke-width="6"/>`;
}

function insideBox(sponge, fillings, cream) {
  const x = 16, y = 16, w = 118, h = 96;
  const f1 = fillings[0] || byId("filling", "custard");
  const f2 = fillings[1] || f1;
  const bands = [
    [cream.color, 10], [sponge.color, 20], [f1.color, 8], [sponge.color, 20], [f2.color, 8], [sponge.color, 20], [cream.color, 10],
  ];
  let s = `<g><rect x="${x}" y="${y}" width="${w}" height="${h + 22}" rx="12" fill="#fff" opacity=".92" stroke="#f0e2d4"/>`;
  s += `<text x="${x + 12}" y="${y + 17}" font-family="Nunito, Arial, sans-serif" font-size="12" font-weight="700" fill="#8a7266">INSIDE</text>`;
  let cy = y + 24;
  s += `<clipPath id="slice"><rect x="${x + 10}" y="${cy}" width="${w - 20}" height="${h - 8}" rx="6"/></clipPath><g clip-path="url(#slice)">`;
  bands.forEach(([c, bh]) => { s += `<rect x="${x + 10}" y="${cy}" width="${w - 20}" height="${bh}" fill="${c}"/>`; cy += bh; });
  s += `</g><rect x="${x + 10}" y="${y + 24}" width="${w - 20}" height="${h - 8}" rx="6" fill="none" stroke="rgba(0,0,0,.08)"/></g>`;
  return s;
}

/* =========================================================
   Summary, estimate, copy & download
   ========================================================= */
function estimate() {
  const size = pick("size");
  const scale = size.base / 400;
  let total = size.base + pick("sponge").extra * scale + pick("cream").extra * scale;
  state.filling.forEach((f) => (total += byId("filling", f).extra * scale));
  total += state.hobby.length * 40;
  return [total * 0.9, total * 1.15];
}

function labels(group) {
  return state[group].map((id) => byId(group, id)?.label).filter(Boolean).join(", ");
}

function requestText() {
  const [lo, hi] = estimate();
  const lines = [
    "Hi! Could you bake me this cake? 🎂",
    `Shape: ${labels("shape")}`,
    `Size: ${labels("size")}`,
    `Sponge: ${labels("sponge")}`,
    `Filling: ${labels("filling")}`,
    `Cream: ${labels("cream")}`,
  ];
  if (state.name.trim()) lines.push(`Name on cake: ${state.name.trim()}`);
  if (state.age) lines.push(`Age: ${state.age}`);
  if (state.hobby.length) lines.push(`Theme / loves: ${labels("hobby")}`);
  lines.push(`(Ingredients usually around ${fmt(lo)} – ${fmt(hi)})`);
  return lines.join("\n");
}

function renderSummary() {
  const [lo, hi] = estimate();
  const row = (k, v) => (v ? `<dt>${k}</dt><dd>${esc(v)}</dd>` : "");
  document.getElementById("summary").innerHTML = `
    <dl>
      ${row("Shape", labels("shape"))}${row("Size", labels("size"))}
      ${row("Sponge", labels("sponge"))}${row("Filling", labels("filling"))}
      ${row("Cream", labels("cream"))}${row("Name", state.name.trim())}
      ${row("Age", state.age)}${row("Loves", labels("hobby"))}
    </dl>
    <div class="estimate">Ingredients for a cake like this usually cost around <strong>${fmt(lo)} – ${fmt(hi)}</strong>.</div>`;
}

function update() {
  renderChips();
  document.getElementById("cake-art").innerHTML = cakeSVG();
  renderSummary();
}

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (t.textContent = ""), 2500);
}

async function copyRequest() {
  const text = requestText();
  try {
    await navigator.clipboard.writeText(text);
    toast("Copied! Paste it into a message to us.");
  } catch {
    window.prompt("Copy this and send it to us:", text);
  }
}

function downloadPicture() {
  const svg = cakeSVG();
  const img = new Image();
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 800; canvas.height = 840;
    canvas.getContext("2d").drawImage(img, 0, 0, 800, 840);
    URL.revokeObjectURL(url);
    const a = document.createElement("a");
    a.download = `cake-${(state.name.trim() || "design").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
    toast("Picture saved.");
  };
  img.src = url;
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderPastries();
  document.getElementById("cake-form").addEventListener("click", onChipClick);
  document.getElementById("cake-name").addEventListener("input", (e) => { state.name = e.target.value; update(); });
  document.getElementById("cake-age").addEventListener("input", (e) => { state.age = e.target.value; update(); });
  document.getElementById("hobby-add").addEventListener("click", addCustomHobby);
  document.getElementById("hobby-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); addCustomHobby(); }
  });
  document.getElementById("copy-btn").addEventListener("click", copyRequest);
  document.getElementById("download-btn").addEventListener("click", downloadPicture);
  update();
});
