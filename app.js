(() => {
"use strict";

/* =========================================================
   helpers
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const clone = o => JSON.parse(JSON.stringify(o));
const pad = n => String(n).padStart(2, "0");
const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3);
const localDate = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const TODAY = () => localDate();
const esc = s => (window.CSS && CSS.escape ? CSS.escape(s) : String(s).replace(/["\\]/g, "\\$&"));

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2200);
}

/* =========================================================
   icons
   ========================================================= */
const ICON = {
  dumbbell: '<path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/>',
  book: '<path d="M12 6.5C10.4 5 8.3 4.5 4 4.5v14c4.3 0 6.4.5 8 2 1.6-1.5 3.7-2 8-2v-14c-4.3 0-6.4.5-8 2Z"/><path d="M12 6.5v14"/>',
  terminal: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="m7.5 9.5 3 2.5-3 2.5M13 14.5h4"/>',
  check: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1.5 1.5L8 4.5M3.5 12 5 13.5 8 10.5M3.5 18 5 19.5 8 16.5"/>',
  lotus: '<path d="M12 4c1.7 2 2.3 4.1 1.7 6.1M12 4c-1.7 2-2.3 4.1-1.7 6.1"/><path d="M5 10.5c2.3.3 4.1 1.7 5 3.9M19 10.5c-2.3.3-4.1 1.7-5 3.9M3.5 15.5c2.3 2 5.2 3.1 8.5 3.1s6.2-1.1 8.5-3.1"/>',
  apple: '<path d="M12 8.2c-1.6-1.7-4.1-2-5.8-.4-1.9 1.8-1.8 5.6 0 8.5C7.8 18.7 9.8 21 12 21s4.2-2.3 5.8-4.7c1.8-2.9 1.9-6.7 0-8.5-1.7-1.6-4.2-1.3-5.8.4Z"/><path d="M12 8.2c0-2 1.1-3.7 3-4.2"/>',
  star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9Z"/>',
  bolt: '<path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12Z"/>',
  play: '<path d="M9 6.5v11l9-5.5Z"/>',
  file: '<path d="M6 3.5h7l5 5v12H6Z"/><path d="M13 3.5v5h5M9 13h6M9 16.5h6"/>',
  wrench: '<path d="M14.5 6.5a4.5 4.5 0 0 0-6 5.9L3.5 17.4a2 2 0 0 0 2.8 2.8l5-5a4.5 4.5 0 0 0 5.9-6l-2.7 2.7-2.3-.4-.4-2.3Z"/>',
  spark: '<path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21M6 6l2.4 2.4M15.6 15.6 18 18M18 6l-2.4 2.4M8.4 15.6 6 18"/>',
  bowl: '<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M8.5 7c0-1 .7-1.5 1.4-2M13 6.5c0-1 .7-1.5 1.4-2"/>',
  link: '<path d="M10 13.5a4 4 0 0 0 5.7 0l2.3-2.3a4 4 0 0 0-5.7-5.7L11 6.8"/><path d="M14 10.5a4 4 0 0 0-5.7 0l-2.3 2.3a4 4 0 0 0 5.7 5.7l1.3-1.3"/>',
  checkSm: '<path d="m4 12 5 5L20 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  pencil: '<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3Z"/><path d="m14.5 6.5 3 3"/>',
  trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5.5H4.5V6H10"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.2 1-1.2 1.9M12 17h.01"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
  reset: '<path d="M4 10a8 8 0 1 1 2 6M4 5v5h5"/>'
};
function icon(name, size = 18) {
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[name] || ICON.star) + "</svg>";
}

const TYPES = {
  video: { label: "Video", icon: "play" },
  read: { label: "Read", icon: "book" },
  tool: { label: "Tool", icon: "terminal" },
  practice: { label: "Practice", icon: "spark" },
  meal: { label: "Meal", icon: "apple" },
  task: { label: "Task", icon: "check" },
  link: { label: "Link", icon: "link" }
};
const TYPE_ORDER = ["video", "read", "tool", "practice", "meal", "task", "link"];

const COLORS = {
  amber: "#e6b35c",
  cyan: "#63c9c0",
  violet: "#a493ef",
  blue: "#71a6ea",
  green: "#8fc07e",
  orange: "#e2925f",
  pink: "#e48fb4"
};
const COLOR_ORDER = Object.keys(COLORS);
const CAT_ICONS = ["dumbbell", "book", "terminal", "check", "lotus", "apple", "star", "bolt"];

/* =========================================================
   links
   ========================================================= */
function safeUrl(input) {
  if (!input) return "";
  const u = String(input).trim();
  if (!u) return "";
  if (/^(https?:|file:)/i.test(u)) return u;
  if (/^\.{1,2}\//.test(u) || u.startsWith("/")) return u;
  if (/^[\w.-]+\.[a-zA-Z]{2,}(?:[/?#].*)?$/.test(u)) return "https://" + u;
  return "";
}
function domainOf(url) {
  if (!url) return "";
  if (/^https?:/i.test(url)) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return ""; }
  }
  if (/^file:/i.test(url)) return "local file";
  if (/^\.{1,2}\//.test(url) || url.startsWith("/")) return "local";
  return "";
}
function openUrl(url) {
  const safe = safeUrl(url);
  if (!safe) return;
  window.open(safe, "_blank", "noopener,noreferrer");
}

/* =========================================================
   default content
   ========================================================= */
const DEFAULTS = {
  version: 1,
  name: "",
  intention: "Protect your attention before it gets spent.",
  reminders: [
    { id: "r1", text: "No sugar", doneOn: null },
    { id: "r2", text: "No fried food", doneOn: null },
    { id: "r3", text: "Drink water — 3 L", doneOn: null },
    { id: "r4", text: "No phone in bed", doneOn: null }
  ],
  categories: [
    {
      id: "workout", name: "Workout", sub: "Move your body", icon: "dumbbell", color: "amber", mode: "daily",
      items: [
        {
          id: "w1", title: "Full-body strength — 30 min",
          desc: "Warm up 5 min. Squat, push, hinge, pull, carry — 3 rounds of 8–12 reps. Stop 1–2 reps short of failure.",
          links: [
            { label: "Follow-along", url: "https://www.youtube.com/results?search_query=30+minute+full+body+workout+no+equipment" },
            { label: "Warm-up", url: "https://www.youtube.com/results?search_query=5+minute+dynamic+warm+up" }
          ],
          meta: "30 min", type: "video", done: false, doneOn: null
        },
        {
          id: "w2", title: "Mobility & stretch — 10 min",
          desc: "Hips, hamstrings, shoulders, thoracic spine. Hold each 45 seconds.",
          links: [{ label: "Routine", url: "https://www.youtube.com/results?search_query=10+minute+full+body+mobility+routine" }],
          meta: "10 min", type: "practice", done: false, doneOn: null
        },
        {
          id: "w3", title: "Zone 2 cardio — 40 min",
          desc: "Nasal breathing, conversational pace. Keep your heart rate in zone 2.",
          links: [], meta: "40 min", type: "practice", done: false, doneOn: null
        },
        {
          id: "w4", title: "Walk 8,000 steps",
          desc: "Take the long way. No headphones — let your mind wander.",
          links: [], meta: "daily", type: "practice", done: false, doneOn: null
        }
      ]
    },
    {
      id: "learn", name: "Learn", sub: "Feed your head", icon: "book", color: "cyan", mode: "daily",
      items: [
        {
          id: "l1", title: "Explain one LLM concept",
          desc: "Pick a concept from your notes — tokens, attention, sampling — and explain it out loud without looking.",
          links: [], meta: "15 min", type: "practice", done: false, doneOn: null
        },
        {
          id: "l2", title: "OWASP LLM Top 10",
          desc: "The ten most common LLM application risks, with concrete mitigations.",
          links: [{ label: "Read the list", url: "https://genai.owasp.org/llm-top-10/" }],
          meta: "45 min", type: "read", done: false, doneOn: null
        },
        {
          id: "l3", title: "Read 20 pages",
          desc: "Paper or e-reader. Aim for one idea you can explain tomorrow.",
          links: [], meta: "20 min", type: "practice", done: false, doneOn: null
        },
        {
          id: "l4", title: "One TryHackMe room",
          desc: "Pick a room just above your level. Take notes as if you'll teach it.",
          links: [{ label: "TryHackMe", url: "https://tryhackme.com/" }],
          meta: "30 min", type: "tool", done: false, doneOn: null
        }
      ]
    },
    {
      id: "build", name: "Build", sub: "Ship something small", icon: "terminal", color: "violet", mode: "daily",
      items: [
        {
          id: "b1", title: "Ship one small feature",
          desc: "Small enough for one sitting. One PR, one test, push it.",
          links: [], meta: "45 min", type: "practice", done: false, doneOn: null
        },
        {
          id: "b2", title: "Write the README",
          desc: "What it does, how to run it, one example. Future-you will thank you.",
          links: [], meta: "20 min", type: "practice", done: false, doneOn: null
        },
        {
          id: "b3", title: "Clean up one TODO",
          desc: "Fix a warning, delete dead code, or finish the thing you keep skipping.",
          links: [], meta: "15 min", type: "practice", done: false, doneOn: null
        },
        {
          id: "b4", title: "Commit something today",
          desc: "A commit is a vote for momentum. Even a small one.",
          links: [], meta: "today", type: "practice", done: false, doneOn: null
        }
      ]
    },
    {
      id: "tasks", name: "Tasks", sub: "Clear the deck", icon: "check", color: "blue", mode: "task",
      items: [
        { id: "t1", title: "Review tomorrow's calendar", desc: "", links: [], meta: "10 min", type: "task", done: false, doneOn: null },
        { id: "t2", title: "Inbox to zero", desc: "", links: [], meta: "20 min", type: "task", done: false, doneOn: null },
        { id: "t3", title: "Plan top 3 for tomorrow", desc: "", links: [], meta: "10 min", type: "task", done: false, doneOn: null }
      ]
    },
    {
      id: "meditate", name: "Meditate", sub: "Sit still for a minute", icon: "lotus", color: "green", mode: "daily",
      items: [
        {
          id: "m1", title: "Box breathing",
          desc: "Inhale 4 · hold 4 · exhale 4 · hold 4. Ten cycles, eyes closed.",
          links: [{ label: "Guided", url: "https://www.youtube.com/results?search_query=box+breathing+guided+5+minutes" }],
          meta: "5 min", type: "practice", done: false, doneOn: null
        },
        {
          id: "m2", title: "Body scan",
          desc: "Head to toe, notice without fixing. When you drift, return to the breath.",
          links: [], meta: "10 min", type: "practice", done: false, doneOn: null
        },
        {
          id: "m3", title: "Walk without your phone",
          desc: "No podcasts, no scrolling. Just the walk.",
          links: [], meta: "15 min", type: "practice", done: false, doneOn: null
        }
      ]
    },
    {
      id: "diet", name: "Diet", sub: "Protein, meals, water", icon: "apple", color: "orange", mode: "daily",
      items: [
        {
          id: "d1", title: "Protein target",
          desc: "Eggs, Greek yoghurt, chicken, lentils. Spread it across three meals, not one shake.",
          links: [], meta: "140 g", type: "meal", done: false, doneOn: null
        },
        {
          id: "d2", title: "Prep lunches",
          desc: "Cook once, eat four times. Portion before you get hungry.",
          links: [{ label: "Meal prep ideas", url: "https://www.youtube.com/results?search_query=high+protein+meal+prep" }],
          meta: "Sunday · 45 min", type: "meal", done: false, doneOn: null
        },
        {
          id: "d3", title: "Hydrate",
          desc: "3 L by evening. One glass on waking, one before each meal.",
          links: [], meta: "3 L", type: "practice", done: false, doneOn: null
        },
        {
          id: "d4", title: "Breakfast: eggs + oats",
          desc: "Three eggs, 50 g oats, berries. About 32 g of protein.",
          links: [], meta: "32 g protein", type: "meal", done: false, doneOn: null
        }
      ]
    }
  ]
};

/* =========================================================
   storage
   ========================================================= */
const KEY = "still.home.v1";

function normalize(input) {
  if (!input || !Array.isArray(input.categories)) throw new Error("bad data");
  const db = {
    version: 1,
    name: typeof input.name === "string" ? input.name.slice(0, 60) : "",
    intention: typeof input.intention === "string" ? input.intention.slice(0, 160) : DEFAULTS.intention,
    categories: input.categories.map(c => {
      if (!c || typeof c !== "object") return null;
      const cat = {
        id: typeof c.id === "string" && c.id ? c.id : "c" + uid(),
        name: String(c.name || "Untitled").slice(0, 40),
        sub: String(c.sub || "").slice(0, 90),
        icon: ICON[c.icon] ? c.icon : "star",
        color: COLORS[c.color] ? c.color : "amber",
        mode: c.mode === "task" ? "task" : "daily",
        items: []
      };
      (Array.isArray(c.items) ? c.items : []).forEach(i => {
        if (!i || typeof i !== "object" || !i.title) return;
        const rawLinks = Array.isArray(i.links) ? i.links : (i.url ? [{ label: "", url: i.url }] : []);
        const links = rawLinks.map(l => {
          if (!l || typeof l !== "object") return null;
          const url = safeUrl(l.url || "");
          if (!url) return null;
          return { label: String(l.label || "").slice(0, 40), url };
        }).filter(Boolean).slice(0, 8);
        cat.items.push({
          id: typeof i.id === "string" && i.id ? i.id : "i" + uid(),
          title: String(i.title).slice(0, 160),
          desc: String(i.desc || "").slice(0, 600),
          links,
          meta: String(i.meta || "").slice(0, 90),
          type: TYPES[i.type] ? i.type : "link",
          done: !!i.done,
          doneOn: typeof i.doneOn === "string" ? i.doneOn : null
        });
      });
      return cat;
    }).filter(Boolean).slice(0, 30)
  };
  if (!db.categories.length) db.categories = clone(DEFAULTS.categories);

  const remSource = Array.isArray(input.reminders) ? input.reminders : DEFAULTS.reminders;
  db.reminders = remSource.map(r => {
    if (!r || typeof r !== "object" || !r.text) return null;
    return {
      id: typeof r.id === "string" && r.id ? r.id : "r" + uid(),
      text: String(r.text).slice(0, 100),
      doneOn: typeof r.doneOn === "string" ? r.doneOn : null
    };
  }).filter(Boolean).slice(0, 20);

  return db;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return clone(DEFAULTS);
    return normalize(JSON.parse(raw));
  } catch (e) {
    return clone(DEFAULTS);
  }
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch (e) {
    toast("Could not save — storage is blocked");
  }
}

let db = load();
let openCatId = null;
let lastFocus = null;
let lastDay = TODAY();

/* =========================================================
   state helpers
   ========================================================= */
const isDone = (item, cat) => cat.mode === "task" ? !!item.done : item.doneOn === TODAY();
const doneCount = cat => cat.items.reduce((n, i) => n + (isDone(i, cat) ? 1 : 0), 0);
const catById = id => db.categories.find(c => c.id === id);
const currentCat = () => catById(openCatId);

/* =========================================================
   header
   ========================================================= */
const intentionInput = $("#intention");

function renderHeader() {
  const now = new Date();
  const dateStr = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(now);
  $("#dateLine").textContent = dateStr.toUpperCase();

  const h = now.getHours();
  const g = h < 5 ? "Still up" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : h < 22 ? "Good evening" : "Good night";
  $("#greet").textContent = g;
  $("#who").textContent = db.name.trim() ? ", " + db.name.trim() : "";

  if (document.activeElement !== intentionInput) intentionInput.value = db.intention;

  const daily = db.categories.filter(c => c.mode !== "task");
  let total = 0, done = 0;
  daily.forEach(c => { total += c.items.length; done += doneCount(c); });
  const pending = db.categories.filter(c => c.mode === "task")
    .reduce((n, c) => n + c.items.filter(i => !isDone(i, c)).length, 0);

  const stats = $("#stats");
  stats.innerHTML = "";
  if (total > 0) {
    const s = el("div", "stat");
    s.appendChild(el("span", null, "Today"));
    s.appendChild(el("b", null, String(done)));
    s.appendChild(el("span", null, "/ " + total));
    const mini = el("div", "mini");
    const fill = el("i");
    fill.style.width = (total ? done / total * 100 : 0) + "%";
    mini.appendChild(fill);
    s.appendChild(mini);
    stats.appendChild(s);
  }
  if (pending > 0) {
    const s = el("div", "stat tasks");
    s.appendChild(el("b", null, String(pending)));
    s.appendChild(el("span", null, pending === 1 ? "task pending" : "tasks pending"));
    stats.appendChild(s);
  } else if (total > 0 && done === total) {
    const s = el("div", "stat done");
    s.appendChild(el("b", null, "All clear"));
    s.appendChild(el("span", null, "for today"));
    stats.appendChild(s);
  }

  document.title = total ? "Today · " + done + "/" + total : "Today — a quieter start page";
}

/* =========================================================
   reminders
   ========================================================= */
function renderReminders() {
  const wrap = $("#gChips");
  if (!wrap) return;
  wrap.innerHTML = "";
  const today = TODAY();
  let kept = 0;

  db.reminders.forEach(r => {
    const done = r.doneOn === today;
    if (done) kept++;
    const b = el("button", "remind" + (done ? " done" : ""));
    b.type = "button";
    b.setAttribute("aria-pressed", done ? "true" : "false");
    b.title = done ? "Kept today — click to undo" : "Mark as kept today";
    const dot = el("span", "rdot");
    if (done) dot.innerHTML = icon("checkSm", 9);
    b.appendChild(dot);
    b.appendChild(el("span", null, r.text));
    b.addEventListener("click", () => {
      r.doneOn = r.doneOn === today ? null : today;
      save();
      renderReminders();
    });
    wrap.appendChild(b);
  });

  const add = el("button", "remind add");
  add.type = "button";
  const ai = el("span");
  ai.style.display = "grid";
  ai.style.placeItems = "center";
  ai.innerHTML = icon("plus", 11);
  add.appendChild(ai);
  add.appendChild(el("span", null, "Add reminder"));
  add.addEventListener("click", () => openRemindersModal(true));
  wrap.appendChild(add);

  $("#gCount").textContent = db.reminders.length ? kept + "/" + db.reminders.length + " kept" : "";
}

/* =========================================================
   grid
   ========================================================= */
function renderGrid() {
  const grid = $("#grid");
  grid.innerHTML = "";
  grid.dataset.count = String(Math.min(db.categories.length, 3));
  if (!db.categories.length) {
    const box = el("div", "empty-grid");
    box.appendChild(el("div", null, "No areas yet. Create your first one."));
    const b = el("button", "btn primary", "Add an area");
    b.type = "button";
    b.addEventListener("click", () => openCategoryModal(null));
    box.appendChild(b);
    grid.appendChild(box);
    return;
  }
  db.categories.forEach(cat => grid.appendChild(buildCard(cat)));
}

function buildCard(cat) {
  const accent = COLORS[cat.color];
  const card = el("article", "card");
  card.style.setProperty("--acc", accent);
  card.style.setProperty("--accSoft", accent + "26");
  card.dataset.cat = cat.id;

  const top = el("div", "card-top");
  const ic = el("div", "cat-ico");
  ic.innerHTML = icon(cat.icon, 19);
  top.appendChild(ic);
  top.appendChild(el("div", "cat-title", cat.name));
  const chev = el("div", "cat-chev");
  chev.innerHTML = icon("arrow", 15);
  top.appendChild(chev);
  card.appendChild(top);
  card.appendChild(el("div", "cat-sub", cat.sub || " "));

  const previews = el("div", "previews");
  const sorted = cat.items.slice().sort((a, b) => Number(isDone(a, cat)) - Number(isDone(b, cat)));
  const show = sorted.slice(0, 3);

  if (!cat.items.length) {
    const empty = el("button", "pv pv-empty");
    empty.type = "button";
    const pi = el("span", "pi");
    pi.innerHTML = icon("plus", 13);
    empty.appendChild(pi);
    empty.appendChild(el("span", "pt", "Add your first item"));
    empty.addEventListener("click", e => {
      e.stopPropagation();
      openDrawer(cat.id);
      setTimeout(() => openItemModal(cat.id), 340);
    });
    previews.appendChild(empty);
  } else {
    show.forEach(item => {
      const done = isDone(item, cat);
      const b = el("button", "pv" + (done ? " done" : ""));
      b.type = "button";
      const pi = el("span", "pi");
      pi.innerHTML = icon(TYPES[item.type].icon, 13);
      b.appendChild(pi);
      b.appendChild(el("span", "pt", item.title));
      const aside = item.meta || (item.links.length ? item.links.length + (item.links.length > 1 ? " links" : " link") : "");
      if (aside) b.appendChild(el("span", "pm", aside));
      b.title = item.meta ? item.title + " · " + item.meta : item.title;
      b.addEventListener("click", e => {
        e.stopPropagation();
        if (item.links.length === 1) openUrl(item.links[0].url);
        else openDrawer(cat.id, item.id);
      });
      previews.appendChild(b);
    });
  }
  card.appendChild(previews);

  const foot = el("div", "card-foot");
  const bar = el("div", "pbar");
  const fill = el("i");
  const total = cat.items.length;
  const done = doneCount(cat);
  fill.style.width = (total ? done / total * 100 : 0) + "%";
  bar.appendChild(fill);
  foot.appendChild(bar);
  let label;
  if (cat.mode === "task") label = total === 0 ? "empty" : (total - done === 0 ? "all clear" : (total - done) + " pending");
  else label = done + "/" + total + " today";
  foot.appendChild(el("div", "cat-count", label));

  const openBtn = el("button", "card-open");
  openBtn.type = "button";
  openBtn.innerHTML = "OPEN " + icon("arrow", 11);
  openBtn.addEventListener("click", e => { e.stopPropagation(); openDrawer(cat.id); });
  foot.appendChild(openBtn);
  card.appendChild(foot);

  card.addEventListener("click", () => openDrawer(cat.id));
  return card;
}

/* =========================================================
   drawer
   ========================================================= */
const drawer = $("#drawer");
const scrim = $("#scrim");

function openDrawer(id, focusItemId) {
  const cat = catById(id);
  if (!cat) return;
  openCatId = id;
  lastFocus = document.activeElement;
  renderDrawer();
  drawer.classList.add("open");
  drawer.inert = false;
  drawer.setAttribute("aria-hidden", "false");
  scrim.classList.add("show");
  document.body.classList.add("locked");
  history.replaceState(null, "", "#" + encodeURIComponent(id));
  setTimeout(() => {
    drawer.focus({ preventScroll: true });
    if (focusItemId) flashRow(focusItemId);
  }, 80);
}

function closeDrawer() {
  if (!openCatId) return;
  openCatId = null;
  drawer.classList.remove("open");
  scrim.classList.remove("show");
  drawer.setAttribute("aria-hidden", "true");
  drawer.inert = true;
  if (!$("#modalWrap").classList.contains("show")) document.body.classList.remove("locked");
  history.replaceState(null, "", location.pathname + location.search);
  if (lastFocus && lastFocus.focus) {
    try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
}

function renderDrawer() {
  const cat = currentCat();
  if (!cat) return;
  const accent = COLORS[cat.color];
  drawer.style.setProperty("--acc", accent);
  drawer.style.setProperty("--accSoft", accent + "20");

  const dIco = $("#dIco");
  dIco.innerHTML = icon(cat.icon, 20);
  dIco.style.color = accent;
  dIco.style.background = accent + "1f";

  $("#dTitle").textContent = cat.name;
  $("#dSub").textContent = cat.sub || (cat.mode === "task" ? "Task list — checks persist" : "Daily checklist — resets each day");

  const total = cat.items.length;
  const done = doneCount(cat);
  $("#dProgText").textContent = cat.mode === "task"
    ? (total - done) + " pending · " + done + " done"
    : done + " of " + total + " done today";
  $("#dBar").style.width = (total ? done / total * 100 : 0) + "%";

  const reset = $("#dReset");
  reset.textContent = cat.mode === "task" ? "Clear completed" : "Reset today";
  reset.style.display = total ? "" : "none";

  $("#dAddLabel").textContent = "Add to " + cat.name;

  const list = $("#dList");
  const scroll = list.scrollTop;
  list.innerHTML = "";
  if (!cat.items.length) {
    const empty = el("div", "d-empty");
    empty.appendChild(el("b", null, "Nothing here yet"));
    empty.appendChild(el("span", null, "Add a link, a note, or a practice to start."));
    list.appendChild(empty);
  } else {
    cat.items.forEach(item => list.appendChild(buildRow(cat, item)));
  }
  list.scrollTop = scroll;
}

function buildRow(cat, item) {
  const done = isDone(item, cat);
  const row = el("div", "row" + (done ? " done" : ""));
  row.dataset.id = item.id;

  const chk = el("button", "check");
  chk.type = "button";
  chk.setAttribute("role", "checkbox");
  chk.setAttribute("aria-checked", done ? "true" : "false");
  chk.setAttribute("aria-label", (done ? "Mark not done: " : "Mark done: ") + item.title);
  chk.innerHTML = icon("checkSm", 11);
  chk.addEventListener("click", e => { e.stopPropagation(); toggleItem(cat, item); });
  row.appendChild(chk);

  const main = el("div", "row-main");
  const rt = el("div", "rt");
  rt.appendChild(el("span", "rt-text", item.title));
  const tags = el("span", "rt-tags");
  tags.appendChild(el("span", "chip", TYPES[item.type].label));
  rt.appendChild(tags);
  main.appendChild(rt);

  if (item.meta) main.appendChild(el("div", "row-meta", item.meta));
  if (item.desc) main.appendChild(el("div", "row-desc", item.desc));

  if (item.links.length) {
    const linksWrap = el("div", "row-links");
    item.links.forEach((lnk, idx) => {
      const url = safeUrl(lnk.url);
      if (!url) return;
      const a = el("a", "link-chip");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.appendChild(el("span", null, lnk.label || domainOf(url) || ("Link " + (idx + 1))));
      const ic = el("span", "lci");
      ic.innerHTML = icon("external", 10);
      a.appendChild(ic);
      a.title = url;
      a.addEventListener("click", e => e.stopPropagation());
      linksWrap.appendChild(a);
    });
    main.appendChild(linksWrap);
  }

  rt.addEventListener("click", () => {
    if (item.links.length) openUrl(item.links[0].url);
    else openItemModal(cat.id, item.id);
  });
  row.appendChild(main);

  const acts = el("div", "row-actions");
  if (item.links.length) acts.appendChild(miniBtn("external", "Open first link", () => openUrl(item.links[0].url)));
  acts.appendChild(miniBtn("pencil", "Edit item", () => openItemModal(cat.id, item.id)));
  acts.appendChild(miniBtn("trash", "Delete item", () => deleteItem(cat, item), true));
  row.appendChild(acts);

  return row;
}

function miniBtn(name, label, fn, danger) {
  const b = el("button", "mini-btn" + (danger ? " danger" : ""));
  b.type = "button";
  b.innerHTML = icon(name, 14);
  b.title = label;
  b.setAttribute("aria-label", label);
  b.addEventListener("click", e => { e.stopPropagation(); fn(); });
  return b;
}

function toggleItem(cat, item) {
  if (cat.mode === "task") {
    item.done = !item.done;
  } else {
    item.doneOn = item.doneOn === TODAY() ? null : TODAY();
  }
  save();
  renderAll();
  const row = $('.row[data-id="' + esc(item.id) + '"]');
  if (row) {
    const chk = row.querySelector(".check");
    if (chk) chk.focus({ preventScroll: true });
  }
}

function flashRow(id) {
  const row = $('.row[data-id="' + esc(id) + '"]');
  if (!row) return;
  row.scrollIntoView({ block: "center", behavior: "smooth" });
  row.classList.add("flash");
  setTimeout(() => row.classList.remove("flash"), 1500);
}

function deleteItem(cat, item) {
  if (!confirm('Delete "' + item.title + '"?')) return;
  cat.items = cat.items.filter(i => i.id !== item.id);
  save();
  renderAll();
  toast("Deleted");
}

function deleteCategory(cat) {
  if (!cat) return;
  const n = cat.items.length;
  const extra = n ? " and its " + n + " item" + (n > 1 ? "s" : "") : "";
  if (!confirm('Delete the "' + cat.name + '" area' + extra + "?")) return;
  db.categories = db.categories.filter(c => c.id !== cat.id);
  if (openCatId === cat.id) {
    lastFocus = null;
    closeDrawer();
  }
  save();
  closeModal();
  renderAll();
  toast("Area deleted");
}

/* =========================================================
   modal shell
   ========================================================= */
const modalWrap = $("#modalWrap");
const modal = $("#modal");

function openModal(content, accent, wide) {
  modal.innerHTML = "";
  modal.style.maxWidth = wide ? "540px" : "480px";
  modal.style.setProperty("--acc", accent || "#d8c8a4");
  modal.style.setProperty("--accSoft", (accent || "#d8c8a4") + "22");
  modal.appendChild(content);
  modalWrap.classList.add("show");
  modalWrap.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
  if (openCatId) drawer.inert = true;
  const first = modal.querySelector("input:not([type=file]), select") || modal.querySelector("button");
  setTimeout(() => { if (first) first.focus({ preventScroll: true }); }, 60);
}
function closeModal() {
  modalWrap.classList.remove("show");
  modalWrap.setAttribute("aria-hidden", "true");
  modal.innerHTML = "";
  if (!openCatId) {
    document.body.classList.remove("locked");
  } else {
    drawer.inert = false;
    setTimeout(() => { if (openCatId) drawer.focus({ preventScroll: true }); }, 30);
  }
}
modalWrap.addEventListener("click", e => { if (e.target === modalWrap) closeModal(); });

function modalHead(title, sub, accent) {
  const head = el("div", "m-head");
  const txt = el("div");
  txt.style.flex = "1";
  txt.appendChild(el("h2", null, title));
  if (sub) txt.appendChild(el("p", null, sub));
  head.appendChild(txt);
  const x = el("button", "icon-btn");
  x.type = "button";
  x.innerHTML = icon("x", 15);
  x.setAttribute("aria-label", "Close");
  x.addEventListener("click", closeModal);
  head.appendChild(x);
  return head;
}

function field(labelText, value, placeholder, hint) {
  const wrap = el("div", "field");
  const id = "f" + uid();
  const lab = el("label", null, labelText);
  lab.setAttribute("for", id);
  const input = el("input");
  input.id = id;
  input.type = "text";
  input.autocomplete = "off";
  input.value = value || "";
  if (placeholder) input.placeholder = placeholder;
  wrap.appendChild(lab);
  wrap.appendChild(input);
  if (hint) wrap.appendChild(el("div", "hint", hint));
  wrap.input = input;
  return wrap;
}

function btn(text, cls, type) {
  const b = el("button", "btn " + (cls || ""), text);
  b.type = type || "button";
  return b;
}

/* =========================================================
   item modal
   ========================================================= */
function openItemModal(catId, itemId) {
  const cat = catById(catId);
  if (!cat) return;
  const editing = itemId ? cat.items.find(i => i.id === itemId) : null;
  const accent = COLORS[cat.color];

  const form = el("form");
  form.appendChild(modalHead(
    editing ? "Edit item" : "Add to " + cat.name,
    editing ? "Changes are saved in this browser." : "Add a description, links, or just a reminder.",
    accent
  ));

  const fTitle = field("Title", editing ? editing.title : "", "e.g. Full-body strength — 30 min");
  form.appendChild(fTitle);

  const fMeta = field("Note (optional)", editing ? editing.meta : "", "30 min · 140 g protein · Sunday");
  form.appendChild(fMeta);

  const fDesc = el("div", "field");
  const descId = "f" + uid();
  const descLabel = el("label", null, "Description (optional)");
  descLabel.setAttribute("for", descId);
  const descInput = document.createElement("textarea");
  descInput.id = descId;
  descInput.maxLength = 600;
  descInput.placeholder = "What to do, cues, sets and reps, why it matters…";
  descInput.value = editing ? editing.desc : "";
  fDesc.appendChild(descLabel);
  fDesc.appendChild(descInput);
  form.appendChild(fDesc);

  const linksField = el("div", "field");
  linksField.appendChild(el("label", null, "Links (optional)"));
  const editor = el("div", "links-editor");
  const addLinkRow = (label, url) => {
    const row = el("div", "link-row");
    const li = document.createElement("input");
    li.type = "text";
    li.className = "l-label";
    li.placeholder = "Label";
    li.maxLength = 40;
    li.value = label || "";
    li.setAttribute("aria-label", "Link label");
    const ui = document.createElement("input");
    ui.type = "text";
    ui.className = "l-url";
    ui.placeholder = "https://…";
    ui.value = url || "";
    ui.setAttribute("aria-label", "Link URL");
    const rm = el("button", "mini-btn danger");
    rm.type = "button";
    rm.innerHTML = icon("x", 13);
    rm.title = "Remove link";
    rm.setAttribute("aria-label", "Remove link");
    rm.addEventListener("click", () => row.remove());
    row.appendChild(li);
    row.appendChild(ui);
    row.appendChild(rm);
    editor.appendChild(row);
    return row;
  };
  const startLinks = editing && editing.links.length ? editing.links : [{ label: "", url: "" }];
  startLinks.forEach(l => addLinkRow(l.label, l.url));
  linksField.appendChild(editor);
  const addLink = el("button", "btn ghost sm link-add");
  addLink.type = "button";
  addLink.innerHTML = icon("plus", 12) + " Add another link";
  addLink.addEventListener("click", () => {
    if (editor.querySelectorAll(".link-row").length >= 8) {
      toast("Up to 8 links per item");
      return;
    }
    const row = addLinkRow("", "");
    row.querySelector(".l-url").focus();
  });
  linksField.appendChild(addLink);
  linksField.appendChild(el("div", "hint", "The first link opens when you click the item title. Labels are optional."));
  form.appendChild(linksField);

  let type = editing ? editing.type : "link";
  const typeWrap = el("div", "field");
  typeWrap.appendChild(el("label", null, "Kind"));
  const grid = el("div", "type-grid");
  const tbtns = [];
  TYPE_ORDER.forEach(t => {
    const b = el("button", "type-btn" + (t === type ? " active" : ""));
    b.type = "button";
    const ti = el("span", "ti");
    ti.innerHTML = icon(TYPES[t].icon, 15);
    b.appendChild(ti);
    b.appendChild(el("span", null, TYPES[t].label));
    b.addEventListener("click", () => {
      type = t;
      tbtns.forEach(x => x.classList.toggle("active", x === b));
    });
    tbtns.push(b);
    grid.appendChild(b);
  });
  typeWrap.appendChild(grid);
  form.appendChild(typeWrap);

  const foot = el("div", "m-foot");
  if (editing) {
    const del = btn("Delete", "danger sm");
    del.addEventListener("click", () => {
      if (!confirm('Delete "' + editing.title + '"?')) return;
      cat.items = cat.items.filter(i => i.id !== editing.id);
      save();
      closeModal();
      renderAll();
      toast("Deleted");
    });
    foot.appendChild(del);
  }
  foot.appendChild(el("div", "spacer"));
  const cancel = btn("Cancel", "ghost");
  cancel.addEventListener("click", closeModal);
  foot.appendChild(cancel);
  const submit = btn(editing ? "Save changes" : "Add item", "primary", "submit");
  foot.appendChild(submit);
  form.appendChild(foot);

  form.addEventListener("submit", e => {
    e.preventDefault();
    const title = fTitle.input.value.trim();
    if (!title) {
      fTitle.classList.add("bad");
      fTitle.input.focus();
      return;
    }
    const meta = fMeta.input.value.trim();
    const desc = descInput.value.trim().slice(0, 600);
    const links = [];
    let badRow = null;
    Array.from(editor.querySelectorAll(".link-row")).forEach(row => {
      const label = row.querySelector(".l-label").value.trim();
      const raw = row.querySelector(".l-url").value.trim();
      if (!raw) return;
      const url = safeUrl(raw);
      if (!url) {
        row.classList.add("bad");
        if (!badRow) badRow = row;
        return;
      }
      links.push({ label: label.slice(0, 40), url });
    });
    if (badRow) {
      toast("Check the highlighted link");
      badRow.querySelector(".l-url").focus();
      return;
    }
    let newId = null;
    if (editing) {
      editing.title = title;
      editing.desc = desc;
      editing.links = links.slice(0, 8);
      delete editing.url;
      editing.meta = meta;
      editing.type = type;
    } else {
      newId = "i" + uid();
      cat.items.push({ id: newId, title, desc, links: links.slice(0, 8), meta, type, done: false, doneOn: null });
    }
    save();
    closeModal();
    renderAll();
    toast(editing ? "Saved" : "Added to " + cat.name);
    if (newId) setTimeout(() => flashRow(newId), 60);
  });

  openModal(form, accent, true);
}

/* =========================================================
   category modal
   ========================================================= */
function openCategoryModal(catId) {
  const editing = catId ? catById(catId) : null;
  let iconName = editing ? editing.icon : "star";
  let colorName = editing ? editing.color : COLOR_ORDER.find(c => !db.categories.some(x => x.color === c)) || "amber";
  let mode = editing ? editing.mode : "daily";

  const form = el("form");
  form.appendChild(modalHead(
    editing ? "Edit area" : "New area",
    editing ? "Rename it, change its colour, or change how checks behave." : "A bucket for one kind of thing you want to do.",
    COLORS[colorName]
  ));

  const fName = field("Name", editing ? editing.name : "", "e.g. Read, Practice, Side project");
  form.appendChild(fName);
  const fSub = field("Subtitle", editing ? editing.sub : "", "e.g. Move your body");
  form.appendChild(fSub);

  const iconWrap = el("div", "field");
  iconWrap.appendChild(el("label", null, "Icon"));
  const iconGrid = el("div", "icon-grid");
  const ibtns = [];
  CAT_ICONS.forEach(name => {
    const b = el("button", "icon-opt" + (name === iconName ? " active" : ""));
    b.type = "button";
    b.innerHTML = icon(name, 16);
    b.title = name;
    b.setAttribute("aria-label", "Icon " + name);
    b.addEventListener("click", () => {
      iconName = name;
      ibtns.forEach(x => x.classList.toggle("active", x === b));
    });
    ibtns.push(b);
    iconGrid.appendChild(b);
  });
  iconWrap.appendChild(iconGrid);
  form.appendChild(iconWrap);

  const colorWrap = el("div", "field");
  colorWrap.appendChild(el("label", null, "Colour"));
  const swWrap = el("div", "swatches");
  const sbtns = [];
  COLOR_ORDER.forEach(name => {
    const b = el("button", "sw" + (name === colorName ? " active" : ""));
    b.type = "button";
    b.style.background = COLORS[name];
    b.title = name;
    b.setAttribute("aria-label", "Colour " + name);
    b.addEventListener("click", () => {
      colorName = name;
      sbtns.forEach(x => x.classList.toggle("active", x === b));
      form.style.setProperty("--acc", COLORS[name]);
      form.style.setProperty("--accSoft", COLORS[name] + "22");
      modal.style.setProperty("--acc", COLORS[name]);
      modal.style.setProperty("--accSoft", COLORS[name] + "22");
    });
    sbtns.push(b);
    swWrap.appendChild(b);
  });
  colorWrap.appendChild(swWrap);
  form.appendChild(colorWrap);

  const modeWrap = el("div", "field");
  modeWrap.appendChild(el("label", null, "How checks behave"));
  const seg = el("div", "seg");
  const segDaily = el("button", mode === "daily" ? "active" : "", "Daily checklist");
  const segTask = el("button", mode === "task" ? "active" : "", "Task list");
  [segDaily, segTask].forEach(b => b.type = "button");
  const modeHint = el("div", "hint");
  const setModeHint = () => {
    modeHint.textContent = mode === "daily"
      ? "Checks reset every morning — good for habits and practices."
      : "Checks persist until you clear them — good for pending tasks.";
  };
  segDaily.addEventListener("click", () => {
    mode = "daily";
    segDaily.classList.add("active");
    segTask.classList.remove("active");
    setModeHint();
  });
  segTask.addEventListener("click", () => {
    mode = "task";
    segTask.classList.add("active");
    segDaily.classList.remove("active");
    setModeHint();
  });
  seg.appendChild(segDaily);
  seg.appendChild(segTask);
  modeWrap.appendChild(seg);
  setModeHint();
  modeWrap.appendChild(modeHint);
  form.appendChild(modeWrap);

  const foot = el("div", "m-foot");
  if (editing) {
    const del = btn("Delete", "danger sm");
    del.addEventListener("click", () => deleteCategory(editing));
    foot.appendChild(del);
  }
  foot.appendChild(el("div", "spacer"));
  const cancel = btn("Cancel", "ghost");
  cancel.addEventListener("click", closeModal);
  foot.appendChild(cancel);
  const submit = btn(editing ? "Save" : "Create area", "primary", "submit");
  foot.appendChild(submit);
  form.appendChild(foot);

  form.style.setProperty("--acc", COLORS[colorName]);
  form.style.setProperty("--accSoft", COLORS[colorName] + "22");
  modal.style.setProperty("--acc", COLORS[colorName]);
  modal.style.setProperty("--accSoft", COLORS[colorName] + "22");

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = fName.input.value.trim();
    if (!name) {
      fName.classList.add("bad");
      fName.input.focus();
      return;
    }
    const sub = fSub.input.value.trim();
    let newId = null;
    if (editing) {
      const prevMode = editing.mode;
      Object.assign(editing, { name, sub, icon: iconName, color: colorName, mode });
      if (prevMode !== mode) {
        editing.items.forEach(i => {
          if (mode === "task") {
            i.done = i.doneOn === TODAY();
            i.doneOn = null;
          } else {
            i.doneOn = i.done ? TODAY() : null;
            i.done = false;
          }
        });
      }
    } else {
      newId = "c" + uid();
      db.categories.push({
        id: newId, name, sub, icon: iconName, color: colorName, mode, items: []
      });
    }
    save();
    closeModal();
    renderAll();
    toast(editing ? "Saved" : "Area created");
    if (newId) {
      setTimeout(() => {
        const card = document.querySelector('.card[data-cat="' + esc(newId) + '"]');
        if (!card) return;
        card.scrollIntoView({ block: "nearest", behavior: "smooth" });
        card.classList.add("flash");
        setTimeout(() => card.classList.remove("flash"), 1500);
      }, 90);
    }
  });

  openModal(form, COLORS[colorName], false);
}

/* =========================================================
   reminder manager
   ========================================================= */
function openRemindersModal(focusAdd) {
  const box = el("div");
  box.appendChild(modalHead("Reminders", "Shown on the homepage every day. Checks reset each morning.", "#d8c8a4"));

  const listWrap = el("div", "rem-list");
  function draw() {
    listWrap.innerHTML = "";
    if (!db.reminders.length) {
      const p = el("div", "note", "No reminders yet. Add one below.");
      p.style.margin = "2px 0 10px";
      listWrap.appendChild(p);
    }
    db.reminders.forEach((r, idx) => {
      const row = el("div", "rem-row");
      const inp = el("input");
      inp.type = "text";
      inp.value = r.text;
      inp.maxLength = 100;
      inp.setAttribute("aria-label", "Reminder " + (idx + 1));
      inp.addEventListener("change", () => {
        const v = inp.value.trim();
        if (!v) { inp.value = r.text; return; }
        r.text = v;
        save();
        renderReminders();
      });
      const del = el("button", "mini-btn danger");
      del.type = "button";
      del.innerHTML = icon("trash", 14);
      del.title = "Delete reminder";
      del.setAttribute("aria-label", "Delete reminder " + (idx + 1));
      del.addEventListener("click", () => {
        db.reminders = db.reminders.filter(x => x.id !== r.id);
        save();
        draw();
        renderReminders();
      });
      row.appendChild(inp);
      row.appendChild(del);
      listWrap.appendChild(row);
    });
  }
  draw();
  box.appendChild(listWrap);

  const addRow = el("div", "rem-add");
  const inp = el("input");
  inp.type = "text";
  inp.placeholder = "e.g. No sugar";
  inp.maxLength = 100;
  inp.setAttribute("aria-label", "New reminder");
  const add = btn("Add", "primary sm");
  const doAdd = () => {
    const v = inp.value.trim();
    if (!v) { inp.focus(); return; }
    if (db.reminders.length >= 20) { toast("That's enough reminders for now"); return; }
    db.reminders.push({ id: "r" + uid(), text: v, doneOn: null });
    inp.value = "";
    save();
    draw();
    renderReminders();
    inp.focus();
  };
  add.addEventListener("click", doAdd);
  inp.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); doAdd(); }
  });
  addRow.appendChild(inp);
  addRow.appendChild(add);
  box.appendChild(addRow);

  const foot = el("div", "m-foot");
  foot.appendChild(el("div", "spacer"));
  const done = btn("Done", "primary");
  done.addEventListener("click", closeModal);
  foot.appendChild(done);
  box.appendChild(foot);

  openModal(box, "#d8c8a4", false);
  if (focusAdd) setTimeout(() => inp.focus({ preventScroll: true }), 90);
}

