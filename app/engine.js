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
const CURRICULUM_GRAMMAR_DOSES = [
  ["g01", 1], ["g05", 1], ["g02", 1], ["g30", 1], ["g27", 1], ["g28", 1], ["g06", 1], ["g03", 1], ["g04", 1], ["g11", 1], ["g20", 1], ["g31", 1], ["g37", 1], ["g10", 1], ["g03", 1], ["g07", 1], ["g12", 1],
  ["g13", 2], ["g18", 2], ["g08", 2], ["g03", 2], ["g11", 2], ["g20", 2], ["g04", 2], ["g12", 2], ["g22", 2], ["g25", 2], ["g32", 2], ["g29", 2],
  ["g10", 3], ["g14", 3], ["g17", 3], ["g29", 3], ["g22", 3], ["g04", 3], ["g12", 3], ["g18", 3], ["g19", 3], ["g25", 3], ["g16", 3],
  ["g15", 4], ["g15", 4], ["g23", 4], ["g23", 4], ["g22", 4], ["g28", 4], ["g24", 4], ["g21", 4], ["g39", 4], ["g11", 4],
  ["g09", 5], ["g03", 5], ["g25", 5], ["g19", 5], ["g24", 5], ["g02", 5], ["g18", 5], ["g22", 5], ["g29", 5], ["g16", 5],
  ["g21", 6], ["g33", 6], ["g38", 6], ["g04", 6], ["g10", 6], ["g11", 6], ["g23", 6], ["g24", 6], ["g25", 6], ["g22", 6], ["g28", 6],
  ["g16", 7], ["g16", 7], ["g16", 7], ["g35", 7], ["g35", 7], ["g21", 7], ["g21", 7], ["g27", 7], ["g27", 7], ["g25", 7], ["g25", 7], ["g12", 7], ["g12", 7],
  ["g26", 8], ["g26", 8], ["g26", 8], ["g31", 8], ["g31", 8], ["g32", 8], ["g32", 8], ["g19", 8], ["g19", 8], ["g13", 8], ["g13", 8],
  ["g34", 9], ["g34", 9], ["g36", 9], ["g36", 9], ["g33", 9], ["g33", 9], ["g35", 9], ["g35", 9], ["g16", 9], ["g16", 9],
  ["g37", 10], ["g37", 10], ["g37", 10], ["g39", 10], ["g39", 10], ["g39", 10], ["g40", 10], ["g40", 10], ["g40", 10], ["g27", 10], ["g27", 10], ["g27", 10]
];
const CURRICULUM_CASE_ORDER = [
  { kase: "nominativ", chapter: "g06", sublevel: 1 },
  { kase: "akkusativ", chapter: "g07", sublevel: 1 },
  { kase: "dativ", chapter: "g08", sublevel: 2 },
  { kase: "genitiv", chapter: "g09", sublevel: 5 }
];
const CURRICULUM_WORD_CORE_ORDER = ["greeting", "personal", "number", "family", "color", "food", "home", "place", "time", "profession", "clothing", "body", "transport", "school", "restaurant", "shopping", "question", "verb", "adjective", "preposition", "general", "hobby", "nature", "leisure", "work", "housing", "travel", "health", "education", "society", "relationships", "media", "technology", "environment"];
function curriculumDoses() {
  const counts = {};
  CURRICULUM_GRAMMAR_DOSES.forEach(d => { counts[d[0]] = (counts[d[0]] || 0) + 1; });
  const seen = {};
  return CURRICULUM_GRAMMAR_DOSES.map((d, i) => {
    seen[d[0]] = (seen[d[0]] || 0) + 1;
    return { id: d[0] + "-dose" + seen[d[0]], chapter: d[0], sublevel: d[1], dose: seen[d[0]], doses: counts[d[0]], index: i };
  });
}
window.CURRICULUM = {
  grammarDoses: CURRICULUM_GRAMMAR_DOSES,
  caseOrder: CURRICULUM_CASE_ORDER,
  wordCoreOrder: CURRICULUM_WORD_CORE_ORDER,
  doses: curriculumDoses
};
if (window.FSRS) window.FSRS.curriculum = window.CURRICULUM;
const CURRICULUM_PATH_SECTIONS = [
  { sublevel: 1, code: "A1.1", band: "a1", weight: 1 },
  { sublevel: 2, code: "A1.2", band: "a1", weight: 1 },
  { sublevel: 3, code: "A2.1", band: "a2", weight: 1.5 },
  { sublevel: 4, code: "A2.2", band: "a2", weight: 1.5 },
  { sublevel: 5, code: "B1.1", band: "b1", weight: 2 },
  { sublevel: 6, code: "B1.2", band: "b1", weight: 2 },
  { sublevel: 7, code: "B2.1", band: "b2", weight: 2.5 },
  { sublevel: 8, code: "B2.2", band: "b2", weight: 2.5 },
  { sublevel: 9, code: "C1.1", band: "c1", weight: 3 },
  { sublevel: 10, code: "C1.2", band: "c1", weight: 3 }
];
const CURRICULUM_PATH_SECTION_UNITS = [17, 12, 11, 10, 10, 11, 13, 11, 10, 12];
const CURRICULUM_PATH_NODE_TYPES = ["words", "grammar", "conv", "matching", "flash", "reading", "writing", "speaking", "review", "exam"];
const CURRICULUM_PATH_XP = { words: 10, grammar: 10, conv: 15, matching: 10, flash: 10, reading: 10, dictation: 10, writing: 10, speaking: 10, listening: 10, cases: 15, review: 10, exam: 20, sectionExam: 50 };
function curriculumPathUnits() {
  const doses = curriculumDoses();
  const units = [];
  CURRICULUM_PATH_SECTIONS.forEach(sec => {
    const secDoses = doses.filter(d => d.sublevel === sec.sublevel);
    const unitCount = CURRICULUM_PATH_SECTION_UNITS[sec.sublevel - 1] || secDoses.length;
    for (let k = 0; k < unitCount; k++) {
      const dose = secDoses[Math.min(k, secDoses.length - 1)];
      units.push({ index: units.length, section: sec.sublevel, code: sec.code, band: sec.band, weight: sec.weight, unitInSection: k, unitsInSection: unitCount, dose: dose, final: k === unitCount - 1 });
    }
  });
  return units;
}
const CURRICULUM_LESSON_NAMES = [
  ["سلام و احوال‌پرسی و مشخصات شخصی", "Greetings and Personal details"], ["خانواده", "Family"], ["غذا و نوشیدنی", "Food and drink"],
  ["خانه و وسایل آن", "Home and household"], ["مکان‌ها و جهت‌ها", "Places and directions"], ["زمان و روزمره", "Time and daily life"],
  ["زمان و روزمره و شغل‌ها", "Time and daily life and Professions"], ["بدن و سلامت و لباس", "Body and health and Clothing"], ["حمل‌ونقل و مدرسه و آموزش", "Transport and School and education"],
  ["فعل‌های کاربردی – بخش اول", "Useful verbs – part 1"], ["فعل‌های کاربردی – بخش دوم", "Useful verbs – part 2"], ["فعل‌های کاربردی – بخش سوم", "Useful verbs – part 3"],
  ["صفت‌ها و توصیف", "Adjectives and description"], ["حروف اضافه", "Prepositions"], ["واژگان عمومی پیشرفته – بخش اول", "Advanced general vocabulary – part 1"],
  ["واژگان عمومی پیشرفته – بخش دوم", "Advanced general vocabulary – part 2"], ["طبیعت و سرگرمی‌ها", "Nature and Hobbies"], ["اعداد", "Numbers"],
  ["غذا و نوشیدنی – بخش اول", "Food and drink – part 1"], ["غذا و نوشیدنی – بخش دوم", "Food and drink – part 2"], ["غذا و نوشیدنی – بخش سوم", "Food and drink – part 3"],
  ["زمان و روزمره", "Time and daily life"], ["فعل‌های کاربردی", "Useful verbs"], ["واژگان عمومی پیشرفته و حروف اضافه", "Advanced general vocabulary and Prepositions"],
  ["واژگان عمومی پیشرفته – بخش اول", "Advanced general vocabulary – part 1"], ["واژگان عمومی پیشرفته – بخش دوم", "Advanced general vocabulary – part 2"], ["طبیعت و اوقات فراغت", "Nature and Leisure"],
  ["کار و محل کار", "Work and workplace"], ["ریاضیات و جامعه", "Mathematics and Society"], ["فعل‌های کاربردی", "Useful verbs"],
  ["فعل‌های کاربردی و واژگان عمومی پیشرفته", "Useful verbs and Advanced general vocabulary"], ["واژگان عمومی پیشرفته – بخش اول", "Advanced general vocabulary – part 1"], ["واژگان عمومی پیشرفته – بخش دوم", "Advanced general vocabulary – part 2"],
  ["کار و محل کار و واژگان عمومی پیشرفته", "Work and workplace and Advanced general vocabulary"], ["مسکن و کار و محل کار", "Housing and Work and workplace"], ["سفر و سلامت", "Travel and Health"],
  ["آموزش و سلامت", "Education and Health"], ["جامعه و روابط انسانی", "Society and Relationships"], ["روابط انسانی و رسانه", "Relationships and Media"],
  ["محیط زیست", "Environment"], ["شخصیت و احساسات پیشرفته", "Personality and Advanced feelings"], ["سرگرمی و فرهنگ و ورزش و تناسب اندام", "Entertainment and culture and Sport and fitness"],
  ["فناوری و دیجیتال و هنر و خلاقیت", "Technology and digital life and Art and creativity"], ["پول و امور مالی و سلامت روان", "Money and finance and Mental health"], ["سیاست و حکومت و تجارت و بازرگانی", "Politics and government and Trade and commerce"],
  ["خانواده و خویشاوندی و رسانه‌های جمعی", "Family and kinship and Mass media"], ["طبیعت پیشرفته و ساختار زبان", "Advanced nature and Language structure"], ["فعل‌های کاربردی", "Useful verbs"],
  ["واژگان عمومی پیشرفته – بخش اول", "Advanced general vocabulary – part 1"], ["واژگان عمومی پیشرفته – بخش دوم", "Advanced general vocabulary – part 2"], ["تاریخ و تمدن و دین و باورها", "History and civilization and Religion and beliefs"],
  ["فلسفه", "Philosophy"], ["ادبیات و شعر و موسیقی کلاسیک", "Literature and poetry and Classical music"], ["جامعه‌شناسی و پزشکی تخصصی", "Sociology and Specialist medicine"],
  ["اصطلاحات روزمره و پزشکی تخصصی", "Everyday expressions and Specialist medicine"], ["شیمی و فیزیک و جغرافیا و ژئوپلیتیک", "Chemistry and physics and Geography and geopolitics"], ["زیست‌شناسی و ریاضیات", "Biology and Mathematics"],
  ["نظامی و دفاعی", "Military and defence"], ["واژگان عمومی پیشرفته – بخش اول", "Advanced general vocabulary – part 1"], ["واژگان عمومی پیشرفته – بخش دوم", "Advanced general vocabulary – part 2"],
  ["معماری و ساختمان‌سازی", "Architecture and construction"], ["باغبانی و گیاهان", "Gardening and plants"], ["آشپزی و شیرینی‌پزی و نوشیدنی‌ها و شراب", "Cooking and baking and Drinks and wine"],
  ["جواهرات و اکسسوری و مد و زیبایی", "Jewellery and accessories and Fashion and beauty"], ["سینما و صنعت فیلم و رقص و هنرهای نمایشی", "Cinema and film and Dance and performing arts"], ["ابزار و مصالح ساختمانی و صنایع دستی و کارهای دستی", "Tools and building materials and Crafts and handiwork"],
  ["بیمه و بانکداری و املاک و مستغلات", "Insurance and banking and Real estate"], ["گردشگری و مهمان‌پذیری و حیوانات خانگی", "Tourism and hospitality and Pets"], ["ساختار زبان", "Language structure"],
  ["واژگان عمومی پیشرفته – بخش اول", "Advanced general vocabulary – part 1"], ["واژگان عمومی پیشرفته – بخش دوم", "Advanced general vocabulary – part 2"], ["تحصیلات عالی و دانشگاه", "Higher education and university"],
  ["اینترنت و شبکه‌های اجتماعی و حیوانات وحشی", "Internet and social networks and Wild animals"], ["گیاهان و باغبانی پیشرفته و آب‌وهوا و بلایای طبیعی", "Advanced plants and gardening and Weather and natural disasters"], ["جرم و مجازات و آتش‌نشانی و امداد", "Crime and punishment and Fire service and rescue"],
  ["ورزش‌های انفرادی و بازی‌ها و اسباب‌بازی", "Individual sports and Games and toys"], ["عکاسی و فیلم‌برداری و کتاب و نشر", "Photography and filming and Books and publishing"], ["خودرو و مکانیک و قطار و حمل‌ونقل عمومی", "Cars and mechanics and Trains and public transport"],
  ["آرایشگاه و زیبایی و خیاطی و مد", "Hairdressing and beauty and Tailoring and fashion"], ["باغ وحش و باغ گیاه‌شناسی و مبلمان و دکوراسیون", "Zoos and botanical gardens and Furniture and decoration"], ["ساختار زبان", "Language structure"],
  ["فعل‌های کاربردی", "Useful verbs"], ["واژگان عمومی پیشرفته – بخش اول", "Advanced general vocabulary – part 1"], ["واژگان عمومی پیشرفته – بخش دوم", "Advanced general vocabulary – part 2"],
  ["هوانوردی و فرودگاه و کشتیرانی و بندر", "Aviation and airports and Shipping and ports"], ["تغذیه و رژیم غذایی و بازیافت و مدیریت پسماند", "Nutrition and diet and Recycling and waste"], ["جنگلداری و ماهیگیری و زنبورداری و لبنیات", "Forestry and fishing and Beekeeping and dairy"],
  ["علوم اعصاب و قهوه، چای و تخمیر", "Neuroscience and Coffee, tea and fermentation"], ["انسان‌شناسی", "Anthropology"], ["مدیریت و رهبری و سلامتی و طب مکمل", "Management and leadership and Health and complementary medicine"],
  ["هوش مصنوعی و فناوری نوین و سلامت عمومی و همه‌گیری", "AI and new technology and Public health and epidemics"], ["فعل‌های کاربردی – بخش اول", "Useful verbs – part 1"], ["فعل‌های کاربردی – بخش دوم", "Useful verbs – part 2"],
  ["صفت‌ها و توصیف و فعل‌های کاربردی", "Adjectives and description and Useful verbs"], ["واژگان عمومی پیشرفته", "Advanced general vocabulary"], ["موسیقی و سازها و اپرا و تئاتر موزیکال", "Music and instruments and Opera and musical theatre"],
  ["جادو و شعبده‌بازی و هنرهای نمایشی و سیرک", "Magic and conjuring and Performing arts and circus"], ["زیبایی‌شناسی و فلسفه هنر و اخلاق و فلسفه اخلاق", "Aesthetics and philosophy of art and Ethics and moral philosophy"], ["اسطوره‌شناسی", "Mythology"],
  ["حراجی و عتیقه‌جات", "Auctions and antiques"], ["فلسفه", "Philosophy"], ["فعل‌های کاربردی", "Useful verbs"],
  ["صفت‌ها و توصیف و فعل‌های کاربردی", "Adjectives and description and Useful verbs"], ["واژگان عمومی پیشرفته و صفت‌ها و توصیف", "Advanced general vocabulary and Adjectives and description"], ["واژگان عمومی پیشرفته", "Advanced general vocabulary"],
  ["علوم اقلیمی و سیاست اقلیم و دیپلماسی و روابط بین‌الملل", "Climate science and policy and Diplomacy and international relations"], ["حقوق قرارداد و حمایت از مصرف‌کننده و بازاریابی دیجیتال و برندینگ", "Contract law and consumer protection and Digital marketing and branding"], ["حسابداری و گزارشگری مالی و مدیریت نوآوری و تحقیق و توسعه", "Accounting and financial reporting and Innovation management and R&D"],
  ["مهندسی عمران و زیرساخت و صنعت نساجی و مواد", "Civil engineering and infrastructure and Textile industry and materials"], ["مدیریت ورزش و رویدادهای ورزشی و گاسترونومی و مدیریت رستوران", "Sports and event management and Gastronomy and restaurant management"], ["روزنامه‌نگاری تخصصی و داروسازی و صنعت دارو", "Specialist journalism and Pharmacy and pharmaceuticals"],
  ["مدیریت منابع انسانی", "Human resources management"], ["فعل‌های کاربردی", "Useful verbs"], ["فعل‌های کاربردی و صفت‌ها و توصیف", "Useful verbs and Adjectives and description"],
  ["واژگان عمومی پیشرفته – بخش اول", "Advanced general vocabulary – part 1"], ["واژگان عمومی پیشرفته – بخش دوم", "Advanced general vocabulary – part 2"], ["واژگان عمومی پیشرفته – بخش سوم", "Advanced general vocabulary – part 3"]
];
window.CURRICULUM.pathSections = CURRICULUM_PATH_SECTIONS;
window.CURRICULUM.pathSectionUnits = CURRICULUM_PATH_SECTION_UNITS;
window.CURRICULUM.lessonNames = CURRICULUM_LESSON_NAMES;
window.CURRICULUM.pathNodeTypes = CURRICULUM_PATH_NODE_TYPES;
window.CURRICULUM.pathXp = CURRICULUM_PATH_XP;
window.CURRICULUM.pathUnits = curriculumPathUnits;
