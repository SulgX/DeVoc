const FSRS_W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const FSRS_FACTOR = 19 / 81;
const FSRS_DECAY = -0.5;
const FSRS_RETENTION = 0.9;
const FSRS_MAX_I = 36500;
const FSRS_XP_LEVELS = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 6000];
const FSRS_XP_TABLE = { quizCorrect: 2, reviewCard: 1, convComplete: 15, writingCorrect: 3, storyComplete: 10, speedCorrect: 1, speedBonus: 1, streakDay: 20, questComplete: 5, plantWord: 2, lessonComplete: 5, prodCorrect: 3 };
const FSRS_GEM_TABLE = { lessonComplete: 5, streakDay: 2, record: 20, badge: 10, questComplete: 5 };
const FSRS_QUESTS = [
  { id: "qReview20", fa: "۲۰ کارت مرور کن", en: "Review 20 cards", target: 20 },
  { id: "qNew5", fa: "۵ کلمه جدید یاد بگیر", en: "Learn 5 new words", target: 5 },
  { id: "qConv1", fa: "۱ مکالمه کامل کن", en: "Finish 1 conversation", target: 1 },
  { id: "qQuizPerfect", fa: "یک آزمون بدون اشتباه بده", en: "Finish a quiz without a mistake", target: 1 },
  { id: "qDict10", fa: "۱۰ دیکته درست بنویس", en: "Write 10 correct dictations", target: 10 },
  { id: "qWrite5", fa: "۵ جمله درست بنویس", en: "Write 5 correct sentences", target: 5 },
  { id: "qStory1", fa: "۱ داستان کامل کن", en: "Finish 1 story", target: 1 },
  { id: "qFlash10", fa: "۱۰ فلش‌کارت بلد باش", en: "Know 10 flashcards", target: 10 },
  { id: "qSpeed1", fa: "۱ دور مرور سرعتی بازی کن", en: "Play 1 speed review round", target: 1 },
  { id: "qGrammar1", fa: "۱ آزمون گرامر بده", en: "Finish 1 grammar quiz", target: 1 },
  { id: "qGoal", fa: "هدف روزانه را کامل کن", en: "Reach your daily goal", target: 1 },
  { id: "qHard5", fa: "۵ کلمه دشوار مرور کن", en: "Review 5 difficult words", target: 5 }
];
function fsrsToday() { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
function fsrsDayNum(dateStr) {
  const t = new Date(String(dateStr || "") + "T12:00:00").getTime();
  return isNaN(t) ? fsrsToday() : Math.floor(t / 86400000);
}
function fsrsDateStr(dayNum) {
  const d = new Date(dayNum * 86400000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}
function fsrsClampGrade(g) {
  const n = parseInt(g, 10);
  if (isNaN(n)) return 3;
  return Math.min(4, Math.max(1, n));
}
function retrievability(tDays, S) {
  if (!S || S <= 0) return 0;
  const t = Math.max(0, tDays || 0);
  return Math.pow(1 + FSRS_FACTOR * t / S, FSRS_DECAY);
}
function nextInterval(S) {
  let I = (S / FSRS_FACTOR) * (Math.pow(FSRS_RETENTION, 1 / FSRS_DECAY) - 1);
  I = Math.max(1, Math.round(I));
  if (I > 2.5) I = Math.round(I * (1 + (Math.random() * 0.2 - 0.1)));
  return Math.min(I, FSRS_MAX_I);
}
function initialState(grade, today) {
  const g = fsrsClampGrade(grade);
  const now = (typeof today === "number") ? today : fsrsToday();
  const s0 = FSRS_W[g - 1];
  return {
    d: Math.min(10, Math.max(1, FSRS_W[4] - (g - 3) * FSRS_W[5])),
    s: s0,
    due: now + nextInterval(s0),
    r: 0,
    l: 0,
    m: 1,
    last: now,
    p: 0,
    ld: []
  };
}
function review(state, grade, daysSinceReview, today) {
  const g = fsrsClampGrade(grade);
  const now = (typeof today === "number") ? today : fsrsToday();
  const t = Math.max(0, daysSinceReview || 0);
  const R = retrievability(t, state.s);
  const oldD = state.d;
  let S;
  if (g === 1) {
    S = FSRS_W[11] * Math.pow(oldD, -FSRS_W[12]) * (Math.pow(state.s + 1, FSRS_W[13]) - 1) * Math.exp(FSRS_W[14] * (1 - R));
    S = Math.min(state.s, S);
  } else {
    let inc = Math.exp(FSRS_W[8]) * (11 - oldD) * Math.pow(state.s, -FSRS_W[9]) * (Math.exp(FSRS_W[10] * (1 - R)) - 1);
    if (g === 2) inc *= FSRS_W[15];
    if (g === 4) inc *= FSRS_W[16];
    S = state.s * (inc + 1);
  }
  S = Math.max(0.1, S);
  let D = FSRS_W[7] * FSRS_W[4] + (1 - FSRS_W[7]) * (oldD - FSRS_W[6] * (g - 3));
  D = Math.min(10, Math.max(1, D));
  const ld = Array.isArray(state.ld) ? state.ld.slice() : [];
  if (g === 1) {
    ld.push(now);
    while (ld.length > 0 && ld[0] < now - 30) ld.shift();
    while (ld.length > 12) ld.shift();
  }
  return {
    d: D,
    s: S,
    due: now + nextInterval(S),
    r: state.r + (g > 1 ? 1 : 0),
    l: state.l + (g === 1 ? 1 : 0),
    m: 2,
    last: now,
    p: state.p || 0,
    ld: ld
  };
}
function fsrsModeCount(p) {
  let n = 0;
  let v = p || 0;
  while (v > 0) { n += v & 1; v = v >> 1; }
  return n;
}
function masteryOf(rec, today) {
  if (!rec) return 0;
  const now = (typeof today === "number") ? today : fsrsToday();
  const R = retrievability(now - (rec.last || 0), rec.s);
  const reps = Math.min(rec.r || 0, 5) / 5;
  const modes = fsrsModeCount(rec.p) / 4;
  return Math.round(100 * (0.5 * R + 0.3 * reps + 0.2 * modes));
}
function isDifficult(rec, today) {
  if (!rec) return false;
  if ((rec.d || 0) >= 7) return true;
  const now = (typeof today === "number") ? today : fsrsToday();
  const recent = (Array.isArray(rec.ld) ? rec.ld : []).filter(x => x >= now - 7);
  return recent.length >= 2;
}
function buildDailyQueue(state, today, flaggedKeys) {
  const now = (typeof today === "number") ? today : fsrsToday();
  const flaggedSet = new Set(Array.isArray(flaggedKeys) ? flaggedKeys : []);
  const out = [];
  const seen = new Set();
  Object.keys(state || {}).forEach(k => {
    const rec = state[k];
    if (!rec || typeof rec.s !== "number") return;
    const t = now - (rec.last || 0);
    const R = retrievability(t, rec.s);
    const isFlag = flaggedSet.has(k);
    if (isFlag || rec.due <= now || R < 0.8) out.push({ key: k, rec: rec, r: R, flagged: isFlag });
    seen.add(k);
  });
  flaggedSet.forEach(k => {
    if (seen.has(k)) return;
    out.push({ key: k, rec: null, r: 0, flagged: true });
  });
  out.sort((a, b) => ((a.flagged ? 0 : 1) - (b.flagged ? 0 : 1)) || (a.r - b.r) || ((a.rec ? a.rec.due : 0) - (b.rec ? b.rec.due : 0)));
  return out.slice(0, 50);
}
function buildDailyPlan(state, today, opts) {
  const now = (typeof today === "number") ? today : fsrsToday();
  const o = opts || {};
  let due = 0;
  let hard = 0;
  Object.keys(state || {}).forEach(k => {
    const rec = state[k];
    if (!rec || typeof rec.s !== "number") return;
    if (rec.due <= now) due++;
    if (isDifficult(rec, now)) hard++;
  });
  let newCount = Math.max(0, (parseInt(o.newGoal || 10, 10) || 0) - (parseInt(o.learnedToday || 0, 10) || 0));
  const quizMin = o.quizAvailable === false ? 0 : 3;
  const convMin = o.convAvailable === false ? 0 : 4;
  let minutes = Math.round((due * 20 + newCount * 45) / 60) + quizMin + convMin;
  while (minutes > 30 && newCount > 0) {
    newCount--;
    minutes = Math.round((due * 20 + newCount * 45) / 60) + quizMin + convMin;
  }
  return { due: due, hard: hard, newCount: newCount, quiz: quizMin > 0, conv: convMin > 0, minutes: minutes };
}
function forecast(state, today) {
  const now = (typeof today === "number") ? today : fsrsToday();
  const keys = Object.keys(state || {});
  let sumR = 0;
  let n = 0;
  let tomorrow = 0;
  keys.forEach(k => {
    const rec = state[k];
    if (!rec || typeof rec.s !== "number") return;
    sumR += retrievability(now - (rec.last || 0), rec.s);
    n++;
    if (rec.due === now + 1) tomorrow++;
  });
  return {
    retention: n > 0 ? Math.round((sumR / n) * 100) : 0,
    tomorrowCount: tomorrow,
    tomorrowMinutes: Math.round(tomorrow * 20 / 60)
  };
}
function daysToFinish(remaining, perDay) {
  const r = Math.max(0, parseInt(remaining || 0, 10) || 0);
  const p = Math.max(1, parseInt(perDay || 1, 10) || 1);
  return Math.ceil(r / p);
}
function awardXp(action) {
  const xp = FSRS_XP_TABLE[action] || 0;
  const gems = FSRS_GEM_TABLE[action] || 0;
  return { xp: xp, gems: gems };
}
function xpLevel(total) {
  const t = Math.max(0, parseInt(total || 0, 10) || 0);
  let level = 1;
  for (let i = 0; i < FSRS_XP_LEVELS.length; i++) {
    if (t >= FSRS_XP_LEVELS[i]) level = i + 1;
  }
  const cur = FSRS_XP_LEVELS[level - 1];
  const next = level < FSRS_XP_LEVELS.length ? FSRS_XP_LEVELS[level] : null;
  const pct = next === null ? 100 : Math.min(100, Math.round(((t - cur) / (next - cur)) * 100));
  return { level: level, cur: cur, next: next, pct: pct, toNext: next === null ? 0 : next - t };
}
function dailyQuests(dateStr) {
  const seedStr = String(dateStr || "").replace(/-/g, "");
  let seed = parseInt(seedStr, 10) || 0;
  if (!seed) seed = 20261122;
  const idx = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  for (let i = idx.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const j = seed % (i + 1);
    const tmp = idx[i];
    idx[i] = idx[j];
    idx[j] = tmp;
  }
  return idx.slice(0, 3).map(i => {
    const q = FSRS_QUESTS[i];
    return { id: q.id, fa: q.fa, en: q.en, target: q.target, xp: 5, gems: 5 };
  });
}
window.FSRS = {
  W: FSRS_W,
  FACTOR: FSRS_FACTOR,
  DECAY: FSRS_DECAY,
  RETENTION: FSRS_RETENTION,
  MAX_I: FSRS_MAX_I,
  XP_LEVELS: FSRS_XP_LEVELS,
  XP_TABLE: FSRS_XP_TABLE,
  GEM_TABLE: FSRS_GEM_TABLE,
  QUESTS: FSRS_QUESTS,
  today: fsrsToday,
  dayNum: fsrsDayNum,
  dateStr: fsrsDateStr,
  retrievability: retrievability,
  nextInterval: nextInterval,
  initialState: initialState,
  review: review,
  masteryOf: masteryOf,
  isDifficult: isDifficult,
  buildDailyQueue: buildDailyQueue,
  buildDailyPlan: buildDailyPlan,
  forecast: forecast,
  daysToFinish: daysToFinish,
  awardXp: awardXp,
  xpLevel: xpLevel,
  dailyQuests: dailyQuests
};