/* =========================================================
   settings / help / data
   ========================================================= */
function openSettings() {
  const box = el("div");
  box.appendChild(modalHead("Settings", "Everything lives in this browser profile.", "#d8c8a4"));

  const nameWrap = field("Your name", db.name, "What should the greeting call you?");
  nameWrap.input.addEventListener("input", () => {
    db.name = nameWrap.input.value.slice(0, 60);
    renderHeader();
    save();
  });
  box.appendChild(nameWrap);

  const catBlock = el("div", "set-block");
  catBlock.appendChild(el("h3", null, "Areas"));
  const rows = el("div", "set-rows");
  db.categories.forEach(cat => {
    const r = el("div", "set-row");
    const ic = el("div", "cat-ico");
    ic.style.background = COLORS[cat.color] + "1f";
    ic.style.color = COLORS[cat.color];
    ic.innerHTML = icon(cat.icon, 15);
    r.appendChild(ic);
    const nm = el("div", "set-name");
    nm.appendChild(el("span", null, cat.name));
    nm.appendChild(el("small", null, cat.mode === "task" ? "task list" : "daily"));
    r.appendChild(nm);
    r.appendChild(el("div", "set-count", cat.items.length + " items"));
    const edit = el("button", "mini-btn");
    edit.type = "button";
    edit.innerHTML = icon("pencil", 13);
    edit.setAttribute("aria-label", "Edit " + cat.name);
    edit.addEventListener("click", () => openCategoryModal(cat.id));
    r.appendChild(edit);
    const del = el("button", "mini-btn danger");
    del.type = "button";
    del.innerHTML = icon("trash", 13);
    del.setAttribute("aria-label", "Delete " + cat.name);
    del.addEventListener("click", () => deleteCategory(cat));
    r.appendChild(del);
    rows.appendChild(r);
  });
  catBlock.appendChild(rows);
  const addCat = btn("Add an area", "ghost sm");
  addCat.style.marginTop = "9px";
  addCat.addEventListener("click", () => openCategoryModal(null));
  catBlock.appendChild(addCat);
  box.appendChild(catBlock);

  const remBlock = el("div", "set-block");
  remBlock.appendChild(el("h3", null, "Reminders"));
  const remBtn = btn("Manage reminders (" + db.reminders.length + ")", "ghost sm");
  remBtn.addEventListener("click", () => openRemindersModal());
  remBlock.appendChild(remBtn);
  const remNote = el("div", "note", "Shown above your areas each day — No sugar, water, and so on.");
  remNote.style.marginTop = "6px";
  remBlock.appendChild(remNote);
  box.appendChild(remBlock);

  const dataBlock = el("div", "set-block");
  dataBlock.appendChild(el("h3", null, "Your data"));
  const dataRow = el("div");
  dataRow.style.display = "flex";
  dataRow.style.gap = "7px";
  dataRow.style.flexWrap = "wrap";
  const exp = btn("Export backup", "ghost sm");
  exp.addEventListener("click", exportData);
  const imp = btn("Import backup", "ghost sm");
  const file = document.createElement("input");
  file.type = "file";
  file.accept = "application/json,.json";
  file.style.display = "none";
  file.addEventListener("change", () => { if (file.files[0]) importFile(file.files[0]); });
  imp.addEventListener("click", () => file.click());
  dataRow.appendChild(exp);
  dataRow.appendChild(imp);
  dataRow.appendChild(file);
  dataBlock.appendChild(dataRow);
  dataBlock.appendChild(el("div", "note", "Export before switching computers or clearing browser data. No account, no sync."));
  box.appendChild(dataBlock);

  const danger = el("div", "set-block");
  danger.appendChild(el("h3", null, "Reset"));
  const reset = btn("Reset everything to defaults", "danger sm");
  reset.addEventListener("click", () => {
    if (!confirm("Delete all your edits and restore the starter areas and items?")) return;
    localStorage.removeItem(KEY);
    db = clone(DEFAULTS);
    save();
    closeModal();
    if (openCatId) closeDrawer();
    renderAll();
    toast("Reset to defaults");
  });
  danger.appendChild(reset);
  box.appendChild(danger);

  const foot = el("div", "m-foot");
  foot.appendChild(el("div", "spacer"));
  const done = btn("Close", "primary");
  done.addEventListener("click", closeModal);
  foot.appendChild(done);
  box.appendChild(foot);

  openModal(box, "#d8c8a4", true);
}

