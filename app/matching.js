(function () {
  "use strict";

  var MATCHING_STR = {
    fa: {
      matchingTitle: "جفت‌های هم‌معنی",
      matchingSub: "واژه آلمانی را انتخاب کن و معادل درستش را بزن.",
      matchingPoolLabel: "منبع واژه‌ها",
      matchingPoolSmart: "پیشنهادی مرور",
      matchingPoolLearned: "یادگرفته‌شده",
      matchingPoolDue: "سررسید امروز",
      matchingPoolDifficult: "دشوار",
      matchingPoolMistakes: "اشتباه‌ها",
      matchingPoolLevel: "سطح",
      matchingPoolCategory: "دسته‌بندی‌ها",
      matchingLevelPlaceholder: "انتخاب سطح",
      matchingCatsAll: "همهٔ دسته‌بندی‌ها",
      matchingCatsHint: "یک یا چند دسته را انتخاب کن؛ اگر هیچ دسته‌ای انتخاب نشود، همهٔ دسته‌های این سطح استفاده می‌شوند.",
      matchingCatsSelected: "{n} دسته انتخاب شده",
      matchingCatsWords: "{n} واژه",
      matchingRound: "دور {a} از {b}",
      matchingProgress: "{a} از {b} جفت",
      matchingPick: "یک واژه آلمانی و معادلش را انتخاب کن.",
      matchingCorrect: "درست است!",
      matchingWrong: "این جفت نیست؛ دوباره تلاش کن.",
      matchingCompleteTitle: "تمرین تمام شد!",
      matchingCompleteLine: "{a} از {b} جفت کامل شد ({p}٪).",
      matchingXpLine: "{n} امتیاز تجربه گرفتی.",
      matchingMistakesLine: "اشتباه‌های ثبت‌شده: {n}",
      matchingRestart: "تمرین دوباره",
      matchingBack: "بازگشت به مرور",
      matchingEmpty: "برای این منبع واژه کافی نیست.",
      matchingEmptySub: "سطح یا دسته‌بندی دیگری را انتخاب کن، یا اول چند واژه یاد بگیر.",
      matchingColGerman: "آلمانی",
      matchingColFa: "فارسی",
      matchingColEn: "انگلیسی",
      matchingSlow: "آهسته ۰٫۵×",
      matchingEmptySmart: "تمرین با پیشنهاد مرور",
      matchingEmptyBack: "بازگشت",
      matchingPlay: "پخش تلفظ",
      matchingSlowPlay: "پخش آهسته تلفظ"
    },
    en: {
      matchingTitle: "Tap the matching pairs",
      matchingSub: "Tap a German word, then tap its matching equivalent.",
      matchingPoolLabel: "Word source",
      matchingPoolSmart: "Review mix",
      matchingPoolLearned: "Learned",
      matchingPoolDue: "Due today",
      matchingPoolDifficult: "Difficult",
      matchingPoolMistakes: "Mistakes",
      matchingPoolLevel: "Level",
      matchingPoolCategory: "Categories",
      matchingLevelPlaceholder: "Choose a level",
      matchingCatsAll: "All categories",
      matchingCatsHint: "Pick one or several categories; with none selected, all categories in this level are used.",
      matchingCatsSelected: "{n} categories selected",
      matchingCatsWords: "{n} words",
      matchingRound: "Round {a} of {b}",
      matchingProgress: "{a} of {b} pairs",
      matchingPick: "Choose a German word and its equivalent.",
      matchingCorrect: "Correct!",
      matchingWrong: "That is not a match. Try again.",
      matchingCompleteTitle: "Practice complete!",
      matchingCompleteLine: "{a} of {b} pairs completed ({p}%).",
      matchingXpLine: "You earned {n} XP.",
      matchingMistakesLine: "Mistakes recorded: {n}",
      matchingRestart: "Practice again",
      matchingBack: "Back to review",
      matchingEmpty: "Not enough words in this source yet.",
      matchingEmptySub: "Choose another level or category, or learn a few words first.",
      matchingColGerman: "German",
      matchingColFa: "Persian",
      matchingColEn: "English",
      matchingSlow: "Slow 0.5×",
      matchingEmptySmart: "Practice with the review mix",
      matchingEmptyBack: "Back",
      matchingPlay: "Play pronunciation",
      matchingSlowPlay: "Play slow pronunciation"
    }
  };

  var ROUND_SIZE = 5;
  var SESSION_TARGET = 20;
  var FA_CHARS = /[؀-ۿ]/;

  function registerStrings() {
    if (typeof STR === "undefined" || !STR) return false;
    ["fa", "en"].forEach(function (lang) {
      if (!STR[lang]) STR[lang] = {};
      Object.keys(MATCHING_STR[lang]).forEach(function (key) {
        STR[lang][key] = MATCHING_STR[lang][key];
      });
    });
    return true;
  }

  function currentLang() {
    if (typeof settings !== "undefined" && settings && settings.lang === "en") return "en";
    return "fa";
  }

  function tr(key, vars) {
    var lang = currentLang();
    var text = null;
    if (typeof STR !== "undefined" && STR && STR[lang] && STR[lang][key]) text = STR[lang][key];
    if (!text && MATCHING_STR[lang][key]) text = MATCHING_STR[lang][key];
    if (!text && typeof t === "function") {
      try { text = t(key, vars); } catch (e) { text = null; }
    }
    if (!text) text = MATCHING_STR.fa[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        text = text.split("{" + name + "}").join(String(vars[name]));
      });
    }
    return text;
  }

  function esc(value) {
    if (typeof escapeHtml === "function") return escapeHtml(value);
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function fmtNum(n) {
    if (typeof num === "function") {
      try { return num(n); } catch (e) { return String(n); }
    }
    return String(n);
  }

  function iconHtml(name) {
    if (typeof icon === "function") {
      try { return icon(name, "nav-icon"); } catch (e) { return ""; }
    }
    return "";
  }

  function shuffle(list) {
    var out = (list || []).slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function normText(value) {
    return String(value == null ? "" : value).trim().toLowerCase().replace(/\s+/g, " ");
  }

  function equivalentFor(word, lang) {
    if (!word) return "";
    var useLang = lang === "en" || lang === "fa" ? lang : currentLang();
    return String(useLang === "en" ? (word.e || "") : (word.f || "")).trim();
  }

  function germanDisplay(word) {
    if (!word) return "";
    var article = word.a ? String(word.a).trim() : "";
    if (article) article = article.charAt(0).toUpperCase() + article.slice(1);
    return (article ? article + " " : "") + String(word.d || "");
  }

  function validWord(word, lang) {
    if (!word || !word.d) return false;
    var eq = equivalentFor(word, lang);
    if (!eq) return false;
    if (lang === "en" && FA_CHARS.test(eq)) return false;
    if (FA_CHARS.test(String(word.d))) return false;
    return true;
  }

  function derangedEquivalents(pairs) {
    var n = pairs.length;
    if (n < 2) return pairs.slice();
    for (var attempt = 0; attempt < 40; attempt++) {
      var shuffled = shuffle(pairs);
      var fixed = false;
      for (var i = 0; i < n; i++) {
        if (shuffled[i] === pairs[i]) { fixed = true; break; }
      }
      if (!fixed) return shuffled;
    }
    return pairs.map(function (pair, idx) { return pairs[(idx + 1) % n]; });
  }

  function buildRounds(words, lang, roundSize, options) {
    var useLang = lang === "en" || lang === "fa" ? lang : currentLang();
    var size = Math.max(2, Math.min(10, parseInt(roundSize, 10) || ROUND_SIZE));
    var opts = options || {};
    var seenGerman = {};
    var clean = [];
    (words || []).forEach(function (word) {
      if (!validWord(word, useLang)) return;
      var key = normText(word.d);
      if (!key || seenGerman[key]) return;
      seenGerman[key] = true;
      clean.push(word);
    });
    var ordered = opts.shuffleWords === false ? clean.slice() : shuffle(clean);
    var remaining = ordered.slice();
    var rounds = [];
    while (remaining.length > 0) {
      var pairs = [];
      var usedEq = {};
      var usedDe = {};
      var leftover = [];
      remaining.forEach(function (word) {
        var eqKey = normText(equivalentFor(word, useLang));
        var deKey = normText(word.d);
        if (pairs.length < size && !usedEq[eqKey] && !usedDe[deKey]) {
          usedEq[eqKey] = true;
          usedDe[deKey] = true;
          pairs.push({
            key: String(word.d),
            german: String(word.d),
            display: germanDisplay(word),
            equivalent: equivalentFor(word, useLang),
            word: word
          });
        } else {
          leftover.push(word);
        }
      });
      if (pairs.length === 0) break;
      rounds.push({ pairs: pairs, equivalents: derangedEquivalents(pairs) });
      remaining = leftover;
    }
    if (rounds.length > 1) {
      var last = rounds[rounds.length - 1];
      var prev = rounds[rounds.length - 2];
      if (last.pairs.length === 1 && prev.pairs.length >= 3) {
        for (var i = prev.pairs.length - 1; i >= 0; i--) {
          var candidate = prev.pairs[i];
          if (normText(candidate.equivalent) !== normText(last.pairs[0].equivalent) &&
              normText(candidate.german) !== normText(last.pairs[0].german)) {
            prev.pairs.splice(i, 1);
            last.pairs.push(candidate);
            prev.equivalents = derangedEquivalents(prev.pairs);
            last.equivalents = derangedEquivalents(last.pairs);
            break;
          }
        }
      }
    }
    return rounds;
  }

  function allLevels() {
    if (typeof LEVELS !== "undefined" && Array.isArray(LEVELS)) return LEVELS;
    return [];
  }

  function wordMap() {
    var map = {};
    allLevels().forEach(function (level) {
      (level.words || []).forEach(function (word) {
        if (word && word.d && !map[word.d]) map[word.d] = word;
      });
    });
    return map;
  }

  function safeCall(fn) {
    if (typeof fn !== "function") return [];
    try {
      var out = fn();
      return Array.isArray(out) ? out : [];
    } catch (e) { return []; }
  }

  function learnedPool() {
    return typeof learnedWords === "function" ? safeCall(learnedWords) : [];
  }

  function duePool() {
    return typeof srsDueWords === "function" ? safeCall(srsDueWords) : [];
  }

  function difficultPool() {
    return typeof difficultWords === "function" ? safeCall(difficultWords) : [];
  }

  function mistakesPool() {
    var api = typeof window !== "undefined" ? window.DeVocMistakes : null;
    if (!api || typeof api.list !== "function") return [];
    var entries = [];
    try { entries = api.list() || []; } catch (e) { entries = []; }
    var map = wordMap();
    var out = [];
    var seen = {};
    entries.forEach(function (entry) {
      if (!entry) return;
      var word = map[entry.key] || map[entry.audioKey] || map[entry.prompt] || null;
      if (word && !seen[word.d]) {
        seen[word.d] = true;
        out.push(word);
      }
    });
    return out;
  }

  function uniqueWords(lists) {
    var seen = {};
    var out = [];
    lists.forEach(function (list) {
      (list || []).forEach(function (word) {
        if (word && word.d && !seen[word.d]) {
          seen[word.d] = true;
          out.push(word);
        }
      });
    });
    return out;
  }

  function levelPool(number) {
    if (typeof flashPool === "function") {
      try {
        var pooled = flashPool(number);
        if (Array.isArray(pooled) && pooled.length) return pooled.slice();
      } catch (e) { pooled = null; }
    }
    var level = allLevels().filter(function (item) { return item.number === number; })[0];
    return level ? (level.words || []).slice() : [];
  }

  function categoryPool(category) {
    var out = [];
    allLevels().forEach(function (level) {
      (level.words || []).forEach(function (word) {
        if (word && String(word.c || "") === String(category)) out.push(word);
      });
    });
    return out;
  }

  function smartPool() {
    var head = uniqueWords([duePool(), difficultPool(), mistakesPool()]);
    var headKeys = {};
    head.forEach(function (word) { headKeys[word.d] = true; });
    var tail = shuffle(learnedPool().filter(function (word) { return word && !headKeys[word.d]; }));
    var pool = head.concat(tail);
    if (pool.length < 2) pool = shuffle(levelPool(1));
    return pool;
  }

  function levelCategoryPool(state) {
    var words = levelPool(state.level);
    var selected = Array.isArray(state.categories) ? state.categories : [];
    if (!selected.length) return words;
    return words.filter(function (word) {
      return selected.indexOf(String(word && word.c || "")) !== -1;
    });
  }

  function poolFor(state) {
    if (state.mode === "learned") return shuffle(learnedPool());
    if (state.mode === "due") return duePool().slice();
    if (state.mode === "difficult") return shuffle(difficultPool());
    if (state.mode === "mistakes") return shuffle(mistakesPool());
    if (state.mode === "level") return shuffle(levelCategoryPool(state));
    if (state.mode === "category") return shuffle(categoryPool(state.category));
    if (state.mode === "custom") return shuffle(state.customWords || []);
    return smartPool();
  }

  function poolCounts() {
    return {
      smart: uniqueWords([duePool(), difficultPool(), mistakesPool(), learnedPool()]).length,
      learned: learnedPool().length,
      due: duePool().length,
      difficult: difficultPool().length,
      mistakes: mistakesPool().length
    };
  }

  function categoryOptions(lang, levelNumber) {
    var counts = {};
    var levels = levelNumber == null
      ? allLevels()
      : allLevels().filter(function (level) { return level.number === levelNumber; });
    var sourceWords = levelNumber == null ? null : levelPool(levelNumber);
    if (sourceWords) {
      sourceWords.forEach(function (word) {
        var cat = word && word.c ? String(word.c) : "";
        if (cat) counts[cat] = (counts[cat] || 0) + 1;
      });
    } else {
      levels.forEach(function (level) {
        (level.words || []).forEach(function (word) {
          var cat = word && word.c ? String(word.c) : "";
          if (cat) counts[cat] = (counts[cat] || 0) + 1;
        });
      });
    }
    return Object.keys(counts).map(function (cat) {
      var label = cat;
      if (typeof categoryLabel === "function") {
        try { label = categoryLabel(cat) || cat; } catch (e) { label = cat; }
      }
      return { value: cat, label: String(label), count: counts[cat] };
    }).filter(function (item) {
      if (lang === "en") return !FA_CHARS.test(item.label);
      return FA_CHARS.test(item.label);
    }).sort(function (a, b) { return a.label.localeCompare(b.label); });
  }

  function levelLabel(level, lang) {
    if (typeof levelTitle === "function") {
      try {
        var label = levelTitle(level);
        if (label && (lang !== "en" || !FA_CHARS.test(label))) return String(label);
      } catch (e) { label = null; }
    }
    return tr("matchingPoolLevel") + " " + fmtNum(level.number);
  }

  function hasRealClip(word, rate) {
    if (typeof audioFileFor !== "function" || !word) return false;
    try {
      var resolved = audioFileFor(word.d, rate || 1);
      if (!resolved || !resolved.file) return false;
      if (rate === 0.5) return resolved.slow === true;
      return true;
    } catch (e) { return false; }
  }

  function playClip(word, btn, rate) {
    if (typeof playAudioFile !== "function" || !hasRealClip(word, rate)) return false;
    try {
      return playAudioFile(word.d, btn || null, null, rate || 1, word.a || null) === true;
    } catch (e) { return false; }
  }

  function awardPair(state) {
    if (typeof awardAction !== "function") return 0;
    try {
      var result = awardAction("quizCorrect");
      var xp = result && typeof result.xp === "number" ? result.xp : 0;
      state.xpEarned += xp;
      return xp;
    } catch (e) { return 0; }
  }

  function awardSession(state) {
    if (state.sessionAwarded) return;
    state.sessionAwarded = true;
    if (typeof awardAction === "function") {
      try {
        var result = awardAction("lessonComplete");
        if (result && typeof result.xp === "number") state.xpEarned += result.xp;
      } catch (e) { result = null; }
    }
    if (typeof recordActivity === "function") {
      try { recordActivity(); } catch (e) { result = null; }
    }
    if (typeof playFeedback === "function") {
      try { playFeedback(state.mistakes === 0 ? "perfect" : "complete"); } catch (e) { result = null; }
    }
  }

  function recordWrong(state, pair, chosenPair) {
    var dedupeKey = pair.key + "|" + chosenPair.equivalent;
    if (state.recordedWrong[dedupeKey]) return;
    state.recordedWrong[dedupeKey] = true;
    var word = pair.word;
    var entry = {
      source: "matching",
      key: pair.key,
      prompt: pair.display,
      chosen: chosenPair.equivalent,
      correct: pair.equivalent,
      explanationFa: "«" + pair.display + "» به معنای «" + equivalentFor(word, "fa") + "» است.",
      explanationEn: "“" + pair.display + "” means “" + equivalentFor(word, "en") + "”.",
      audioKey: pair.key,
      skill: "words",
      options: state.round.equivalents.map(function (item) { return item.equivalent; })
    };
    var api = typeof window !== "undefined" ? window.DeVocMistakes : null;
    if (api && typeof api.record === "function") {
      try { api.record(entry); } catch (e) { entry = entry; }
      if (typeof updateReviewBadge === "function") {
        try { updateReviewBadge(); } catch (e) { entry = entry; }
      }
    } else if (typeof recordMistake === "function") {
      try { recordMistake(entry); } catch (e) { entry = entry; }
    } else if (typeof window !== "undefined" && typeof window.DeVocRecordMistake === "function") {
      try { window.DeVocRecordMistake(entry); } catch (e) { entry = entry; }
    }
  }

  function renderInto(el, options) {
    if (!el) return null;
    registerStrings();
    var opts = options || {};
    var lang = currentLang();
    var firstLevel = allLevels().filter(function (level) { return (level.words || []).length > 0; })[0];
    var initialCategories = Array.isArray(opts.categories)
      ? opts.categories.map(function (cat) { return String(cat); })
      : (opts.category ? [String(opts.category)] : []);
    var initialLevel = parseInt(opts.level, 10) || 0;
    if (!initialLevel && initialCategories.length) {
      var hostLevel = allLevels().filter(function (level) {
        return (level.words || []).some(function (word) {
          return initialCategories.indexOf(String(word && word.c || "")) !== -1;
        });
      })[0];
      initialLevel = hostLevel ? hostLevel.number : 0;
    }
    if (!initialLevel) initialLevel = firstLevel ? firstLevel.number : 1;
    var categories = categoryOptions(lang, initialLevel);
    var state = {
      el: el,
      options: opts,
      lang: lang,
      mode: opts.mode || opts.pool || (Array.isArray(opts.words) && opts.words.length ? "custom" : "smart"),
      level: initialLevel,
      categories: initialCategories,
      category: initialCategories.length ? initialCategories[0] : "",
      catOpen: opts.catOpen === true,
      customWords: Array.isArray(opts.words) ? opts.words.slice() : null,
      target: Math.max(2, Math.min(SESSION_TARGET, parseInt(opts.target || opts.pairs || opts.count, 10) || SESSION_TARGET)),
      rounds: [],
      roundIndex: 0,
      round: null,
      totalPairs: 0,
      completed: 0,
      mistakes: 0,
      xpEarned: 0,
      selectedDe: null,
      selectedEq: null,
      resolved: {},
      recordedWrong: {},
      locked: false,
      finished: false,
      sessionAwarded: false,
      standalone: opts.standalone === true
    };
    if (["smart", "learned", "due", "difficult", "mistakes", "level", "category", "custom"].indexOf(state.mode) === -1) state.mode = "smart";
    if (state.mode === "category") state.mode = "level";
    if (state.mode === "custom" && !state.customWords) state.mode = "smart";

    el.innerHTML =
      "<div class=\"matching-wrap\" dir=\"" + (lang === "en" ? "ltr" : "rtl") + "\" lang=\"" + lang + "\">" +
        "<div class=\"matching-head\" style=\"display:grid;gap:6px;min-width:0\">" +
          "<h2 class=\"matching-title\" style=\"display:flex;align-items:center;gap:8px;min-width:0;margin:0\"><span class=\"matching-title-icon\" aria-hidden=\"true\" style=\"flex:0 0 auto;display:inline-flex\">" + iconHtml("layers") + "</span> <span class=\"matching-title-text\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + esc(tr("matchingTitle")) + "</span></h2>" +
          "<p class=\"matching-sub\" style=\"display:block;min-width:0;margin:0;overflow-wrap:break-word;word-break:normal\">" + esc(tr("matchingSub")) + "</p>" +
        "</div>" +
        "<div class=\"matching-pool\" role=\"group\" aria-label=\"" + esc(tr("matchingPoolLabel")) + "\"></div>" +
        "<div class=\"matching-progress\" hidden role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"0\">" +
          "<div class=\"matching-progress-bar\"><span class=\"matching-progress-fill\"></span></div>" +
        "</div>" +
        "<div class=\"matching-status\" style=\"display:flex;flex-wrap:wrap;gap:2px 14px;justify-content:space-between;min-width:0\">" +
          "<span class=\"matching-round-label\" style=\"min-width:0;overflow-wrap:anywhere\"></span>" +
          "<span class=\"matching-progress-text\" style=\"min-width:0;overflow-wrap:anywhere\"></span>" +
        "</div>" +
        "<div class=\"matching-feedback\" aria-live=\"polite\"></div>" +
        "<div class=\"matching-board\"></div>" +
        "<div class=\"matching-complete\" hidden></div>" +
      "</div>";

    var wrap = el.querySelector(".matching-wrap");
    var poolEl = wrap.querySelector(".matching-pool");
    var progressEl = wrap.querySelector(".matching-progress");
    var progressBar = wrap.querySelector(".matching-progress-fill");
    var roundLabel = wrap.querySelector(".matching-round-label");
    var progressText = wrap.querySelector(".matching-progress-text");
    var feedbackEl = wrap.querySelector(".matching-feedback");
    var boardEl = wrap.querySelector(".matching-board");
    var completeEl = wrap.querySelector(".matching-complete");

    function renderPool() {
      if (opts.hidePool) { poolEl.hidden = true; poolEl.innerHTML = ""; return; }
      poolEl.hidden = false;
      var counts = poolCounts();
      var chips = [
        ["smart", tr("matchingPoolSmart"), counts.smart],
        ["learned", tr("matchingPoolLearned"), counts.learned],
        ["due", tr("matchingPoolDue"), counts.due],
        ["difficult", tr("matchingPoolDifficult"), counts.difficult],
        ["mistakes", tr("matchingPoolMistakes"), counts.mistakes]
      ];
      var chipHtml = chips.map(function (chip) {
        var active = state.mode === chip[0];
        return "<button type=\"button\" class=\"picker-chip matching-pool-chip" + (active ? " active" : "") + "\" style=\"flex:1 1 30%;min-width:0;justify-content:center;text-align:center;white-space:normal;overflow-wrap:break-word;word-break:normal\" data-matching-pool=\"" + chip[0] + "\" aria-pressed=\"" + (active ? "true" : "false") + "\">" +
          "<span class=\"matching-pool-chip-label\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + esc(chip[1]) + "</span> <span class=\"side-badge matching-count-badge\" style=\"display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;min-width:30px;min-height:24px;padding:2px 9px;border-radius:999px;margin-inline-start:0\">" + esc(fmtNum(chip[2])) + "</span></button>";
      }).join("");
      var levelOptions = "<option value=\"\"" + (state.mode === "level" ? "" : " selected") + ">" + esc(tr("matchingLevelPlaceholder")) + "</option>" +
        allLevels().map(function (level) {
          var selected = state.mode === "level" && state.level === level.number ? " selected" : "";
          return "<option value=\"" + esc(level.number) + "\"" + selected + ">" + esc(levelLabel(level, state.lang)) + " (" + esc(fmtNum((level.words || []).length)) + ")</option>";
        }).join("");
      var catsSummary = state.categories.length
        ? tr("matchingCatsSelected", { n: fmtNum(state.categories.length) })
        : tr("matchingCatsAll");
      var catsWordCount = levelCategoryPool(state).length;
      var catChips = categories.map(function (item) {
        var on = state.categories.indexOf(item.value) !== -1;
        return "<button type=\"button\" class=\"picker-chip matching-cat-chip" + (on ? " active" : "") + "\" style=\"flex:1 1 42%;min-width:0;justify-content:center;text-align:center;white-space:normal;overflow-wrap:break-word;word-break:normal\" data-matching-cat=\"" + esc(item.value) + "\" aria-pressed=\"" + (on ? "true" : "false") + "\">" +
          "<span style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + esc(item.label) + "</span> <span class=\"side-badge matching-count-badge\" style=\"display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;min-width:30px;min-height:24px;padding:2px 9px;border-radius:999px;margin-inline-start:0\">" + esc(fmtNum(item.count)) + "</span></button>";
      }).join("");
      var allActive = state.categories.length === 0;
      var catsPanel = state.catOpen
        ? "<div class=\"matching-cats-panel\" id=\"matchingCatsPanel\" style=\"display:grid;gap:8px;min-width:0;max-width:100%\">" +
            "<div class=\"matching-cats-hint\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal;line-height:1.8\">" + esc(tr("matchingCatsHint")) + "</div>" +
            "<div class=\"matching-cats-summary\" aria-live=\"polite\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal;font-weight:700\">" + esc(catsSummary) + " · " + esc(tr("matchingCatsWords", { n: fmtNum(catsWordCount) })) + "</div>" +
            "<div class=\"matching-cat-chips pool-chip-row\" style=\"display:flex;flex-wrap:wrap;gap:8px;min-width:0;max-width:100%;max-height:264px;overflow-y:auto;padding:2px\">" +
              "<button type=\"button\" class=\"picker-chip matching-cat-chip matching-cat-all" + (allActive ? " active" : "") + "\" style=\"flex:1 1 42%;min-width:0;justify-content:center;text-align:center;white-space:normal;overflow-wrap:break-word;word-break:normal\" data-matching-cat-all=\"1\" aria-pressed=\"" + (allActive ? "true" : "false") + "\">" +
                "<span style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + esc(tr("matchingCatsAll")) + "</span> <span class=\"side-badge matching-count-badge\" style=\"display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;min-width:30px;min-height:24px;padding:2px 9px;border-radius:999px;margin-inline-start:0\">" + esc(fmtNum(levelPool(state.level).length)) + "</span></button>" +
              catChips +
            "</div>" +
          "</div>"
        : "";
      poolEl.innerHTML =
        "<div class=\"matching-pool-label practice-label\">" + esc(tr("matchingPoolLabel")) + "</div>" +
        "<div class=\"matching-pool-chips pool-chip-row\" style=\"display:flex;flex-wrap:wrap;gap:8px;min-width:0;max-width:100%\">" + chipHtml + "</div>" +
        "<div class=\"matching-pool-selects\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:10px;min-width:0;max-width:100%\">" +
          "<label class=\"matching-select-wrap\" style=\"display:grid;gap:6px;min-width:0;max-width:100%\"><span style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + esc(tr("matchingPoolLevel")) + "</span>" +
            "<select class=\"matching-select matching-level-select\" style=\"width:100%;min-width:0;max-width:100%;box-sizing:border-box\" aria-label=\"" + esc(tr("matchingPoolLevel")) + "\">" + levelOptions + "</select></label>" +
          "<div class=\"matching-select-wrap matching-cats-wrap\" style=\"display:grid;gap:6px;min-width:0;max-width:100%\"><span style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + esc(tr("matchingPoolCategory")) + "</span>" +
            "<button type=\"button\" class=\"matching-select matching-cats-toggle\" style=\"font:inherit;display:grid;gap:2px;width:100%;min-width:0;max-width:100%;box-sizing:border-box;text-align:start;white-space:normal;overflow-wrap:break-word;word-break:normal;cursor:pointer\" aria-expanded=\"" + (state.catOpen ? "true" : "false") + "\" aria-controls=\"matchingCatsPanel\">" +
              "<span class=\"matching-cats-toggle-summary\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal;font-weight:700\">" + esc(catsSummary) + "</span>" +
              "<span class=\"matching-cats-toggle-count\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + esc(tr("matchingCatsWords", { n: fmtNum(catsWordCount) })) + "</span>" +
            "</button></div>" +
        "</div>" + catsPanel;
      poolEl.querySelectorAll("[data-matching-pool]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.mode = btn.getAttribute("data-matching-pool");
          startSession();
        });
      });
      var levelSelect = poolEl.querySelector(".matching-level-select");
      if (levelSelect) {
        levelSelect.value = state.mode === "level" ? String(state.level) : "";
        levelSelect.addEventListener("change", function () {
          var nextLevel = parseInt(levelSelect.value, 10);
          if (!nextLevel) return;
          state.level = nextLevel;
          state.categories = [];
          state.category = "";
          state.mode = "level";
          startSession();
        });
      }
      var catsToggle = poolEl.querySelector(".matching-cats-toggle");
      if (catsToggle) {
        catsToggle.addEventListener("click", function () {
          state.catOpen = !state.catOpen;
          renderPool();
        });
      }
      var catAllBtn = poolEl.querySelector("[data-matching-cat-all]");
      if (catAllBtn) {
        catAllBtn.addEventListener("click", function () {
          state.categories = [];
          state.category = "";
          state.mode = "level";
          startSession();
        });
      }
      poolEl.querySelectorAll("[data-matching-cat]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var value = btn.getAttribute("data-matching-cat");
          var at = state.categories.indexOf(value);
          if (at === -1) state.categories.push(value);
          else state.categories.splice(at, 1);
          state.category = state.categories.length ? state.categories[0] : "";
          state.mode = "level";
          startSession();
        });
      });
    }

    function updateProgress() {
      var total = state.totalPairs;
      var pct = total > 0 ? Math.round((state.completed / total) * 100) : 0;
      progressBar.style.width = pct + "%";
      progressEl.hidden = pct <= 0;
      progressEl.setAttribute("aria-valuenow", String(pct));
      progressText.textContent = tr("matchingProgress", { a: fmtNum(state.completed), b: fmtNum(total) });
      if (state.rounds.length > 0 && !state.finished) {
        roundLabel.textContent = tr("matchingRound", {
          a: fmtNum(Math.min(state.roundIndex + 1, state.rounds.length)),
          b: fmtNum(state.rounds.length)
        });
      } else {
        roundLabel.textContent = "";
      }
    }

    function setFeedback(text, kind) {
      feedbackEl.textContent = text;
      feedbackEl.className = "matching-feedback" + (kind ? " " + kind : "");
    }

    function scrollFeedbackIntoView() {
      if (typeof scrollDownToFeedback !== "function" || typeof window === "undefined") return;
      var run = function () {
        var rect = feedbackEl.getBoundingClientRect();
        var nav = document.querySelector(".bottom-nav");
        var navStyle = nav && window.getComputedStyle ? window.getComputedStyle(nav) : null;
        var navH = nav && (!navStyle || navStyle.display !== "none") ? nav.offsetHeight || 0 : 0;
        var viewH = window.innerHeight || document.documentElement.clientHeight || 0;
        if (rect.bottom > viewH - navH - 12) scrollDownToFeedback(feedbackEl, null);
      };
      if (window.requestAnimationFrame) window.requestAnimationFrame(run);
      else run();
    }

    function setFeedbackPair(prefix, deText, eqText) {
      var eqDir = state.lang === "en" ? "ltr" : "rtl";
      var eqLang = state.lang === "en" ? "en" : "fa";
      feedbackEl.innerHTML = esc(prefix) + " " +
        "<bdi class=\"de-inline\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;overflow-wrap:break-word;word-break:normal\">" + esc(deText) + "</bdi> = " +
        "<bdi dir=\"" + eqDir + "\" lang=\"" + eqLang + "\" style=\"unicode-bidi:isolate;overflow-wrap:break-word;word-break:normal\">" + esc(eqText) + "</bdi>";
      feedbackEl.className = "matching-feedback correct";
    }

    function slowLabelHtml() {
      var label = esc(tr("matchingSlow"));
      var rateFa = "۰٫۵×";
      var rateEn = "0.5×";
      if (label.indexOf(rateFa) !== -1) {
        return label.split(rateFa).join("<bdi dir=\"ltr\" style=\"unicode-bidi:isolate\">" + rateFa + "</bdi>");
      }
      if (label.indexOf(rateEn) !== -1) {
        return label.split(rateEn).join("<bdi dir=\"ltr\" style=\"unicode-bidi:isolate\">" + rateEn + "</bdi>");
      }
      return label;
    }

    function deButton(pair, idx) {
      var slowDir = state.lang === "en" ? "ltr" : "rtl";
      var slow = hasRealClip(pair.word, 0.5)
        ? "<button type=\"button\" class=\"matching-slow\" data-matching-slow=\"" + idx + "\" dir=\"" + slowDir + "\" lang=\"" + state.lang + "\" style=\"position:static;inset:auto;display:block;width:100%;min-width:0;max-width:100%;min-height:40px;box-sizing:border-box;margin:0;white-space:normal;overflow-wrap:break-word;word-break:normal\" aria-label=\"" + esc(tr("matchingSlowPlay") + " " + pair.display) + "\">" + slowLabelHtml() + "</button>"
        : "";
      return "<div class=\"matching-cell matching-cell-de\" dir=\"ltr\" lang=\"de\" style=\"display:grid;gap:6px;align-content:start;min-width:0;max-width:100%\">" +
        "<button type=\"button\" class=\"matching-item matching-de\" data-matching-de=\"" + idx + "\" dir=\"ltr\" lang=\"de\" style=\"min-width:0;max-width:100%;box-sizing:border-box\" aria-pressed=\"false\" aria-label=\"" + esc(tr("matchingPlay") + " " + pair.display) + "\">" +
          "<bdi class=\"matching-item-text de-inline\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;overflow-wrap:anywhere;min-width:0\">" + esc(pair.display) + "</bdi>" +
        "</button>" + slow + "</div>";
    }

    function eqButton(pair, idx) {
      var dir = state.lang === "en" ? "ltr" : "rtl";
      var eqLang = state.lang === "en" ? "en" : "fa";
      return "<div class=\"matching-cell matching-cell-eq\" dir=\"" + dir + "\" lang=\"" + eqLang + "\" style=\"display:grid;min-width:0;max-width:100%\">" +
        "<button type=\"button\" class=\"matching-item matching-eq\" data-matching-eq=\"" + idx + "\" dir=\"" + dir + "\" lang=\"" + eqLang + "\" style=\"height:100%;min-width:0;max-width:100%;box-sizing:border-box\" aria-pressed=\"false\">" +
          "<bdi class=\"matching-item-text\" dir=\"" + dir + "\" lang=\"" + eqLang + "\" style=\"unicode-bidi:isolate;overflow-wrap:anywhere;min-width:0\">" + esc(pair.equivalent) + "</bdi>" +
        "</button></div>";
    }

    function syncSelection() {
      boardEl.querySelectorAll("[data-matching-de]").forEach(function (btn) {
        var idx = parseInt(btn.getAttribute("data-matching-de"), 10);
        var on = state.selectedDe === idx;
        btn.classList.toggle("selected", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      boardEl.querySelectorAll("[data-matching-eq]").forEach(function (btn) {
        var idx = parseInt(btn.getAttribute("data-matching-eq"), 10);
        var on = state.selectedEq === idx;
        btn.classList.toggle("selected", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    function renderRound() {
      state.round = state.rounds[state.roundIndex] || null;
      state.selectedDe = null;
      state.selectedEq = null;
      state.locked = false;
      completeEl.hidden = true;
      completeEl.innerHTML = "";
      if (!state.round) {
        boardEl.innerHTML = "";
        updateProgress();
        return;
      }
      var eqDir = state.lang === "en" ? "ltr" : "rtl";
      var eqLang = state.lang === "en" ? "en" : "fa";
      var eqTitle = state.lang === "en" ? tr("matchingColEn") : tr("matchingColFa");
      var boardRows = state.round.pairs.map(function (pair, idx) {
        return deButton(pair, idx) + eqButton(state.round.equivalents[idx], idx);
      }).join("");
      boardEl.innerHTML =
        "<div class=\"matching-col-title matching-col-title-de\" dir=\"ltr\" lang=\"de\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + esc(tr("matchingColGerman")) + "</div>" +
        "<div class=\"matching-col-title matching-col-title-eq\" dir=\"" + eqDir + "\" lang=\"" + eqLang + "\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + esc(eqTitle) + "</div>" +
        boardRows;
      boardEl.querySelectorAll("[data-matching-de]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          onGermanTap(parseInt(btn.getAttribute("data-matching-de"), 10), btn);
        });
      });
      boardEl.querySelectorAll("[data-matching-eq]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          onEquivalentTap(parseInt(btn.getAttribute("data-matching-eq"), 10), btn);
        });
      });
      boardEl.querySelectorAll("[data-matching-slow]").forEach(function (btn) {
        btn.addEventListener("click", function (event) {
          event.stopPropagation();
          var idx = parseInt(btn.getAttribute("data-matching-slow"), 10);
          var pair = state.round.pairs[idx];
          if (pair) playClip(pair.word, btn, 0.5);
        });
      });
      setFeedback(tr("matchingPick"), "");
      updateProgress();
    }

    function pairResolved(pair) {
      return state.resolved[pair.key] === true;
    }

    function evaluate() {
      if (state.selectedDe == null || state.selectedEq == null || !state.round) return;
      var dePair = state.round.pairs[state.selectedDe];
      var eqPair = state.round.equivalents[state.selectedEq];
      if (!dePair || !eqPair || pairResolved(dePair)) return;
      var deBtn = boardEl.querySelector("[data-matching-de=\"" + state.selectedDe + "\"]");
      var eqBtn = boardEl.querySelector("[data-matching-eq=\"" + state.selectedEq + "\"]");
      if (dePair.key === eqPair.key) {
        state.locked = true;
        state.resolved[dePair.key] = true;
        state.completed += 1;
        awardPair(state);
        if (typeof playFeedback === "function") {
          try { playFeedback("correct"); } catch (e) { dePair = dePair; }
        }
        [deBtn, eqBtn].forEach(function (btn) {
          if (!btn) return;
          btn.classList.remove("selected", "wrong");
          btn.classList.add("correct");
          btn.setAttribute("aria-pressed", "false");
        });
        setFeedbackPair(tr("matchingCorrect"), dePair.display, dePair.equivalent);
        scrollFeedbackIntoView();
        updateProgress();
        var doneDe = state.selectedDe;
        var doneEq = state.selectedEq;
        state.selectedDe = null;
        state.selectedEq = null;
        setTimeout(function () {
          [deBtn, eqBtn].forEach(function (btn) {
            if (!btn) return;
            btn.classList.add("resolved");
            btn.disabled = true;
            btn.setAttribute("aria-hidden", "true");
            btn.tabIndex = -1;
            var cell = btn.parentElement;
            var slow = cell ? cell.querySelector(".matching-slow") : null;
            if (slow) {
              slow.disabled = true;
              slow.style.visibility = "hidden";
              slow.setAttribute("aria-hidden", "true");
              slow.tabIndex = -1;
            }
          });
          state.locked = false;
          var roundDone = state.round.pairs.every(pairResolved);
          if (roundDone) {
            if (state.roundIndex + 1 < state.rounds.length) {
              state.roundIndex += 1;
              setTimeout(renderRound, 350);
            } else {
              finishSession();
            }
          } else {
            setFeedback(tr("matchingPick"), "");
          }
          doneDe = doneDe;
          doneEq = doneEq;
        }, 550);
      } else {
        state.locked = true;
        state.mistakes += 1;
        recordWrong(state, dePair, eqPair);
        if (typeof playFeedback === "function") {
          try { playFeedback("wrong"); } catch (e) { dePair = dePair; }
        }
        [deBtn, eqBtn].forEach(function (btn) {
          if (btn) btn.classList.add("wrong");
        });
        setFeedback(tr("matchingWrong"), "wrong");
        scrollFeedbackIntoView();
        setTimeout(function () {
          [deBtn, eqBtn].forEach(function (btn) {
            if (btn) btn.classList.remove("wrong");
          });
          state.selectedEq = null;
          state.locked = false;
          syncSelection();
        }, 650);
      }
    }

    function onGermanTap(idx, btn) {
      if (state.locked || state.finished || !state.round) return;
      var pair = state.round.pairs[idx];
      if (!pair || pairResolved(pair)) return;
      playClip(pair.word, btn, 1);
      state.selectedDe = idx;
      syncSelection();
      evaluate();
    }

    function onEquivalentTap(idx) {
      if (state.locked || state.finished || !state.round) return;
      var pair = state.round.equivalents[idx];
      if (!pair || pairResolved(pair)) return;
      if (state.selectedEq === idx && state.selectedDe == null) {
        state.selectedEq = null;
        syncSelection();
        return;
      }
      state.selectedEq = idx;
      syncSelection();
      evaluate();
    }

    function finishSession() {
      state.finished = true;
      awardSession(state);
      boardEl.innerHTML = "";
      var pct = state.totalPairs > 0 ? Math.round((state.completed / state.totalPairs) * 100) : 0;
      var showBack = state.standalone || typeof opts.onBack === "function" || typeof opts.onDone === "function";
      completeEl.innerHTML =
        "<div class=\"matching-complete-title\">" + iconHtml("award") + "<span>" + esc(tr("matchingCompleteTitle")) + "</span></div>" +
        "<p class=\"matching-complete-line\">" + esc(tr("matchingCompleteLine", { a: fmtNum(state.completed), b: fmtNum(state.totalPairs), p: fmtNum(pct) })) + "</p>" +
        "<p class=\"matching-complete-line\">" + esc(tr("matchingXpLine", { n: fmtNum(state.xpEarned) })) + "</p>" +
        "<p class=\"matching-complete-line\">" + esc(tr("matchingMistakesLine", { n: fmtNum(state.mistakes) })) + "</p>" +
        "<div class=\"matching-complete-actions\">" +
          "<button type=\"button\" class=\"quiz-btn matching-restart\">" + esc(tr("matchingRestart")) + "</button>" +
          (showBack ? "<button type=\"button\" class=\"quiz-close matching-back\">" + esc(tr("matchingBack")) + "</button>" : "") +
        "</div>";
      completeEl.hidden = false;
      setFeedback("", "");
      updateProgress();
      var restartBtn = completeEl.querySelector(".matching-restart");
      if (restartBtn) restartBtn.addEventListener("click", startSession);
      var backBtn = completeEl.querySelector(".matching-back");
      if (backBtn) {
        backBtn.addEventListener("click", function () {
          if (typeof opts.onBack === "function") opts.onBack(result());
          else if (typeof openReviewCenter === "function") openReviewCenter();
          else if (typeof opts.onDone === "function") opts.onDone(result());
        });
      }
      if (typeof opts.onDone === "function" && !state.doneNotified) {
        state.doneNotified = true;
        try { opts.onDone(result()); } catch (e) { pct = pct; }
      }
    }

    function result() {
      return {
        completed: state.completed,
        total: state.totalPairs,
        mistakes: state.mistakes,
        xpEarned: state.xpEarned,
        mode: state.mode
      };
    }

    function startSession() {
      state.lang = currentLang();
      categories = categoryOptions(state.lang, state.level);
      var availableCats = categories.map(function (item) { return item.value; });
      state.categories = state.categories.filter(function (cat) {
        return availableCats.indexOf(cat) !== -1;
      });
      state.category = state.categories.length ? state.categories[0] : "";
      renderPool();
      var pool = poolFor(state);
      var selected = pool.slice(0, state.target);
      state.rounds = buildRounds(selected, state.lang, ROUND_SIZE, { shuffleWords: false });
      state.totalPairs = state.rounds.reduce(function (sum, round) { return sum + round.pairs.length; }, 0);
      state.roundIndex = 0;
      state.completed = 0;
      state.mistakes = 0;
      state.xpEarned = 0;
      state.resolved = {};
      state.recordedWrong = {};
      state.finished = false;
      state.sessionAwarded = false;
      state.doneNotified = false;
      if (state.totalPairs < 2) {
        state.rounds = [];
        state.round = null;
        boardEl.innerHTML = "";
        var showEmptyBack = state.standalone || typeof opts.onBack === "function" || typeof opts.onDone === "function";
        completeEl.innerHTML =
          "<div class=\"matching-complete-title\">" + esc(tr("matchingEmpty")) + "</div>" +
          "<p class=\"matching-complete-line\">" + esc(tr("matchingEmptySub")) + "</p>" +
          "<div class=\"matching-complete-actions matching-empty-actions\">" +
            (state.mode !== "smart" ? "<button type=\"button\" class=\"quiz-btn matching-empty-smart\">" + esc(tr("matchingEmptySmart")) + "</button>" : "") +
            (showEmptyBack ? "<button type=\"button\" class=\"quiz-close matching-empty-back\">" + esc(tr("matchingEmptyBack")) + "</button>" : "") +
          "</div>";
        completeEl.hidden = false;
        var emptySmartBtn = completeEl.querySelector(".matching-empty-smart");
        if (emptySmartBtn) emptySmartBtn.addEventListener("click", function () {
          state.mode = "smart";
          startSession();
        });
        var emptyBackBtn = completeEl.querySelector(".matching-empty-back");
        if (emptyBackBtn) emptyBackBtn.addEventListener("click", function () {
          if (typeof opts.onBack === "function") opts.onBack(result());
          else if (typeof openReviewCenter === "function") openReviewCenter();
          else if (typeof opts.onDone === "function") opts.onDone(result());
        });
        setFeedback("", "");
        updateProgress();
        return;
      }
      renderRound();
    }

    startSession();
    return {
      state: state,
      restart: startSession,
      result: result
    };
  }

  function open(options) {
    registerStrings();
    var opts = options || {};
    var grid = document.getElementById("grid");
    if (!grid) return null;
    if (typeof navPush === "function" && typeof navCurrentRestore === "function") {
      try { navPush("matching", navCurrentRestore()); } catch (e) { opts = opts; }
    }
    if (typeof resetViewState === "function") {
      try { resetViewState(); } catch (e) { opts = opts; }
    }
    if (typeof closeQuiz === "function") {
      try { closeQuiz(); } catch (e) { opts = opts; }
    }
    grid.style.display = "";
    var empty = document.getElementById("empty");
    if (empty) empty.style.display = "none";
    var toolbar = document.querySelector(".toolbar");
    if (toolbar) toolbar.style.display = "none";
    var tools = document.getElementById("levelTools");
    if (tools) tools.style.display = "none";
    var quizBtn = document.getElementById("levelQuizBtn");
    if (quizBtn) quizBtn.style.display = "none";
    if (typeof pageObserver !== "undefined" && pageObserver && pageObserver.disconnect) {
      try { pageObserver.disconnect(); } catch (e) { opts = opts; }
    }
    var countEl = document.getElementById("count");
    if (countEl) countEl.textContent = tr("matchingTitle");
    if (typeof setTopbarIcon === "function") {
      try { setTopbarIcon("quiz"); } catch (e) { opts = opts; }
    }
    var session = renderInto(grid, Object.assign({}, opts, { standalone: true }));
    if (typeof syncNavCurrent === "function") {
      try { syncNavCurrent("matching"); } catch (e) { opts = opts; }
    }
    if (typeof recordLastView === "function") {
      try { recordLastView("matching"); } catch (e) { opts = opts; }
    }
    if (typeof closeSidebar === "function") {
      try { closeSidebar(); } catch (e) { opts = opts; }
    }
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { opts = opts; }
    return session;
  }

  registerStrings();

  var api = {
    open: open,
    renderInto: renderInto,
    buildRounds: buildRounds,
    equivalentFor: equivalentFor,
    categoryOptions: categoryOptions,
    levelCategoryPool: levelCategoryPool,
    registerStrings: registerStrings,
    STR: MATCHING_STR
  };

  if (typeof window !== "undefined") window.DeVocMatching = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