function exportData() {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "today-backup-" + TODAY() + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  toast("Backup downloaded");
}

function importFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const next = normalize(JSON.parse(String(reader.result)));
      if (!confirm("Replace everything with this backup? (" + next.categories.length + " areas)")) return;
      db = next;
      save();
      closeModal();
      if (openCatId) closeDrawer();
      renderAll();
      toast("Backup imported");
    } catch (e) {
      toast("That file is not a valid backup");
    }
  };
  reader.readAsText(file);
}

async function copyAddress() {
  const pageUrl = location.href.split("#")[0];
  try {
    await navigator.clipboard.writeText(pageUrl);
    toast("Address copied");
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = pageUrl;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast("Address copied"); }
    catch (err) { toast("Copy failed — select the address manually"); }
    ta.remove();
  }
}

function openHelp() {
  const box = el("div");
  box.appendChild(modalHead("Make this your start page", "Browser settings can point your homepage or startup page here.", "#d8c8a4"));

  const urlRow = el("div", "urlbox");
  const url = el("input");
  url.type = "text";
  url.readOnly = true;
  url.value = location.href.split("#")[0];
  url.setAttribute("aria-label", "This page's address");
  urlRow.appendChild(url);
  const copy = btn("Copy", "ghost sm");
  copy.addEventListener("click", copyAddress);
  urlRow.appendChild(copy);
  box.appendChild(urlRow);

  const steps = el("div", "help-steps");
  const add = (title, html) => {
    const d = document.createElement("details");
    const s = document.createElement("summary");
    s.textContent = title;
    d.appendChild(s);
    const p = document.createElement("p");
    p.innerHTML = html;
    d.appendChild(p);
    steps.appendChild(d);
  };
  add("Chrome", "Settings → <b>On startup</b> → Open a specific page → add this address. For the Home button: <b>Appearance</b> → Show Home button → enter the address. Chrome does not allow changing the New Tab page from settings alone — use a new-tab redirect extension and allow it access to file URLs if you want every new tab to land here.");
  add("Edge", "Settings → <b>Start, home, and new tabs</b> → set “When Edge starts” and “Open these pages” to this address.");
  add("Firefox", "Settings → <b>Home</b> → Homepage and new windows → Custom URLs. Then set <b>New tabs</b> → Homepage. Firefox supports this natively.");
  add("Safari", "Settings → <b>General</b> → Homepage. Set “New tabs open with” → Homepage.");
  box.appendChild(steps);

  const note = el("div", "note");
  note.style.marginTop = "12px";
  note.textContent = "This page is a local file. Your data lives in this browser profile only — use Export data if you switch machines or clear site data.";
  box.appendChild(note);

  const foot = el("div", "m-foot");
  foot.appendChild(el("div", "spacer"));
  const close = btn("Got it", "primary");
  close.addEventListener("click", closeModal);
  foot.appendChild(close);
  box.appendChild(foot);

  openModal(box, "#d8c8a4", true);
}

/* =========================================================
   wiring
   ========================================================= */
function renderAll() {
  renderHeader();
  renderReminders();
  renderGrid();
  if (openCatId) renderDrawer();
}

intentionInput.addEventListener("change", () => {
  db.intention = intentionInput.value.slice(0, 160);
  save();
});
intentionInput.addEventListener("keydown", e => {
  if (e.key === "Enter") intentionInput.blur();
});

$("#btnSettings").addEventListener("click", openSettings);
$("#btnHelp").addEventListener("click", openHelp);
$("#footHelp").addEventListener("click", openHelp);
$("#footExport").addEventListener("click", exportData);

scrim.addEventListener("click", closeDrawer);
$("#dAdd .bi").innerHTML = icon("plus", 15);
$("#dClose").addEventListener("click", closeDrawer);
$("#dAdd").addEventListener("click", () => { if (openCatId) openItemModal(openCatId); });
$("#dCatEdit").addEventListener("click", () => { if (openCatId) openCategoryModal(openCatId); });
$("#dDelete").addEventListener("click", () => { const cat = currentCat(); if (cat) deleteCategory(cat); });
$("#addArea").addEventListener("click", () => openCategoryModal(null));
$("#dReset").addEventListener("click", () => {
  const cat = currentCat();
  if (!cat) return;
  if (cat.mode === "task") {
    const n = cat.items.filter(i => isDone(i, cat)).length;
    if (!n) { toast("Nothing completed yet"); return; }
    if (!confirm("Remove " + n + " completed task" + (n > 1 ? "s" : "") + "?")) return;
    cat.items = cat.items.filter(i => !isDone(i, cat));
  } else {
    cat.items.forEach(i => { i.doneOn = null; });
  }
  save();
  renderAll();
  toast("Reset");
});

document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (modalWrap.classList.contains("show")) closeModal();
  else if (openCatId) closeDrawer();
});

/* clock + day rollover */
function tick() {
  const now = new Date();
  $("#clock").textContent = pad(now.getHours()) + ":" + pad(now.getMinutes());
  const d = localDate(now);
  if (d !== lastDay) {
    lastDay = d;
    renderAll();
  }
}

/* =========================================================
   security feed — BleepingComputer, last 3 days
   ========================================================= */
const FEED = {
  url: "https://www.bleepingcomputer.com/feed/",
  site: "https://www.bleepingcomputer.com/",
  key: "today.feed.v1",
  maxAge: 3 * 24 * 60 * 60 * 1000,   // show only the last 3 days
  refreshAfter: 60 * 60 * 1000,      // at most once an hour
  count: 100,                        // posts to request from the proxy
  limit: 80                          // hard cap after the 3-day filter
};

const feedEls = {
  list: $("#newsList"),
  status: $("#newsStatus"),
  meta: $("#newsMeta"),
  refresh: $("#newsRefresh")
};
let feedBusy = false;

function readFeedCache() {
  try {
    const d = JSON.parse(localStorage.getItem(FEED.key) || "null");
    return d && Array.isArray(d.items) ? d : null;
  } catch (e) { return null; }
}
function writeFeedCache(data) {
  try { localStorage.setItem(FEED.key, JSON.stringify(data)); } catch (e) {}
}

function stripHtml(s) {
  if (!s) return "";
  const d = new DOMParser().parseFromString(String(s), "text/html");
  return (d.body.textContent || "").replace(/\s+/g, " ").trim();
}

function parseWhen(v) {
  if (!v) return null;
  let s = String(v).trim();
  // rss2json renders RFC-822 dates as "YYYY-MM-DD HH:mm:ss" in UTC, with no zone.
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s)) s = s.replace(" ", "T") + "Z";
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

function normItems(raw) {
  const seen = new Set();
  const out = [];
  for (const it of raw) {
    const url = String(it.url || it.link || "").trim();
    const title = stripHtml(it.title || "");
    const when = parseWhen(it.publishedAt || it.pubDate || it.published || it.updated);
    // Trust only web links from the feed: never javascript:, file:, data:, etc.
    if (!/^https?:\/\//i.test(url) || !title || !when || seen.has(url)) continue;
    seen.add(url);
    out.push({
      title,
      url,
      at: when.getTime(),
      tag: String(it.tag || "").trim().slice(0, 24)
    });
  }
  return out.sort((a, b) => b.at - a.at).slice(0, 120);
}

function parseRss2Json(json) {
  if (!json || json.status !== "ok" || !Array.isArray(json.items)) return [];
  return normItems(json.items.map(i => ({ ...i, tag: (i.categories && i.categories[0]) || "" })));
}

function parseXml(xml) {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  const nodes = Array.from(doc.getElementsByTagName("*"))
    .filter(n => n.localName === "item" || n.localName === "entry");
  const pick = (n, name) => {
    const c = Array.from(n.children).find(x => x.localName === name);
    return c ? c.textContent : "";
  };
  const linkOf = n => {
    const c = Array.from(n.children).find(x => x.localName === "link");
    return c ? (c.getAttribute("href") || c.textContent) : "";
  };
  return normItems(nodes.map(n => ({
    title: pick(n, "title"),
    link: linkOf(n),
    pubDate: pick(n, "pubDate") || pick(n, "published") || pick(n, "updated"),
    tag: pick(n, "category")
  })));
}

async function fetchWithTimeout(url, as) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const r = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    return as === "json" ? r.json() : r.text();
  } finally { clearTimeout(timer); }
}

// Cross-origin: the browser can't read the feed directly, so a public read-only
// proxy normalises it to JSON (fallback: a raw-text proxy parsed locally).
async function fetchFeed() {
  const u = encodeURIComponent(FEED.url);
  const attempts = [
    () => fetchWithTimeout("https://api.rss2json.com/v1/api.json?rss_url=" + u + "&count=" + FEED.count, "json").then(parseRss2Json),
    () => fetchWithTimeout("https://api.allorigins.win/raw?url=" + u, "text").then(parseXml)
  ];
  for (const attempt of attempts) {
    try {
      const items = await attempt();
      if (items.length) return items;
    } catch (e) { /* try the next source */ }
  }
  throw new Error("feed unavailable");
}

function ago(ts) {
  const diff = Math.max(0, Date.now() - ts);
  if (diff < 60 * 1000) return "just now";
  const m = Math.floor(diff / 60000);
  if (m < 60) return m + "m ago";
  const h = Math.floor(m / 60);
  if (h < 24) return h + "h ago";
  return Math.floor(h / 24) + "d ago";
}

function renderFeed(cache, state) {
  const list = feedEls.list;
  if (!list) return;
  list.innerHTML = "";

  const items = cache
    ? cache.items.filter(i => Date.now() - i.at <= FEED.maxAge).slice(0, FEED.limit)
    : [];

  if (!items.length) {
    const empty = el("div", "news-empty");
    empty.textContent = !cache
      ? (state === "error" ? "Couldn't load the feed." : "Loading headlines…")
      : "Nothing in the last 3 days.";
    list.appendChild(empty);
    if (!cache && state === "error") {
      const a = el("a", "news-item");
      a.href = FEED.site;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.appendChild(el("span", "news-item-title", "Open BleepingComputer →"));
      list.appendChild(a);
    }
  } else {
    items.forEach(it => {
      const a = el("a", "news-item");
      a.href = it.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.appendChild(el("span", "news-item-title", it.title));
      const meta = el("span", "news-item-meta");
      meta.appendChild(el("span", "news-time", ago(it.at)));
      if (it.tag) meta.appendChild(el("span", "news-tag", it.tag));
      a.appendChild(meta);
      list.appendChild(a);
    });
  }

  if (feedEls.status) {
    feedEls.status.textContent = state === "loading" ? "updating" : "";
    feedEls.status.classList.toggle("on", state === "loading");
  }
  if (feedEls.meta) {
    feedEls.meta.textContent = !cache ? "—"
      : state === "error" ? "offline · " + ago(cache.at)
      : "updated " + ago(cache.at);
  }
  if (feedEls.refresh) {
    feedEls.refresh.disabled = feedBusy;
    feedEls.refresh.classList.toggle("spin", state === "loading");
  }
}

async function loadFeed(force) {
  if (feedBusy) return;
  const cache = readFeedCache();
  renderFeed(cache, "idle");

  const stale = !cache || Date.now() - cache.at > FEED.refreshAfter;
  if (!stale && !force) return;

  feedBusy = true;
  if (feedEls.refresh) feedEls.refresh.disabled = true;
  renderFeed(cache, "loading");
  try {
    const items = await fetchFeed();
    const fresh = { at: Date.now(), items };
    writeFeedCache(fresh);
    renderFeed(fresh, "idle");
  } catch (e) {
    renderFeed(cache, "error");
  } finally {
    feedBusy = false;
    if (feedEls.refresh) feedEls.refresh.disabled = false;
  }
}

if (feedEls.refresh) feedEls.refresh.addEventListener("click", () => loadFeed(true));

// No timer: check freshness only when the page is loaded or brought back to front.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  const cache = readFeedCache();
  if (!cache || Date.now() - cache.at > FEED.refreshAfter) loadFeed(false);
});

loadFeed(false);

/* first paint */
renderAll();
tick();
setInterval(tick, 1000);

if (location.hash) {
  const id = decodeURIComponent(location.hash.slice(1));
  if (catById(id)) setTimeout(() => openDrawer(id), 60);
}
})();
