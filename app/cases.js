let casesMode = false;
let casesState = { part: "teach", gender: "all", focus: "all", level: "all", query: "", page: 0, cats: [], catPage: false, catDraft: null, quizMode: "mixed" };
let casesNounCache = null;
let casesIndexCache = null;
const CASES_PAGE_SIZE = 30;
const CASE_IDS = ["nom", "akk", "dat", "gen"];
const CASE_DE = { nom: "Nominativ", akk: "Akkusativ", dat: "Dativ", gen: "Genitiv" };

function casesFa() { return settings.lang !== "en"; }
function casesLang() { return casesFa() ? "fa" : "en"; }
function casesDir() { return casesFa() ? "rtl" : "ltr"; }
const CASES_FALLBACK_STR = {
  fa: { caseNom: "فاعلی", caseAkk: "مفعول مستقیم", caseDat: "مفعول غیرمستقیم", caseGen: "ملکی", caseSingular: "مفرد", caseSingularM: "مفرد مذکر", caseSingularF: "مفرد مؤنث", casePlural: "جمع", casesQuizForm: "صورت {kase} از «{noun}» در {num} کدام است؟", casesQuizGapSub: "اسم: {noun} — {num}", casesQuizIdentify: "«{phrase}» کدام حالت از «{noun}» در {num} است؟", casesCatsBtn: "دسته‌بندی‌ها", casesCatsTitle: "انتخاب دسته‌بندی‌ها", casesCatsHint: "یک یا چند دسته را انتخاب کن؛ اسم‌های همان دسته‌ها نشان داده می‌شوند. اگر هیچ دسته‌ای انتخاب نشود، همهٔ اسم‌ها نشان داده می‌شوند.", casesCatsAll: "همهٔ اسم‌ها", casesCatsSelected: "{n} دسته انتخاب شده", casesCatsSelectAll: "انتخاب همه", casesCatsClear: "پاک کردن انتخاب", casesCatsApply: "اعمال", casesCatsBack: "بازگشت", casesCatsNone: "هیچ دسته‌ای انتخاب نشده است؛ همهٔ اسم‌ها نشان داده می‌شوند.", casesEmptySub: "با این فیلترها اسمی پیدا نشد؛ فیلترها را پاک کن یا دستهٔ دیگری انتخاب کن.", casesClearFilters: "پاک کردن فیلترها" },
  en: { caseNom: "subject", caseAkk: "direct object", caseDat: "indirect object", caseGen: "possession", caseSingular: "Singular", caseSingularM: "Singular (masculine)", caseSingularF: "Singular (feminine)", casePlural: "Plural", casesQuizForm: "What is the {kase} of “{noun}” in the {num}?", casesQuizGapSub: "Noun: {noun} — {num}", casesQuizIdentify: "Which case of “{noun}” in the {num} is “{phrase}”?", casesCatsBtn: "Categories", casesCatsTitle: "Choose categories", casesCatsHint: "Pick one or several categories; only nouns from those categories are shown. With nothing selected, all nouns are shown.", casesCatsAll: "All nouns", casesCatsSelected: "{n} categories selected", casesCatsSelectAll: "Select all", casesCatsClear: "Clear selection", casesCatsApply: "Apply", casesCatsBack: "Back", casesCatsNone: "No category selected; all nouns are shown.", casesEmptySub: "No noun matches these filters; clear the filters or choose another category.", casesClearFilters: "Clear filters" }
};
function casesT(lang, k, vars) {
  let text = "";
  try {
    if (typeof STR !== "undefined" && STR[lang] && STR[lang][k]) text = STR[lang][k];
  } catch (e) { text = ""; }
  if (!text && CASES_FALLBACK_STR[lang] && CASES_FALLBACK_STR[lang][k]) text = CASES_FALLBACK_STR[lang][k];
  if (!text) text = lang === casesLang() ? t(k, vars) : k;
  if (vars && text !== k) Object.keys(vars).forEach(key => { text = text.split("{" + key + "}").join(vars[key]); });
  return text;
}
function caseLabelIn(lang, id) {
  const map = { nom: "caseNom", akk: "caseAkk", dat: "caseDat", gen: "caseGen" };
  return casesT(lang, map[id] || "caseNom");
}
function casesExplainBlock(inner, cls) {
  return "<div class=\"grammar-explain" + (cls ? " " + cls : "") + "\" dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\">" + inner + "</div>";
}
function casesFormsBlock(inner, cls) {
  return "<div class=\"grammar-forms" + (cls ? " " + cls : "") + "\" dir=\"ltr\" lang=\"de\">" + inner + "</div>";
}
function casesRichText(text) {
  const raw = String(text == null ? "" : text);
  if (!casesFa()) return escapeHtml(raw);
  const re = /[-+][A-Za-z\u00C0-\u024F]+(?:\([A-Za-z]\))?|[-+]\([A-Za-z]\)[A-Za-z]+|[A-Za-z]\([A-Za-z]\)[-+]|[A-Za-z\u00C0-\u024F][A-Za-z0-9\u00C0-\u024F]*(?:[ '\u2019\/-][A-Za-z0-9\u00C0-\u024F]+)*[?!.]?/g;
  let out = "";
  let last = 0;
  let m;
  while ((m = re.exec(raw)) !== null) {
    out += escapeHtml(raw.slice(last, m.index));
    out += "<bdi class=\"de-inline" + (m[0].length > 34 ? " de-block" : "") + "\" dir=\"ltr\" lang=\"de\">" + escapeHtml(m[0]) + "</bdi>";
    last = m.index + m[0].length;
  }
  return out + escapeHtml(raw.slice(last));
}
function casesP(text, cls) {
  return "<p class=\"grammar-explain cases-p" + (cls ? " " + cls : "") + "\" dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\">" + casesRichText(text || "") + "</p>";
}
function casesDeSpan(text, cls) {
  return "<bdi class=\"de-inline" + (cls ? " " + cls : "") + "\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;overflow-wrap:break-word;word-break:normal\">" + escapeHtml(text || "") + "</bdi>";
}
function casesLocSpan(text, cls) {
  return "<bdi" + (cls ? " class=\"" + cls + "\"" : "") + " dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\" style=\"unicode-bidi:isolate;overflow-wrap:break-word;word-break:normal\">" + escapeHtml(text || "") + "</bdi>";
}
function casesTx(k, vars) { return casesT(casesLang(), k, vars); }
function casesNormalizeState() {
  if (!casesState || typeof casesState !== "object") casesState = { part: "teach" };
  if (!Array.isArray(casesState.cats)) {
    casesState.cats = casesState.pattern && casesState.pattern !== "all" ? [casesState.pattern] : [];
  }
  casesState.cats = casesState.cats.filter(id => CASE_PATTERNS.some(p => p.id === id));
  if (casesState.catDraft !== null && !Array.isArray(casesState.catDraft)) casesState.catDraft = null;
  if (Array.isArray(casesState.catDraft)) casesState.catDraft = casesState.catDraft.filter(id => CASE_PATTERNS.some(p => p.id === id));
  casesState.catPage = casesState.catPage === true;
  if (!casesState.gender) casesState.gender = "all";
  if (!casesState.focus) casesState.focus = "all";
  if (!casesState.level) casesState.level = "all";
  if (typeof casesState.query !== "string") casesState.query = "";
  if (typeof casesState.page !== "number" || casesState.page < 0) casesState.page = 0;
  if (!casesState.quizMode) casesState.quizMode = "mixed";
  return casesState;
}
function caseLabel(id) {
  const map = { nom: "caseNom", akk: "caseAkk", dat: "caseDat", gen: "caseGen" };
  return t(map[id] || "caseNom");
}
function nounCaseKey(level, w) {
  return String(level || 0) + "|" + (w.a || "") + "|" + (w.d || "") + "|" + (w.p || "");
}
function nounCasesData() {
  return (window.NOUN_CASES && typeof window.NOUN_CASES === "object") ? window.NOUN_CASES : {};
}
function nounCaseIndex() {
  const data = nounCasesData();
  if (casesIndexCache && casesIndexCache.data === data) return casesIndexCache;
  const byArtWordPlural = {};
  const byArtWord = {};
  Object.keys(data).forEach(k => {
    const e = data[k];
    if (!e || !e.d || !e.a) return;
    const k1 = e.a + "|" + e.d + "|" + (e.p || "");
    const k2 = e.a + "|" + e.d;
    if (!byArtWordPlural[k1]) byArtWordPlural[k1] = [];
    byArtWordPlural[k1].push(e);
    if (!byArtWord[k2]) byArtWord[k2] = [];
    byArtWord[k2].push(e);
  });
  casesIndexCache = { data: data, byArtWordPlural: byArtWordPlural, byArtWord: byArtWord };
  return casesIndexCache;
}
function sameCaseForms(a, b) {
  return JSON.stringify([a.sg || null, a.sg_m || null, a.sg_f || null, a.pl || null]) === JSON.stringify([b.sg || null, b.sg_m || null, b.sg_f || null, b.pl || null]);
}
function uniqueCaseEntry(list) {
  if (!list || !list.length) return null;
  for (let i = 1; i < list.length; i++) {
    if (!sameCaseForms(list[0], list[i])) return null;
  }
  return list[0];
}
function nounCaseEntryFor(w, levelHint) {
  if (!w || (w.a !== "der" && w.a !== "die" && w.a !== "das" && w.a !== "der/die") || !w.d) return null;
  const data = nounCasesData();
  const level = w._level || levelHint || (typeof activeLevel !== "undefined" && activeLevel && activeLevel.number > 0 ? activeLevel.number : 0);
  if (level && data[nounCaseKey(level, w)]) return data[nounCaseKey(level, w)];
  const idx = nounCaseIndex();
  const byPlural = uniqueCaseEntry(idx.byArtWordPlural[w.a + "|" + w.d + "|" + (w.p || "")]);
  if (byPlural) return byPlural;
  return uniqueCaseEntry(idx.byArtWord[w.a + "|" + w.d]);
}
function caseAudioState(phrase) {
  const m = window.AUDIO_MANIFEST || {};
  const e = m[phrase];
  if (!e) return { normal: false, slow: false };
  if (typeof e === "string") return { normal: !!e, slow: false };
  return { normal: !!e.n, slow: !!e["50"] };
}
function casesSlowLabel() {
  return escapeHtml(t("slowPlay")).replace("۰٫۵×", "\u2066۰٫۵×\u2069").replace("0.5×", "\u20660.5×\u2069");
}
function caseAudioButtons(phrase) {
  if (!phrase) return "";
  const st = caseAudioState(phrase);
  if (!st.normal && !st.slow) return "";
  const icon = "<svg class=\"case-audio-icon no-mirror\" style=\"transform:none;width:16px;height:16px;flex:0 0 16px\" viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\" fill=\"currentColor\" stroke=\"none\"></polygon><path d=\"M15.5 8.5a5 5 0 0 1 0 7\"></path><path d=\"M18.5 5.5a9 9 0 0 1 0 13\"></path></svg>";
  let html = "<span class=\"audio-group case-audio-group\" dir=\"ltr\" style=\"display:inline-flex;flex-wrap:wrap;gap:6px;align-items:center;min-width:0\">";
  if (st.normal) html += "<button class=\"audio-btn case-audio-btn case-audio-btn-compact\" style=\"min-height:36px;height:36px;padding:4px 10px;font-size:0.8rem;flex:0 0 auto;width:auto;white-space:nowrap\" type=\"button\" data-say=\"" + escapeHtml(phrase) + "\" aria-label=\"" + escapeHtml(t("playPron") + " " + phrase) + "\">" + icon + "<span>" + escapeHtml(t("play")) + "</span></button>";
  if (st.slow) html += "<button class=\"audio-btn slow case-audio-btn case-audio-btn-compact\" style=\"min-height:36px;height:36px;padding:4px 10px;font-size:0.8rem;flex:0 0 auto;width:auto;white-space:nowrap\" type=\"button\" data-say=\"" + escapeHtml(phrase) + "\" data-rate=\"0.5\" aria-label=\"" + escapeHtml(t("slowPron") + " " + phrase) + "\">" + icon + "<span class=\"slow-label\">" + casesSlowLabel() + "</span></button>";
  return html + "</span>";
}
function caseEntryHasAudio(entry) {
  if (!entry) return false;
  return [entry.sg, entry.sg_m, entry.sg_f, entry.pl].some(b => b && CASE_IDS.some(id => {
    const st = caseAudioState(b[id]);
    return st.normal && st.slow;
  }));
}
function casePatternExamplesHtml(patternId) {
  const examples = casesAllNouns()
    .filter(item => caseEntryPatterns(item.entry).indexOf(patternId) !== -1 && caseEntryHasAudio(item.entry))
    .slice(0, 4);
  if (!examples.length) return "";
  return "<div class=\"cases-pattern-examples\"><div class=\"cases-subtitle\">" + escapeHtml(t("casesPatternExamples")) + "</div>"
    + examples.map(item => "<article class=\"cases-pattern-example cases-noun-card card\">"
      + "<div class=\"card-head\"><bdi class=\"word de-inline\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;overflow-wrap:anywhere\">" + escapeHtml(item.entry.a) + " " + escapeHtml(item.entry.d) + "</bdi>"
      + "<span class=\"level-badge\">" + escapeHtml(t("levelWord") + " " + num(item.level)) + "</span></div>"
      + "<div class=\"card-actions cases-card-actions\">" + caseAudioButtons(casesBasePhrase(item.w, item.entry)) + "</div>"
      + casesExplainBlock(casesRichText(casesFa() ? (item.w.f || "") : (item.w.e || item.w.f || "")), casesFa() ? "fa" : "en")
      + nounCaseTableHtml(item.entry, casesState.focus)
      + nounDeclReasonHtml(item.entry)
      + "</article>").join("")
    + "</div>";
}
function casesBasePhrase(w, entry) {
  if (entry && entry.sg && entry.sg.nom) return entry.sg.nom;
  if (entry && entry.sg_m && entry.sg_m.nom) return entry.sg_m.nom;
  if (w && w.a && w.d) return w.a + " " + w.d;
  return "";
}
function casePhraseCell(phrase) {
  if (!phrase) return "<span class=\"case-none\">—</span>";
  return "<div class=\"case-cell\"><bdi class=\"case-phrase de-inline\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;overflow-wrap:break-word;word-break:normal\">" + escapeHtml(phrase) + "</bdi></div>";
}
function nounCaseTableHtml(entry, focus) {
  if (!entry || (!entry.sg && !entry.sg_m && !entry.pl)) return "";
  const columns = [];
  if (entry.sg_m) columns.push({ label: t("caseSingularM"), block: entry.sg_m });
  if (entry.sg_f) columns.push({ label: t("caseSingularF"), block: entry.sg_f });
  if (entry.sg) columns.push({ label: t("caseSingular"), block: entry.sg });
  if (entry.pl) columns.push({ label: t("casePlural"), block: entry.pl });
  const usable = columns.filter(col => col.block && CASE_IDS.some(id => col.block[id]));
  if (!usable.length) return "";
  const colgroup = "<colgroup><col class=\"case-col-name\">" + usable.map(() => "<col class=\"case-col-data\">").join("") + "</colgroup>";
  const head = "<thead><tr><th scope=\"col\" dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\">" + escapeHtml(t("cases")) + "</th>" + usable.map(col => "<th scope=\"col\" dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\">" + escapeHtml(col.label) + "</th>").join("") + "</tr></thead>";
  const rows = CASE_IDS.map(id => {
    const cls = focus && focus !== "all" ? (focus === id ? " class=\"case-row-focus\"" : " class=\"case-row-dim\"") : "";
    return "<tr" + cls + "><th scope=\"row\" class=\"case-name\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\"><span class=\"case-name-de\" style=\"display:block;white-space:nowrap;overflow-wrap:normal;word-break:keep-all;hyphens:none\"><bdi class=\"de-inline case-name-de-text\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;white-space:nowrap;overflow-wrap:normal;word-break:keep-all\">" + escapeHtml(CASE_DE[id]) + "</bdi></span> <span class=\"case-name-fa-wrap\" style=\"display:block;white-space:normal;overflow-wrap:break-word;word-break:normal\">" + casesLocSpan(caseLabel(id), "case-name-fa") + "</span></th>" + usable.map(col => "<td dir=\"ltr\" lang=\"de\">" + casePhraseCell(col.block[id]) + "</td>").join("") + "</tr>";
  }).join("");
  return casesFormsBlock("<div class=\"grammar-table-wrap case-table-wrap case-table-wrap-fit\"><table class=\"grammar-table case-table case-table-fit case-table-cols-" + usable.length + "\" dir=\"ltr\" lang=\"de\">" + colgroup + head + "<tbody>" + rows + "</tbody></table></div>");
}
function nounGenderReasonHtml(entry) {
  if (!entry) return "";
  const reason = casesFa() ? (entry.gender_fa || "") : (entry.gender_en || entry.gender_fa || "");
  if (!reason) return "";
  return casesExplainBlock("<span class=\"case-gender-why-label\">" + escapeHtml(t("casesGenderWhy")) + "</span> " + casesRichText(reason), "case-gender-why");
}
function nounDeclReasonHtml(entry) {
  if (!entry) return "";
  const reason = casesFa() ? (entry.decl_fa || "") : (entry.decl_en || entry.decl_fa || "");
  if (!reason) return "";
  return casesExplainBlock("<span class=\"case-decl-why-label\">" + escapeHtml(t("casesDeclWhy")) + "</span> " + casesRichText(reason), "case-decl-why");
}
function nounCaseBlockHtml(w) {
  const entry = nounCaseEntryFor(w);
  if (!entry || (!entry.sg && !entry.sg_m && !entry.pl)) return "";
  return "<div class=\"divider\"></div><div class=\"noun-cases\">"
    + "<button class=\"noun-cases-toggle\" type=\"button\" aria-expanded=\"false\">▸ " + escapeHtml(t("casesToggle")) + " — " + casesDeSpan(w.a + " " + w.d) + "</button>"
    + "<div class=\"noun-cases-body\" hidden>"
    + nounGenderReasonHtml(entry)
    + nounCaseTableHtml(entry, "all")
    + nounDeclReasonHtml(entry)
    + "</div></div>";
}
function bindNounCaseToggles(root) {
  if (!root) return;
  root.querySelectorAll(".noun-cases-toggle").forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      const body = btn.parentElement ? btn.parentElement.querySelector(".noun-cases-body") : null;
      if (!body) return;
      const open = body.hidden;
      body.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.firstChild.textContent = (open ? "▾ " : "▸ ") + t(open ? "casesHide" : "casesToggle") + " — ";
    });
  });
}
function casesAllNouns() {
  if (casesNounCache) return casesNounCache;
  const out = [];
  LEVELS.forEach(l => {
    const ordered = typeof coreOrderedWords === "function" ? coreOrderedWords(l.words) : l.words;
    ordered.forEach((w, idx) => {
      if (w.a === "der" || w.a === "die" || w.a === "das" || w.a === "der/die") {
        out.push({ w: w, level: l.number, idx: idx, entry: nounCaseEntryFor(w, l.number) });
      }
    });
  });
  out.sort((x, y) => x.level - y.level || x.idx - y.idx || x.w.d.localeCompare(y.w.d, "de"));
  casesNounCache = out;
  return out;
}
function casesFilteredNouns() {
  casesNormalizeState();
  const q = casesState.query.trim().toLowerCase();
  return casesAllNouns().filter(item => {
    if (casesState.gender !== "all" && item.w.a !== casesState.gender && !(item.w.a === "der/die" && (casesState.gender === "der" || casesState.gender === "die"))) return false;
    if (casesState.level !== "all" && item.level !== parseInt(casesState.level, 10)) return false;
    if (casesState.cats.length && !caseEntryPatterns(item.entry).some(id => casesState.cats.indexOf(id) !== -1)) return false;
    if (!q) return true;
    const w = item.w;
    return w.d.toLowerCase().indexOf(q) !== -1
      || (w.f || "").indexOf(casesState.query.trim()) !== -1
      || (w.e || "").toLowerCase().indexOf(q) !== -1
      || (w.fp || "").indexOf(casesState.query.trim()) !== -1;
  });
}
function casesContent() {
  return (window.CASES_CONTENT && typeof window.CASES_CONTENT === "object") ? window.CASES_CONTENT : { cases: [], gender: [], examples: [], article_table: [] };
}
function casesArticleTableHtml() {
  const rows = (casesContent().article_table || []).map(r => {
    const focusCls = casesState.focus !== "all" && CASE_DE[casesState.focus] === r.case ? " class=\"case-row-focus\"" : "";
    return "<tr" + focusCls + "><td class=\"case-name case-name-de-text\" dir=\"ltr\" lang=\"de\" style=\"white-space:nowrap;overflow-wrap:normal;word-break:keep-all\">" + escapeHtml(r.case) + "</td><td dir=\"ltr\" lang=\"de\"><span class=\"case-art\" style=\"color: var(--der)\">" + escapeHtml(r.der) + "</span></td><td dir=\"ltr\" lang=\"de\"><span class=\"case-art\" style=\"color: var(--die)\">" + escapeHtml(r.die) + "</span></td><td dir=\"ltr\" lang=\"de\"><span class=\"case-art\" style=\"color: var(--das)\">" + escapeHtml(r.das) + "</span></td><td dir=\"ltr\" lang=\"de\">" + escapeHtml(r.plural) + "</td></tr>";
  }).join("");
  return casesFormsBlock("<div class=\"grammar-table-wrap case-table-wrap case-table-wrap-fit\"><table class=\"grammar-table case-table case-table-fit case-article-table case-table-cols-4\" dir=\"ltr\" lang=\"de\"><colgroup><col class=\"case-col-name\"><col class=\"case-col-data\"><col class=\"case-col-data\"><col class=\"case-col-data\"><col class=\"case-col-data\"></colgroup><thead><tr><th dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\">" + escapeHtml(t("cases")) + "</th><th dir=\"ltr\" lang=\"de\">der</th><th dir=\"ltr\" lang=\"de\">die</th><th dir=\"ltr\" lang=\"de\">das</th><th dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\">" + escapeHtml(t("casePlural")) + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>");
}
function casesPartId() {
  return casesState.part === "words" || casesState.part === "quiz" ? casesState.part : "teach";
}
function casesViewTitle(part) {
  const p = part === "words" || part === "quiz" ? part : "teach";
  const label = p === "words" ? t("casesPartWords") : p === "quiz" ? t("casesQuizTitle") : t("casesPartTeach");
  return t("cases") + " — " + label;
}
function casesViewSub(part) {
  if (part === "words") return t("casesPartWordsSub", { n: num(casesAllNouns().length), g: num(CASE_PATTERNS.length) });
  if (part === "quiz") {
    const prog = casesQuizProgress();
    return t("casesQuizProgress", { a: num(prog.done), b: num(prog.total), p: num(prog.total ? Math.round((prog.done / prog.total) * 100) : 0) });
  }
  return t("casesPartTeachSub");
}
function casesViewHeaderHtml(part) {
  return "<div class=\"today-section cases-section\" id=\"casesTop\"><div class=\"today-section-title\">"
    + escapeHtml(casesViewTitle(part)) + "</div>"
    + casesP(casesViewSub(part)) + "</div>";
}
function syncCasesMenuActive() {
  const part = casesMode ? casesPartId() : "";
  document.querySelectorAll("[data-cases-open]").forEach(b => {
    const on = b.dataset.casesOpen === part;
    b.classList.toggle("active", on);
    b.classList.toggle("side-btn-accent", on);
    if (on) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
}
function casesTeachSectionHtml(id, titleHtml, bodyHtml) {
  return "<section class=\"cases-section cases-teach-section cases-plain-section\" style=\"border:none;background:transparent;box-shadow:none;padding:0;display:grid;gap:12px;min-width:0\" id=\"casesTeach-" + escapeHtml(id) + "\">"
    + "<h3 class=\"today-section-title cases-teach-title\">" + titleHtml + "</h3>"
    + "<div class=\"cases-teach-body\">" + bodyHtml + "</div></section>";
}
function casesPatternRulesHtml() {
  const counts = casePatternCounts();
  return CASE_PATTERNS.map(p =>
    "<div class=\"cases-pattern-teach\"><div class=\"cases-subtitle\">" + casesDeSpan(p.de) + " — "
    + casesLocSpan(casePatternTitle(p)) + " (" + escapeHtml(num(counts[p.id] || 0)) + ")</div>"
    + casesP(casesFa() ? p.rule_fa : p.rule_en) + "</div>").join("");
}
function casesTeachData() {
  const c = casesContent();
  return (c.teach && typeof c.teach === "object") ? c.teach : {};
}
function casesTeachLabel(k) {
  const td = casesTeachData();
  const labels = td.labels && td.labels[casesLang()];
  return (labels && labels[k]) || k;
}
function casesTeachSub(title) {
  return "<div class=\"cases-subtitle cases-teach-sub\" dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + escapeHtml(title) + "</div>";
}
function casesTeachList(items) {
  if (!items || !items.length) return "";
  return casesExplainBlock("<ul style=\"margin:0;padding-inline-start:22px;display:grid;gap:6px;min-width:0\">"
    + items.map(item => "<li style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + casesRichText(item) + "</li>").join("") + "</ul>", "cases-teach-list");
}
function casesExampleCardHtml(ex, extra) {
  const fa = casesFa();
  const audio = caseAudioButtons(ex.de);
  return "<div class=\"example " + (extra ? "cases-teach-example" : "cases-example") + "\" style=\"min-width:0\">"
    + casesFormsBlock(escapeHtml(ex.de), "example-de")
    + (audio ? "<div class=\"card-actions cases-card-actions cases-example-audio\">" + audio + "</div>" : "")
    + (fa ? "<div class=\"grammar-explain example-fa\" dir=\"rtl\" lang=\"fa\">" + casesRichText(ex.fa || "") + "</div>" : "")
    + "<div class=\"grammar-explain example-en\" dir=\"ltr\" lang=\"en\">" + escapeHtml(ex.en || "") + "</div>"
    + casesExplainBlock((ex.case ? casesDeSpan(CASE_DE[ex.case] || "") + " — " : "") + casesRichText(fa ? ex.why_fa : (ex.why_en || ex.why_fa)), extra ? "cases-teach-why" : "cases-why")
    + "</div>";
}
function casesJourneyHtml() {
  const td = casesTeachData();
  const fa = casesFa();
  if (!td.journey || !td.journey.length) return "";
  return casesTeachSub(casesTeachLabel("journey")) + td.journey.map(noun =>
    "<div class=\"cases-rule cases-journey-card\" style=\"min-width:0\">"
    + "<div class=\"cases-subtitle\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + casesDeSpan(noun.base) + " — " + casesLocSpan(fa ? noun.gender_fa : noun.gender_en) + "</div>"
    + (noun.rows || []).map(row =>
      "<div class=\"cases-journey-row\" style=\"display:grid;gap:4px;min-width:0;padding-block:6px;border-bottom:1px solid var(--line)\">"
      + "<div style=\"display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;min-width:0\">" + casesDeSpan(CASE_DE[row.case] || "")
      + "<bdi class=\"de-inline\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;overflow-wrap:break-word;word-break:normal\">" + escapeHtml(row.phrase) + "</bdi>"
      + caseAudioButtons(row.phrase) + "</div>"
      + casesFormsBlock(escapeHtml(row.de), "example-de")
      + casesExplainBlock(casesRichText(fa ? row.fa : row.en), "cases-journey-why")
      + "</div>").join("")
    + "</div>").join("");
}
function casesCaseArticleHtml(caseId) {
  const c = casesContent();
  const row = (c.article_table || []).find(r => r.case === CASE_DE[caseId]);
  if (!row) return "";
  const cells = [["der", row.der], ["die", row.die], ["das", row.das], [t("casePlural"), row.plural]];
  return casesFormsBlock("<div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr));gap:8px;min-width:0\">"
    + cells.map(pair => "<div style=\"min-width:0;overflow-wrap:break-word;word-break:normal;text-align:center\">"
      + "<bdi dir=\"" + (pair[0] === t("casePlural") ? casesDir() : "ltr") + "\" lang=\"" + (pair[0] === t("casePlural") ? casesLang() : "de") + "\" style=\"unicode-bidi:isolate;display:block\">" + escapeHtml(pair[0]) + "</bdi>"
      + "<bdi class=\"case-art\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;display:block;font-weight:800;font-size:1.1rem\">" + escapeHtml(pair[1]) + "</bdi></div>").join("")
    + "</div>", "cases-case-articles");
}
function casesMistakeHtml(mistake) {
  if (!mistake) return "";
  const fa = casesFa();
  return casesTeachSub(casesTeachLabel("mistake"))
    + "<div class=\"cases-rule cases-mistake\" style=\"min-width:0\">"
    + casesExplainBlock(casesRichText(casesTeachLabel("wrong") + ":") + " " + casesDeSpan(mistake.wrong), "cases-mistake-wrong")
    + casesExplainBlock(casesRichText(casesTeachLabel("right") + ":") + " " + casesDeSpan(mistake.right), "cases-mistake-right")
    + casesP(fa ? mistake.fa : mistake.en)
    + "</div>";
}
function casesCheckHtml(caseId, check) {
  if (!check) return "";
  const fa = casesFa();
  return casesTeachSub(casesTeachLabel("check"))
    + "<div class=\"cases-rule cases-mini-check\" style=\"min-width:0\" data-cases-check=\"" + escapeHtml(caseId) + "\">"
    + casesP(fa ? check.q_fa : check.q_en)
    + casesFormsBlock(escapeHtml(check.de), "cases-check-de")
    + "<div class=\"cases-chips\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,72px),1fr));gap:8px;min-width:0\">"
    + (check.options || []).map((opt, i) => "<button type=\"button\" class=\"picker-chip cases-chip cases-check-opt\" style=\"min-width:0;width:100%;justify-content:center;text-align:center;white-space:normal;overflow-wrap:break-word;word-break:normal\" dir=\"ltr\" lang=\"de\" data-cases-check-opt=\"" + i + "\" aria-pressed=\"false\">" + escapeHtml(opt) + "</button>").join("")
    + "</div>"
    + "<div class=\"cases-check-feedback\" role=\"status\" aria-live=\"polite\" hidden></div>"
    + "</div>";
}
function casesGroupedExamplesHtml(caseId) {
  const c = casesContent();
  const td = casesTeachData();
  const fa = casesFa();
  const all = (c.examples || []).filter(ex => ex.case === caseId);
  const groups = (td.example_groups && td.example_groups[caseId]) || [];
  const used = {};
  let html = "";
  groups.forEach(group => {
    const items = (group.des || []).map(de => all.find(ex => ex.de === de)).filter(Boolean);
    if (!items.length) return;
    items.forEach(ex => { used[ex.de] = true; });
    html += casesTeachSub(fa ? group.fa : group.en) + items.map(ex => casesExampleCardHtml(ex, false)).join("");
  });
  const rest = all.filter(ex => !used[ex.de]);
  if (rest.length) html += rest.map(ex => casesExampleCardHtml(ex, false)).join("");
  const extra = td.cases && td.cases[caseId] && td.cases[caseId].extra_examples;
  if (extra && extra.length) html += extra.map(ex => casesExampleCardHtml(Object.assign({ case: caseId }, ex), true)).join("");
  return html;
}
function casesExplainHtml() {
  const c = casesContent();
  const td = casesTeachData();
  const fa = casesFa();
  const nav = [["article", casesTeachLabel("navWhy")]]
    .concat((c.cases || []).map(cs => ["case-" + cs.id, cs.de]))
    .concat([["examples", casesTeachLabel("navSummary")], ["gender", casesTeachLabel("navGender")], ["patterns", casesTeachLabel("navPatterns")]]);
  let html = "<div class=\"cases-section cases-teach-nav-section cases-plain-section\" style=\"border:none;background:transparent;box-shadow:none;padding:0;min-width:0\"><div class=\"cases-chips cases-teach-nav\" role=\"group\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,104px),1fr));gap:8px;min-width:0\">"
    + nav.map(pair => "<button type=\"button\" class=\"picker-chip cases-chip cases-chip-grid" + (String(pair[0]).indexOf("case-") === 0 ? " cases-case-chip" : "") + "\" style=\"min-width:0;width:100%;justify-content:center;text-align:center;" + (String(pair[0]).indexOf("case-") === 0 ? "white-space:nowrap;overflow-wrap:normal;word-break:keep-all;padding-inline:6px" : "white-space:normal;overflow-wrap:break-word;word-break:normal") + "\" data-cases-teach-jump=\"" + escapeHtml(pair[0]) + "\"" + (String(pair[0]).indexOf("case-") === 0 ? " dir=\"ltr\" lang=\"de\"" : " dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\"") + ">" + escapeHtml(pair[1]) + "</button>").join("")
    + "</div></div>";
  const whyParas = fa ? (td.why_fa || []) : (td.why_en || []);
  const genderLinkParas = fa ? (td.gender_link_fa || []) : (td.gender_link_en || []);
  html += casesTeachSectionHtml("article",
    escapeHtml(casesTeachLabel("step1")),
    whyParas.map(p => casesP(p)).join("")
    + casesP(fa ? (c.intro_fa || "") : (c.intro_en || c.intro_fa || ""))
    + casesTeachSub(casesTeachLabel("step2"))
    + genderLinkParas.map(p => casesP(p)).join("")
    + casesJourneyHtml());
  (c.cases || []).forEach((cs, idx) => {
    const extra = (td.cases && td.cases[cs.id]) || {};
    const body = fa ? (cs.body_fa || []) : (cs.body_en || cs.body_fa || []);
    const level = fa ? extra.level_fa : extra.level_en;
    html += casesTeachSectionHtml("case-" + cs.id,
      escapeHtml(casesTeachLabel("step3") + " " + num(idx + 1) + ": ") + casesDeSpan(cs.de) + " — " + casesLocSpan(fa ? cs.fa : cs.en),
      (level ? casesExplainBlock(casesRichText(level), "cases-case-level") : "")
      + casesTeachSub(casesTeachLabel("why"))
      + (extra.why_fa || extra.why_en ? casesP(fa ? extra.why_fa : extra.why_en) : "")
      + casesTeachSub(casesTeachLabel("question"))
      + casesExplainBlock(casesRichText(fa ? cs.question_fa : cs.question_en), "cases-question")
      + casesTeachSub(casesTeachLabel("triggers"))
      + casesTeachList(fa ? extra.triggers_fa : extra.triggers_en)
      + casesTeachSub(casesTeachLabel("when"))
      + body.map(p => casesP(p)).join("")
      + casesTeachSub(casesTeachLabel("articleHere"))
      + casesCaseArticleHtml(cs.id)
      + casesTeachSub(casesTeachLabel("examples"))
      + casesGroupedExamplesHtml(cs.id)
      + casesMistakeHtml(extra.mistake)
      + casesCheckHtml(cs.id, extra.check));
  });
  html += casesTeachSectionHtml("examples",
    escapeHtml(casesTeachLabel("step4")),
    casesTeachSub(t("casesArticleTable"))
    + casesArticleTableHtml()
    + casesTeachSub(casesTeachLabel("decide"))
    + casesTeachList(fa ? td.decide_fa : td.decide_en)
    + casesTeachSub(casesTeachLabel("traps"))
    + casesTeachList(fa ? td.traps_fa : td.traps_en));
  let genderBody = casesP(fa ? (c.gender_intro_fa || "") : (c.gender_intro_en || c.gender_intro_fa || ""));
  (c.gender || []).forEach(g => {
    genderBody += "<div class=\"cases-gender-block\"><div class=\"cases-subtitle\"><bdi class=\"case-art de-inline\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;color: var(--" + escapeHtml(g.art) + ")\">" + escapeHtml(g.art) + "</bdi> — " + casesLocSpan(fa ? g.title_fa : g.title_en) + "</div>"
      + (g.rules || []).map(r => {
        const deLabel = r.de && (fa || !/[\u0600-\u06FF]/.test(r.de)) ? casesFormsBlock(escapeHtml(r.de), "cases-rule-de") : "";
        return "<div class=\"cases-rule\">" + deLabel + casesExplainBlock(casesRichText(fa ? r.fa : (r.en || "")), "cases-rule-why") + "</div>";
      }).join("")
      + "</div>";
  });
  html += casesTeachSectionHtml("gender", escapeHtml(casesTeachLabel("step5")), genderBody);
  const patternsLead = fa ? (td.patterns_lead_fa || []) : (td.patterns_lead_en || []);
  html += casesTeachSectionHtml("patterns",
    escapeHtml(casesTeachLabel("step5b")),
    patternsLead.map(p => casesP(p)).join("") + casesPatternRulesHtml());
  return html;
}
function casesNounCardHtml(item) {
  const w = item.w;
  const artClass = w.a === "der/die" ? "der die" : w.a;
  const artColor = w.a === "der/die" ? "die" : w.a;
  const pluralText = item.entry && item.entry.plural ? "die " + item.entry.plural : (w.p || "");
  const meta = (w.i ? "<bdi class=\"ipa de-inline cases-ipa\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;overflow-wrap:break-word;word-break:normal;color:var(--text-1);opacity:1;font-weight:600\">" + escapeHtml(w.i) + "</bdi>" : "")
    + (w.i && pluralText ? " <span class=\"cases-meta-sep\" aria-hidden=\"true\">·</span> " : "") + (pluralText ? "<bdi class=\"plural de-inline\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;overflow-wrap:break-word;word-break:normal;color:var(--text-1);opacity:1\">" + escapeHtml(t("plural")) + ": " + escapeHtml(pluralText) + "</bdi>" : "");
  return "<article class=\"cases-noun cases-noun-card card " + escapeHtml(artClass) + "\">"
    + "<div class=\"card-head\"><bdi class=\"word de-inline\" dir=\"ltr\" lang=\"de\" style=\"unicode-bidi:isolate;overflow-wrap:anywhere\"><span class=\"word-art\" style=\"color: var(--" + escapeHtml(artColor) + ")\">" + escapeHtml(capFirst(w.a)) + "</span> " + escapeHtml(w.d) + "</bdi>"
    + "<span class=\"level-badge\">" + escapeHtml(t("levelWord") + " " + num(item.level)) + "</span></div>"
    + "<div class=\"card-actions cases-card-actions\">" + caseAudioButtons(casesBasePhrase(w, item.entry)) + "</div>"
    + (meta ? "<div class=\"meta cases-card-meta\">" + meta + "</div>" : "")
    + (casesFa() && w.fp ? "<div class=\"pron-row cases-card-pron\"><span class=\"fp\" dir=\"rtl\" lang=\"fa\">" + escapeHtml(t("fpLabel")) + ": " + escapeHtml(w.fp) + "</span></div>" : "")
    + "<div class=\"divider\"></div>"
    + (casesFa()
      ? "<div class=\"fa cases-card-meaning\" dir=\"rtl\" lang=\"fa\">" + casesRichText(w.f || "") + "</div>"
        + (w.e ? "<div class=\"en cases-card-meaning-en\" dir=\"ltr\" lang=\"en\">" + escapeHtml(w.e) + "</div>" : "")
      : "<div class=\"en cases-card-meaning\" dir=\"ltr\" lang=\"en\">" + escapeHtml(w.e || "") + "</div>")
    + nounGenderReasonHtml(item.entry)
    + (item.entry && (item.entry.sg || item.entry.sg_m || item.entry.pl) ? nounCaseTableHtml(item.entry, casesState.focus) : "<div class=\"cases-nodata\">" + escapeHtml(t("casesNoData")) + "</div>")
    + nounDeclReasonHtml(item.entry)
    + "</article>";
}
function casesSelectedCatsHtml() {
  if (!casesState.cats.length) return "";
  return casesState.cats.map(id => {
    const pattern = casePatternById(id);
    if (!pattern) return "";
    return "<div class=\"cases-pattern-rule cases-selected-cat\"><div class=\"cases-subtitle\">" + casesDeSpan(pattern.de) + " — " + casesLocSpan(casePatternTitle(pattern)) + "</div>"
      + casesP(casesFa() ? pattern.rule_fa : pattern.rule_en)
      + casePatternExamplesHtml(pattern.id) + "</div>";
  }).join("");
}
function casesCatSelectHtml() {
  const counts = casePatternCounts();
  const draft = Array.isArray(casesState.catDraft) ? casesState.catDraft : casesState.cats.slice();
  const rows = CASE_PATTERNS.map(p => {
    const on = draft.indexOf(p.id) !== -1;
    return "<button type=\"button\" class=\"cases-cat-option" + (on ? " selected" : "") + "\" data-cases-cat-toggle=\"" + escapeHtml(p.id) + "\" aria-pressed=\"" + on + "\">"
      + "<span class=\"cases-cat-check\" aria-hidden=\"true\">" + (on ? "<svg class=\"icon-anim\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>" : "") + "</span>"
      + "<span class=\"cases-cat-option-text\"><span class=\"cases-cat-option-title\">" + casesDeSpan(p.de) + " — " + casesLocSpan(casePatternTitle(p)) + "</span>"
      + "<span class=\"cases-cat-option-rule\">" + casesRichText(casesFa() ? p.rule_fa : p.rule_en) + "</span></span>"
      + "<span class=\"cases-cat-count\">" + escapeHtml(num(counts[p.id] || 0)) + "</span></button>";
  }).join("");
  return "<div class=\"today-section cases-section cases-cat-select\" id=\"casesCatSelect\">"
    + "<div class=\"today-section-title\">" + escapeHtml(casesTx("casesCatsTitle")) + "</div>"
    + casesP(casesTx("casesCatsHint"))
    + "<div class=\"cases-count-line\">" + escapeHtml(draft.length ? casesTx("casesCatsSelected", { n: num(draft.length) }) : casesTx("casesCatsNone")) + "</div>"
    + "<div class=\"cases-cat-actions\">"
    + "<button type=\"button\" class=\"quiz-btn cases-cat-action\" id=\"casesCatsSelectAll\">" + escapeHtml(casesTx("casesCatsSelectAll")) + "</button>"
    + "<button type=\"button\" class=\"quiz-btn cases-cat-action\" id=\"casesCatsClear\">" + escapeHtml(casesTx("casesCatsClear")) + "</button></div>"
    + "<div class=\"cases-cat-options\">" + rows + "</div>"
    + "<div class=\"cases-cat-actions cases-cat-actions-main\">"
    + "<button type=\"button\" class=\"quiz-btn cases-cat-action\" id=\"casesCatsBack\">" + escapeHtml(casesTx("casesCatsBack")) + "</button>"
    + "<button type=\"button\" class=\"quiz-next cases-cat-action cases-cat-apply\" id=\"casesCatsApply\">" + escapeHtml(casesTx("casesCatsApply")) + "</button></div>"
    + "</div>";
}
function casesBrowseHtml() {
  casesNormalizeState();
  if (casesState.catPage) return casesCatSelectHtml();
  const all = casesAllNouns();
  const filtered = casesFilteredNouns();
  const pages = Math.max(1, Math.ceil(filtered.length / CASES_PAGE_SIZE));
  if (casesState.page >= pages) casesState.page = pages - 1;
  if (casesState.page < 0) casesState.page = 0;
  const start = casesState.page * CASES_PAGE_SIZE;
  const pageItems = filtered.slice(start, start + CASES_PAGE_SIZE);
  const genderChips = [["all", t("catAll")], ["der", "der"], ["die", "die"], ["das", "das"]].map(pair =>
    "<button type=\"button\" class=\"picker-chip cases-chip cases-chip-grid" + (casesState.gender === pair[0] ? " active" : "") + "\" style=\"min-width:0;width:100%;justify-content:center;text-align:center;white-space:normal;overflow-wrap:break-word;word-break:normal\" data-cases-gender=\"" + pair[0] + "\"" + (pair[0] === "all" ? " dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\"" : " dir=\"ltr\" lang=\"de\"") + ">" + escapeHtml(pair[1]) + "</button>").join("");
  const focusChips = [["all", t("catAll")], ["nom", "Nominativ"], ["akk", "Akkusativ"], ["dat", "Dativ"], ["gen", "Genitiv"]].map(pair =>
    "<button type=\"button\" class=\"picker-chip cases-chip cases-chip-grid cases-case-chip" + (casesState.focus === pair[0] ? " active" : "") + "\" style=\"min-width:0;width:100%;justify-content:center;text-align:center;white-space:nowrap;overflow-wrap:normal;word-break:keep-all;padding-inline:6px\" data-cases-focus=\"" + pair[0] + "\"" + (pair[0] === "all" ? " dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\"" : " dir=\"ltr\" lang=\"de\"") + ">" + escapeHtml(pair[1]) + "</button>").join("");
  const levelOptions = "<option value=\"all\"" + (casesState.level === "all" ? " selected" : "") + ">" + escapeHtml(t("allLevels")) + "</option>"
    + LEVELS.map(l => "<option value=\"" + l.number + "\"" + (String(l.number) === String(casesState.level) ? " selected" : "") + ">" + escapeHtml(t("levelWord") + " " + num(l.number)) + "</option>").join("");
  const catsSummary = casesState.cats.length
    ? casesTx("casesCatsSelected", { n: num(casesState.cats.length) })
    : casesTx("casesCatsAll");
  const selectedChips = casesState.cats.map(id => {
    const pattern = casePatternById(id);
    return pattern ? "<span class=\"cases-selected-chip\" style=\"flex-wrap:wrap;min-width:0\">" + casesDeSpan(pattern.de) + " — " + casesLocSpan(casePatternTitle(pattern)) + "</span>" : "";
  }).join("");
  let html = "<div class=\"cases-section cases-browse cases-plain-section\" style=\"border:none;background:transparent;box-shadow:none;padding:0;display:grid;gap:12px;min-width:0\" id=\"casesBrowse\">"
    + casesP(t("casesPatternHint"))
    + "<div class=\"cases-cats-row\"><button type=\"button\" class=\"quiz-btn cases-cats-btn\" id=\"casesCatsOpen\">" + escapeHtml(casesTx("casesCatsBtn")) + " — " + escapeHtml(catsSummary) + "</button>"
    + (selectedChips ? "<div class=\"cases-selected-chips\">" + selectedChips + "</div>" : "") + "</div>"
    + "<div class=\"cases-count-line cases-browse-count\" dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\" style=\"display:block;min-width:0;overflow-wrap:break-word;word-break:normal\"><bdi style=\"unicode-bidi:isolate\">" + escapeHtml(t("casesCount", { a: num(filtered.length), b: num(all.length) })) + "</bdi></div>"
    + "<div class=\"cases-search-wrap\" style=\"display:grid;min-width:0\"><input type=\"search\" id=\"casesSearch\" dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\" style=\"width:100%;min-width:0;box-sizing:border-box\" placeholder=\"" + escapeHtml(t("casesSearchPh")) + "\" value=\"" + escapeHtml(casesState.query) + "\" autocomplete=\"off\" autocorrect=\"off\" autocapitalize=\"off\" spellcheck=\"false\" aria-label=\"" + escapeHtml(t("casesSearchPh")) + "\"></div>"
    + "<div class=\"cases-filter-label\">" + escapeHtml(t("casesGenderFilter")) + "</div><div class=\"cases-chips cases-chips-grid\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,72px),1fr));gap:8px;min-width:0\">" + genderChips + "</div>"
    + "<div class=\"cases-filter-label\">" + escapeHtml(t("casesFocusFilter")) + "</div><div class=\"cases-chips cases-chips-grid cases-focus-chips\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,104px),1fr));gap:8px;min-width:0\">" + focusChips + "</div>"
    + "<label class=\"cases-level-label\">" + escapeHtml(t("levelWord")) + " <select id=\"casesLevel\" class=\"cases-level-select\">" + levelOptions + "</select></label>"
    + casesSelectedCatsHtml()
    + "<div class=\"cases-card-list\">";
  if (!pageItems.length) {
    html += "<div class=\"cases-empty cases-empty-state\"><div class=\"cases-empty-title\">" + escapeHtml(t("emptyTitle")) + "</div>"
      + casesP(casesTx("casesEmptySub"))
      + "<button type=\"button\" class=\"quiz-btn cases-clear-filters\" id=\"casesClearFilters\">" + escapeHtml(casesTx("casesClearFilters")) + "</button></div>";
  }
  pageItems.forEach(item => { html += casesNounCardHtml(item); });
  html += "</div>"
    + "<div class=\"cases-pager\">"
    + "<button type=\"button\" class=\"quiz-btn\" id=\"casesPrev\" " + (casesState.page <= 0 ? "disabled" : "") + ">" + escapeHtml(t("casesPrev")) + "</button>"
    + "<span class=\"cases-page-info\">" + escapeHtml(t("casesPage", { a: num(casesState.page + 1), b: num(pages) })) + "</span>"
    + "<button type=\"button\" class=\"quiz-btn\" id=\"casesNext\" " + (casesState.page >= pages - 1 ? "disabled" : "") + ">" + escapeHtml(t("casesNext")) + "</button>"
    + "</div></div>";
  return html;
}
function renderCasesView() {
  casesNormalizeState();
  const grid = $("grid");
  if (!grid) return;
  const empty = $("empty");
  if (empty) empty.style.display = "none";
  grid.style.display = "";
  const part = casesPartId();
  const body = part === "words" ? casesBrowseHtml() : part === "quiz" ? casesQuizHtml() : casesExplainHtml();
  grid.innerHTML = "<div class=\"today-wrap cases-wrap\">" + casesViewHeaderHtml(part) + body + "</div>";
  const countEl = $("count");
  if (countEl) countEl.textContent = casesViewTitle(part);
  if (activeLevel && activeLevel.number === 0) activeLevel.title = casesViewTitle(part);
  syncCasesMenuActive();
  if (typeof syncNavCurrent === "function") syncNavCurrent("cases:" + part);
  bindCasesTeach();
  bindCasesBrowse();
  bindCasesQuiz();
}
function bindCasesTeach() {
  const grid = $("grid");
  if (!grid) return;
  grid.querySelectorAll("[data-cases-teach-jump]").forEach(b => {
    b.addEventListener("click", () => {
      const el = $("casesTeach-" + b.dataset.casesTeachJump);
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  grid.querySelectorAll("[data-cases-check]").forEach(box => {
    const td = casesTeachData();
    const check = td.cases && td.cases[box.dataset.casesCheck] && td.cases[box.dataset.casesCheck].check;
    if (!check) return;
    box.querySelectorAll("[data-cases-check-opt]").forEach(btn => {
      btn.addEventListener("click", () => {
        const picked = parseInt(btn.dataset.casesCheckOpt, 10);
        const ok = picked === check.answer;
        if (typeof playFeedback === "function") {
          try { playFeedback(ok ? "correct" : "wrong"); } catch (e) { btn.dataset.soundError = "1"; }
        }
        box.querySelectorAll("[data-cases-check-opt]").forEach(other => {
          const isPicked = other === btn;
          other.classList.toggle("active", isPicked);
          other.setAttribute("aria-pressed", String(isPicked));
        });
        const feedback = box.querySelector(".cases-check-feedback");
        if (!feedback) return;
        feedback.hidden = false;
        feedback.innerHTML = casesExplainBlock(casesRichText(casesFa() ? (ok ? check.ok_fa : check.no_fa) : (ok ? check.ok_en : check.no_en)), ok ? "cases-check-ok" : "cases-check-no");
      });
    });
  });
}
function bindCasesBrowse() {
  const grid = $("grid");
  if (!grid) return;
  const catsOpen = $("casesCatsOpen");
  if (catsOpen) catsOpen.addEventListener("click", () => {
    casesState.catDraft = casesState.cats.slice();
    casesState.catPage = true;
    renderCasesView();
    scrollToCasesBrowse();
  });
  grid.querySelectorAll("[data-cases-cat-toggle]").forEach(b => {
    b.addEventListener("click", () => {
      const id = b.dataset.casesCatToggle;
      const draft = Array.isArray(casesState.catDraft) ? casesState.catDraft.slice() : casesState.cats.slice();
      const i = draft.indexOf(id);
      if (i === -1) draft.push(id);
      else draft.splice(i, 1);
      casesState.catDraft = draft;
      renderCasesView();
    });
  });
  const selectAll = $("casesCatsSelectAll");
  if (selectAll) selectAll.addEventListener("click", () => {
    casesState.catDraft = CASE_PATTERNS.map(p => p.id);
    renderCasesView();
  });
  const clearCats = $("casesCatsClear");
  if (clearCats) clearCats.addEventListener("click", () => {
    casesState.catDraft = [];
    renderCasesView();
  });
  const backCats = $("casesCatsBack");
  if (backCats) backCats.addEventListener("click", () => {
    casesState.catDraft = null;
    casesState.catPage = false;
    renderCasesView();
    scrollToCasesBrowse();
  });
  const applyCats = $("casesCatsApply");
  if (applyCats) applyCats.addEventListener("click", () => {
    casesState.cats = Array.isArray(casesState.catDraft) ? casesState.catDraft.slice() : casesState.cats.slice();
    casesState.catDraft = null;
    casesState.catPage = false;
    casesState.page = 0;
    renderCasesView();
    scrollToCasesBrowse();
  });
  const clearFilters = $("casesClearFilters");
  if (clearFilters) clearFilters.addEventListener("click", () => {
    casesState.cats = [];
    casesState.gender = "all";
    casesState.focus = "all";
    casesState.level = "all";
    casesState.query = "";
    casesState.page = 0;
    renderCasesView();
    scrollToCasesBrowse();
  });
  grid.querySelectorAll("[data-cases-gender]").forEach(b => {
    b.addEventListener("click", () => { casesState.gender = b.dataset.casesGender; casesState.page = 0; renderCasesView(); scrollToCasesBrowse(); });
  });
  grid.querySelectorAll("[data-cases-focus]").forEach(b => {
    b.addEventListener("click", () => { casesState.focus = b.dataset.casesFocus; renderCasesView(); scrollToCasesBrowse(); });
  });
  const levelSel = $("casesLevel");
  if (levelSel) levelSel.addEventListener("change", () => { casesState.level = levelSel.value; casesState.page = 0; renderCasesView(); scrollToCasesBrowse(); });
  const search = $("casesSearch");
  if (search) {
    let timer = null;
    search.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        casesState.query = search.value || "";
        casesState.page = 0;
        renderCasesView();
        const again = $("casesSearch");
        if (again) {
          again.focus();
          const v = again.value;
          again.setSelectionRange(v.length, v.length);
        }
      }, 200);
    });
  }
  const prev = $("casesPrev");
  if (prev) prev.addEventListener("click", () => { casesState.page--; renderCasesView(); scrollToCasesBrowse(); });
  const next = $("casesNext");
  if (next) next.addEventListener("click", () => { casesState.page++; renderCasesView(); scrollToCasesBrowse(); });
}
function scrollToCasesBrowse() {
  const el = $("casesBrowse") || $("casesCatSelect");
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
}
function scrollToCasesTop() {
  const el = $("casesTop");
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
}
function openCases(part) {
  const target = part === "words" || part === "quiz" ? part : "teach";
  navPush("cases:" + target, navCurrentRestore());
  resetViewState();
  closeQuiz();
  casesMode = true;
  casesNormalizeState();
  casesState.catPage = false;
  casesState.catDraft = null;
  casesState.part = target;
  recordLastView("cases:" + target);
  setTopbarIcon("cases");
  activeLevel = { number: 0, title: casesViewTitle(target), subtitle: casesViewSub(target), color: "gray", words: [] };
  document.querySelectorAll(".level-tile").forEach(x => x.classList.remove("active"));
  const toolbar = document.querySelector(".toolbar");
  if (toolbar) toolbar.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const mr = document.querySelector(".meta-row");
  if (mr) mr.style.display = "none";
  if (typeof setSectionOpen === "function") setSectionOpen("cases", true);
  renderCasesView();
  if (typeof syncNavCurrent === "function") syncNavCurrent("cases:" + target);
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

const CASE_PATTERNS = [
  { id: "gen_s", de: "Genitiv -s", fa: "مالکیت با -s", en: "Genitive -s", rule_fa: "اسم مذکر یا خنثی قوی است و در حالت ملکی مفرد فقط -s می‌گیرد: des Manns نمی‌گوییم، اما des Wassers و des Lehrers درست است. مفعولی و غیرمستقیم مفرد خود اسم عوض نمی‌شود، فقط حرف تعریف عوض می‌شود.", rule_en: "Strong masculine or neuter noun whose genitive singular adds only -s, as in des Wassers and des Lehrers. The noun itself stays unchanged in accusative and dative singular; only the article changes." },
  { id: "gen_es", de: "Genitiv -es", fa: "مالکیت با -es", en: "Genitive -es", rule_fa: "اسم مذکر یا خنثی قوی است و در حالت ملکی مفرد -es می‌گیرد، بیشتر وقتی اسم یک هجا دارد یا به صدای خش‌دار ختم می‌شود: des Mannes، des Hauses، des Arztes.", rule_en: "Strong masculine or neuter noun whose genitive singular adds -es, mostly with one syllable or a hissing final sound: des Mannes, des Hauses, des Arztes." },
  { id: "weak", de: "N-Deklination", fa: "مذکر ضعیف (N-Deklination)", en: "Weak masculine (N-declension)", rule_fa: "اسم مذکر ضعیف است: در مفعولی، غیرمستقیم و ملکی مفرد -en یا -n می‌گیرد: der Student، den Studenten، dem Studenten، des Studenten. بیشتر این اسم‌ها شخص یا جانور مذکرند.", rule_en: "Weak masculine noun: accusative, dative and genitive singular take -en or -n: der Student, den Studenten, dem Studenten, des Studenten. Most of these name male people or animals." },
  { id: "feminine", de: "Feminin", fa: "مؤنث: اسم ثابت، حرف تعریف متغیر", en: "Feminine: noun unchanged", rule_fa: "اسم مؤنث در مفرد هیچ‌وقت عوض نمی‌شود؛ فقط حرف تعریف عوض می‌شود: die Frau، die Frau، der Frau، der Frau. پس در مفرد مؤنث فقط دو صورت حرف تعریف را باید بلد باشی: die و der.", rule_en: "A feminine noun never changes in the singular; only the article changes: die Frau, die Frau, der Frau, der Frau. So in the feminine singular you only need two article forms: die and der." },
  { id: "dat_pl_n", de: "Dativ Plural +n", fa: "غیرمستقیم جمع با +n", en: "Dative plural +n", rule_fa: "در حالت غیرمستقیم جمع، اگر جمع اسم به -n یا -s ختم نشود، یک -n به آخرش اضافه می‌شود: die Männer، اما den Männern. جمع‌های بیگانه با پایان -a یا -i استثنا هستند و -n نمی‌گیرند: den Praktika، den Tempi. حرف تعریف غیرمستقیم جمع همیشه den است.", rule_en: "In the dative plural, add -n unless the plural already ends in -n or -s: die Männer, but den Männern. Retained foreign plurals in -a or -i are the exception and take no -n: den Praktika, den Tempi. The dative plural article is always den." },
  { id: "no_plural", de: "Ohne Plural", fa: "بدون جمع", en: "No plural", rule_fa: "این اسم در معنای آموزش‌داده‌شده جمع ندارد و فقط مفرد به کار می‌رود؛ پس فقط چهار صورت مفرد آن را یاد بگیر.", rule_en: "This noun has no plural in the sense taught here and is used only in the singular, so learn only its four singular forms." },
  { id: "plural_only", de: "Nur Plural", fa: "فقط جمع", en: "Plural only", rule_fa: "این اسم در معنای آموزش‌داده‌شده فقط جمع به کار می‌رود و با die یاد گرفته می‌شود: die Eltern، den Eltern، der Eltern.", rule_en: "This noun is used only in the plural in the sense taught here and is learned with die: die Eltern, den Eltern, der Eltern." },
  { id: "dual", de: "der/die", fa: "دو جنسیتی (مذکر و مؤنث)", en: "Dual gender (der/die)", rule_fa: "این اسم هم برای مرد با der و هم برای زن با die به کار می‌رود و مثل صفت صرف می‌شود: der Jugendliche، die Jugendliche، جمع هر دو die Jugendlichen.", rule_en: "This noun is used with der for a man and die for a woman and declines like an adjective: der Jugendliche, die Jugendliche, plural die Jugendlichen for both." },
  { id: "subst_adj", de: "Substantiviertes Adjektiv", fa: "صفت اسم‌شده", en: "Substantivized adjective", rule_fa: "این کلمه در اصل صفت است که اسم شده و بعد از حرف تعریف معین مثل صفت صرف می‌شود: der Deutsche، den Deutschen، dem Deutschen، des Deutschen؛ جمع die Deutschen.", rule_en: "This word is originally an adjective turned into a noun and declines like an adjective after the definite article: der Deutsche, den Deutschen, dem Deutschen, des Deutschen; plural die Deutschen." },
  { id: "exceptions", de: "Ausnahmen", fa: "استثناها و صورت‌های خاص", en: "Exceptions and special forms", rule_fa: "این گروه صورت‌های خاص دارد: مثل Herz با dem Herzen و des Herzens، گروه مخلوط -ns مثل des Namens، جمع‌های بیگانه با پایان -a یا -i مثل die Praktika و den Praktika، اسم‌های خاص و عبارت‌های ثابت. صورت هر اسم را از توضیح اختصاصی خودش یاد بگیر.", rule_en: "This group has special forms: Herz with dem Herzen and des Herzens, the mixed -ns group as in des Namens, retained foreign plurals in -a or -i as in die Praktika and den Praktika, proper names and fixed phrases. Learn each noun from its own explanation." }
];
function caseNounForm(phrase) {
  if (!phrase) return "";
  const i = phrase.indexOf(" ");
  return i === -1 ? phrase : phrase.slice(i + 1);
}
function caseEntryPatterns(entry) {
  if (!entry) return [];
  const out = [];
  const a = entry.a || "";
  const d = entry.d || "";
  const sg = entry.sg || null;
  const pl = entry.pl || null;
  const decl = entry.decl_en || "";
  if (a === "der/die") out.push("dual");
  if (decl.indexOf("declines like an adjective") !== -1) out.push("subst_adj");
  if (sg && !pl) out.push("no_plural");
  if (pl && !sg && !entry.sg_m) out.push("plural_only");
  if (pl && caseNounForm(pl.dat) !== caseNounForm(pl.nom)) out.push("dat_pl_n");
  if (a === "die" && sg && CASE_IDS.every(id => caseNounForm(sg[id]) === d)) out.push("feminine");
  if (decl.indexOf("weak masculine") !== -1) out.push("weak");
  if ((a === "der" || a === "das") && sg && decl.indexOf("weak masculine") === -1) {
    const gen = caseNounForm(sg.gen);
    if (gen === d + "s") out.push("gen_s");
    else if (gen === d + "es" || gen === d + "ses") out.push("gen_es");
  }
  const sgArt = sg && sg.nom ? sg.nom.split(" ")[0] : "";
  if (decl.indexOf("retained foreign") !== -1 || decl.indexOf("mixed -ns") !== -1 || decl.indexOf("irregular") !== -1
    || decl.indexOf("fixed phrase") !== -1 || decl.indexOf("adjective takes") !== -1
    || d === "Herz" || d === "Herr"
    || ((a === "der" || a === "das") && sg && caseNounForm(sg.gen) === d)
    || (sg && caseNounForm(sg.nom) !== d && decl.indexOf("declines like an adjective") === -1)
    || (sg && (a === "der" || a === "die" || a === "das") && sgArt !== a)) out.push("exceptions");
  return out;
}
function casePatternCounts() {
  const counts = {};
  CASE_PATTERNS.forEach(p => { counts[p.id] = 0; });
  casesAllNouns().forEach(item => {
    caseEntryPatterns(item.entry).forEach(id => { counts[id] = (counts[id] || 0) + 1; });
  });
  return counts;
}
function casePatternById(id) {
  return CASE_PATTERNS.find(p => p.id === id) || null;
}
function casePatternTitle(p) {
  return casesFa() ? p.fa : p.en;
}

const CASES_QUIZ_COUNT = 10;
const CASES_QUIZ_MODES = ["mixed"].concat(CASE_PATTERNS.map(p => p.id));
let casesQuiz = null;
function casesQuizModeTitle(mode) {
  if (mode === "mixed") return t("casesQuizMixed");
  const p = casePatternById(mode);
  return p ? casePatternTitle(p) : mode;
}
function casesQuizProgress() {
  const stats = (typeof loadQuizStats === "function") ? loadQuizStats() : {};
  let done = 0;
  CASES_QUIZ_MODES.forEach(mode => {
    const st = stats["cases-quiz-" + mode];
    if (st && typeof st.best === "number") done += Math.max(0, Math.min(CASES_QUIZ_COUNT, st.best));
  });
  return { done: done, total: CASES_QUIZ_MODES.length * CASES_QUIZ_COUNT, modes: CASES_QUIZ_MODES.length };
}
function caseEntryBlocks(entry) {
  const blocks = [];
  const add = (id, key, block) => blocks.push({ id: id, label: t(key), labelFa: casesT("fa", key), labelEn: casesT("en", key), block: block });
  if (entry.sg_m) add("sg_m", "caseSingularM", entry.sg_m);
  if (entry.sg_f) add("sg_f", "caseSingularF", entry.sg_f);
  if (entry.sg) add("sg", "caseSingular", entry.sg);
  if (entry.pl) add("pl", "casePlural", entry.pl);
  return blocks.filter(b => b.block && CASE_IDS.some(id => b.block[id]));
}
function caseQuizDistractors(entry, blockId, caseId, correct) {
  const out = [];
  const seen = {};
  seen[correct] = true;
  const push = (v) => { if (v && !seen[v]) { seen[v] = true; out.push(v); } };
  const blocks = caseEntryBlocks(entry);
  blocks.forEach(b => { CASE_IDS.forEach(id => { if (!(b.id === blockId && id === caseId)) push(b.block[id]); }); });
  const parts = correct.split(" ");
  if (parts.length > 1) {
    const rest = parts.slice(1).join(" ");
    ["der", "die", "das", "den", "dem", "des"].forEach(art => push(art + " " + rest));
  }
  return shuffle(out).slice(0, 3);
}
function caseQuizWhyBoth(entry, extraFa, extraEn) {
  return {
    fa: (extraFa ? extraFa + " " : "") + (entry.decl_fa || ""),
    en: (extraEn ? extraEn + " " : "") + (entry.decl_en || entry.decl_fa || "")
  };
}
function caseQuizWhy(entry, caseId, extraFa, extraEn) {
  const both = caseQuizWhyBoth(entry, extraFa, extraEn);
  return casesFa() ? both.fa : both.en;
}
const CASE_GAP_FRAMES = {
  nom: [
    { de: "___ ist hier.", fa: "اینجا فاعل جمله لازم است، پس حالت فاعلی (Nominativ) می‌آید.", en: "The subject of the sentence is needed here, so the nominative is used." },
    { de: "___ ist wichtig.", fa: "اینجا فاعل جمله لازم است، پس حالت فاعلی (Nominativ) می‌آید.", en: "The subject of the sentence is needed here, so the nominative is used." }
  ],
  akk: [
    { de: "Ich sehe ___.", fa: "فعل sehen مفعول مستقیم می‌خواهد، پس حالت مفعولی (Akkusativ) می‌آید.", en: "The verb sehen takes a direct object, so the accusative is used." },
    { de: "Das ist für ___.", fa: "حرف اضافهٔ für همیشه مفعولی (Akkusativ) می‌خواهد.", en: "The preposition für always takes the accusative." },
    { de: "Ich komme ohne ___.", fa: "حرف اضافهٔ ohne همیشه مفعولی (Akkusativ) می‌خواهد.", en: "The preposition ohne always takes the accusative." },
    { de: "Wir gehen durch ___.", fa: "حرف اضافهٔ durch همیشه مفعولی (Akkusativ) می‌خواهد.", en: "The preposition durch always takes the accusative." }
  ],
  dat: [
    { de: "Ich gehe mit ___.", fa: "حرف اضافهٔ mit همیشه غیرمستقیم (Dativ) می‌خواهد.", en: "The preposition mit always takes the dative." },
    { de: "Er wohnt bei ___.", fa: "حرف اضافهٔ bei همیشه غیرمستقیم (Dativ) می‌خواهد.", en: "The preposition bei always takes the dative." },
    { de: "Das kommt von ___.", fa: "حرف اضافهٔ von همیشه غیرمستقیم (Dativ) می‌خواهد.", en: "The preposition von always takes the dative." },
    { de: "Sie kommt aus ___.", fa: "حرف اضافهٔ aus همیشه غیرمستقیم (Dativ) می‌خواهد.", en: "The preposition aus always takes the dative." },
    { de: "Er steht ___ gegenüber.", fa: "gegenüber همیشه غیرمستقیم (Dativ) می‌خواهد و بعد از اسم می‌آید.", en: "gegenüber always takes the dative and comes after the noun." }
  ],
  gen: [
    { de: "Wegen ___ bleiben wir zu Hause.", fa: "حرف اضافهٔ wegen در آلمانی معیار ملکی (Genitiv) می‌خواهد.", en: "The preposition wegen takes the genitive in standard German." },
    { de: "Während ___ war es still.", fa: "حرف اضافهٔ während در آلمانی معیار ملکی (Genitiv) می‌خواهد.", en: "The preposition während takes the genitive in standard German." },
    { de: "Trotz ___ gehen wir weiter.", fa: "حرف اضافهٔ trotz در آلمانی معیار ملکی (Genitiv) می‌خواهد.", en: "The preposition trotz takes the genitive in standard German." }
  ]
};
function buildCasesQuizQuestions(mode) {
  let pool = casesAllNouns().filter(item => item.entry && caseEntryBlocks(item.entry).length);
  if (mode !== "mixed") pool = pool.filter(item => caseEntryPatterns(item.entry).indexOf(mode) !== -1);
  const picked = [];
  while (pool.length && picked.length < CASES_QUIZ_COUNT) {
    shuffle(pool).forEach(item => { if (picked.length < CASES_QUIZ_COUNT) picked.push(item); });
  }
  const types = shuffle(["form", "gap", "identify", "form", "gap", "identify", "form", "gap", "identify", "form"]);
  const questions = [];
  picked.forEach((pickedItem, idx) => {
    let item = pickedItem;
    let entry = item.entry;
    let blocks = caseEntryBlocks(entry);
    let type = types[idx % types.length];
    let block = blocks[Math.floor(Math.random() * blocks.length)];
    let caseId = CASE_IDS[Math.floor(Math.random() * CASE_IDS.length)];
    if (type === "identify") {
      let cells = [];
      blocks.forEach(b => CASE_IDS.forEach(id => { if (b.block[id]) cells.push({ block: b, caseId: id, phrase: b.block[id] }); }));
      let unique = cells.filter(c => cells.filter(x => x.phrase === c.phrase).length === 1);
      if (!unique.length) {
        const capable = shuffle(pool).find(cand => {
          const cb = caseEntryBlocks(cand.entry);
          const cc = [];
          cb.forEach(b => CASE_IDS.forEach(id => { if (b.block[id]) cc.push(b.block[id]); }));
          return cc.some(ph => cc.filter(x => x === ph).length === 1);
        });
        if (capable) {
          item = capable;
          entry = capable.entry;
          blocks = caseEntryBlocks(entry);
          cells = [];
          blocks.forEach(b => CASE_IDS.forEach(id => { if (b.block[id]) cells.push({ block: b, caseId: id, phrase: b.block[id] }); }));
          unique = cells.filter(c => cells.filter(x => x.phrase === c.phrase).length === 1);
        }
      }
      if (!unique.length) type = "form";
      else {
        const c = unique[Math.floor(Math.random() * unique.length)];
        block = c.block;
        caseId = c.caseId;
      }
    }
    const correct = block.block[caseId];
    const nounLabel = entry.a + " " + entry.d;
    if (type === "identify") {
      const options = shuffle(CASE_IDS.map(id => CASE_DE[id] + " — " + caseLabel(id)));
      const correctOpt = CASE_DE[caseId] + " — " + caseLabel(caseId);
      const promptFa = casesT("fa", "casesQuizIdentify", { phrase: correct, noun: nounLabel, num: block.labelFa });
      const promptEn = casesT("en", "casesQuizIdentify", { phrase: correct, noun: nounLabel, num: block.labelEn });
      const why = caseQuizWhyBoth(entry,
        "«" + correct + "» صورت " + CASE_DE[caseId] + " (" + caseLabelIn("fa", caseId) + ") از «" + nounLabel + "» در " + block.labelFa + " است.",
        "“" + correct + "” is the " + CASE_DE[caseId] + " (" + caseLabelIn("en", caseId) + ") of “" + nounLabel + "” in the " + block.labelEn.toLowerCase() + ".");
      questions.push({
        type: type, item: item, entry: entry, blockId: block.id, caseId: caseId, phrase: correct, nounLabel: nounLabel,
        prompt: casesFa() ? promptFa : promptEn, promptFa: promptFa, promptEn: promptEn,
        options: options, correctIndex: options.indexOf(correctOpt), optionsDir: "ltr",
        explain: casesFa() ? why.fa : why.en, explainFa: why.fa, explainEn: why.en
      });
      return;
    }
    const ds = caseQuizDistractors(entry, block.id, caseId, correct);
    if (ds.length < 3) return;
    const options = shuffle([correct].concat(ds));
    if (type === "gap") {
      const frames = CASE_GAP_FRAMES[caseId];
      const frame = frames[Math.floor(Math.random() * frames.length)];
      const subFa = casesT("fa", "casesQuizGapSub", { noun: nounLabel, num: block.labelFa });
      const subEn = casesT("en", "casesQuizGapSub", { noun: nounLabel, num: block.labelEn });
      const why = caseQuizWhyBoth(entry,
        frame.fa + " پاسخ درست «" + correct + "» است.",
        frame.en + " The correct answer is “" + correct + "”.");
      questions.push({
        type: type, item: item, entry: entry, blockId: block.id, caseId: caseId, phrase: correct, nounLabel: nounLabel,
        prompt: frame.de, promptFa: frame.de, promptEn: frame.de,
        sub: casesFa() ? subFa : subEn, subFa: subFa, subEn: subEn,
        options: options, correctIndex: options.indexOf(correct), optionsDir: "ltr",
        explain: casesFa() ? why.fa : why.en, explainFa: why.fa, explainEn: why.en
      });
    } else {
      const promptFa = casesT("fa", "casesQuizForm", { noun: nounLabel, kase: CASE_DE[caseId] + " (" + caseLabelIn("fa", caseId) + ")", num: block.labelFa });
      const promptEn = casesT("en", "casesQuizForm", { noun: nounLabel, kase: CASE_DE[caseId] + " (" + caseLabelIn("en", caseId) + ")", num: block.labelEn });
      const why = caseQuizWhyBoth(entry,
        "صورت " + CASE_DE[caseId] + " از «" + nounLabel + "» در " + block.labelFa + " می‌شود «" + correct + "».",
        "The " + CASE_DE[caseId] + " of “" + nounLabel + "” in the " + block.labelEn.toLowerCase() + " is “" + correct + "”.");
      questions.push({
        type: type, item: item, entry: entry, blockId: block.id, caseId: caseId, phrase: correct, nounLabel: nounLabel,
        prompt: casesFa() ? promptFa : promptEn, promptFa: promptFa, promptEn: promptEn,
        sub: casesFa() ? (item.w.f || "") : (item.w.e || ""), subFa: item.w.f || "", subEn: item.w.e || "",
        options: options, correctIndex: options.indexOf(correct), optionsDir: "ltr",
        explain: casesFa() ? why.fa : why.en, explainFa: why.fa, explainEn: why.en
      });
    }
  });
  return questions;
}
function casesQuizHtml() {
  const counts = casePatternCounts();
  const prog = casesQuizProgress();
  const pct = prog.total ? Math.round((prog.done / prog.total) * 100) : 0;
  const mode = casesState.quizMode || "mixed";
  const chips = CASES_QUIZ_MODES.map(m => {
    const n = m === "mixed" ? casesAllNouns().length : (counts[m] || 0);
    return "<button type=\"button\" class=\"picker-chip cases-chip cases-chip-grid" + (mode === m ? " active" : "") + "\" style=\"min-width:0;width:100%;justify-content:center;text-align:center;white-space:normal;overflow-wrap:break-word;word-break:normal\" data-cases-quiz-mode=\"" + m + "\"><span class=\"cases-chip-label\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + casesRichText(casesQuizModeTitle(m)) + "</span> <span class=\"cases-chip-count\" style=\"flex:0 0 auto\">(" + escapeHtml(num(n)) + ")</span></button>";
  }).join("");
  let html = "<div class=\"cases-section cases-quiz cases-plain-section\" style=\"border:none;background:transparent;box-shadow:none;padding:0;display:grid;gap:12px;min-width:0\" id=\"casesQuiz\">"
    + casesP(t("casesQuizIntro"))
    + "<div class=\"cases-chips cases-chips-grid cases-quiz-chips\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:8px;min-width:0\">" + chips + "</div>";
  if (!casesQuiz) {
    html += "<div class=\"cases-quiz-actions\"><button type=\"button\" class=\"quiz-next cases-quiz-start\" id=\"casesQuizStart\">" + escapeHtml(t("casesQuizStart", { n: num(CASES_QUIZ_COUNT) })) + "</button></div>";
  } else if (casesQuiz.finished) {
    const total = casesQuiz.questions.length;
    const scorePct = total ? Math.round((casesQuiz.score / total) * 100) : 0;
    html += "<div class=\"cases-quiz-result\" style=\"min-width:0\"><div class=\"cases-quiz-score\" dir=\"" + casesDir() + "\" lang=\"" + casesLang() + "\" style=\"display:block;min-width:0;overflow-wrap:break-word;word-break:normal;text-align:center\"><bdi style=\"unicode-bidi:isolate\">" + escapeHtml(t("casesQuizResult", { a: num(casesQuiz.score), b: num(total), p: num(scorePct) })) + "</bdi></div>"
      + "<div class=\"cases-quiz-actions\"><button type=\"button\" class=\"quiz-next cases-quiz-start\" id=\"casesQuizStart\">" + escapeHtml(t("casesQuizAgain")) + "</button></div></div>";
  } else {
    const q = casesQuiz.questions[casesQuiz.index];
    const total = casesQuiz.questions.length;
    html += "<div class=\"cases-quiz-panel\" id=\"casesQuizPanel\">"
      + "<div class=\"cases-quiz-head\" style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:space-between;min-width:0\"><span class=\"cases-quiz-mode-label\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\">" + casesRichText(casesQuizModeTitle(casesQuiz.mode)) + "</span> <span class=\"cases-quiz-step\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\"><bdi style=\"unicode-bidi:isolate\">" + escapeHtml(t("casesQuizStep", { a: num(casesQuiz.index + 1), b: num(total), s: num(casesQuiz.score) })) + "</bdi></span></div>"
      + (casesQuiz.index > 0 ? "<div class=\"quiz-progress cases-quiz-progress\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"" + Math.round((casesQuiz.index / total) * 100) + "\"><div class=\"quiz-progress-fill\" style=\"width: " + Math.round((casesQuiz.index / total) * 100) + "%\"></div></div>" : "")
      + (q.type === "gap"
        ? casesFormsBlock(escapeHtml(q.prompt), "cases-quiz-prompt")
        : casesExplainBlock(casesRichText(q.prompt), "cases-quiz-prompt") + casesFormsBlock(escapeHtml(q.type === "identify" ? q.phrase : (q.nounLabel || "")), "cases-quiz-forms"))
      + (q.sub ? casesExplainBlock(casesRichText(q.sub), "cases-quiz-sub") : "")
      + "<div class=\"quiz-options cases-quiz-options\">"
      + q.options.map((opt, i) => {
        let cls = "quiz-option";
        let dis = "";
        if (q.chosen !== null && q.chosen !== undefined) {
          dis = " disabled";
          if (i === q.correctIndex) cls += " correct";
          else if (i === q.chosen) cls += " wrong";
        }
        const optHtml = q.type === "identify"
          ? casesDeSpan(opt.split(" — ")[0]) + (opt.indexOf(" — ") !== -1 ? " — " + casesLocSpan(opt.split(" — ").slice(1).join(" — ")) : "")
          : casesDeSpan(opt);
        return "<button type=\"button\" class=\"" + cls + " cases-quiz-opt\" style=\"min-width:0;overflow-wrap:break-word;word-break:normal\" data-cases-quiz-opt=\"" + i + "\" dir=\"ltr\" lang=\"de\"" + dis + "><span class=\"quiz-option-num\">" + escapeHtml(num(i + 1)) + "</span><span>" + optHtml + "</span></button>";
      }).join("")
      + "</div>";
    if (q.chosen !== null && q.chosen !== undefined) {
      const ok = q.chosen === q.correctIndex;
      html += "<div class=\"quiz-feedback " + (ok ? "ok" : "bad") + " cases-quiz-feedback\" id=\"casesQuizFeedback\" role=\"status\" aria-live=\"polite\">"
        + casesExplainBlock(escapeHtml(ok ? t("fbCorrect") : t("fbWrong")), "quiz-feedback-title")
        + casesExplainBlock(casesRichText(q.explain), "quiz-feedback-text")
        + casesFormsBlock(casesDeSpan(q.phrase) + caseAudioButtons(q.phrase), "cases-quiz-audio")
        + "</div>"
        + "<div class=\"cases-quiz-actions\"><button type=\"button\" class=\"quiz-next\" id=\"casesQuizNext\">" + escapeHtml(casesQuiz.index === total - 1 ? t("seeResult") : t("nextQuestion")) + "</button></div>";
    }
    html += "</div>";
  }
  html += "</div>";
  return html;
}
function startCasesQuiz() {
  const mode = casesState.quizMode || "mixed";
  const questions = buildCasesQuizQuestions(mode);
  if (!questions.length) return;
  casesQuiz = { mode: mode, questions: questions, index: 0, score: 0, finished: false };
  renderCasesView();
  scrollCasesQuizQuestion();
}
function recordCasesMistake(q, idx) {
  try {
    if (typeof window === "undefined" || !window.DeVocMistakes || typeof window.DeVocMistakes.record !== "function") return;
    const dePart = (v) => q.type === "identify" ? String(v || "").split(" — ")[0] : v;
    window.DeVocMistakes.record({
      source: "cases-quiz",
      key: q.type + "|" + (q.nounLabel || (q.entry.a + " " + q.entry.d)) + "|" + q.blockId + "|" + q.caseId,
      prompt: q.prompt,
      promptFa: q.promptFa || q.prompt,
      promptEn: q.promptEn || q.prompt,
      chosen: dePart(q.options[idx]),
      correct: dePart(q.options[q.correctIndex]),
      explanationFa: q.explainFa || q.explain || "",
      explanationEn: q.explainEn || q.explain || "",
      audioKey: q.phrase || "",
      skill: "cases",
      options: q.type === "identify" ? CASE_IDS.map(id => CASE_DE[id]) : q.options.slice()
    });
  } catch (e) { return; }
}
function answerCasesQuiz(idx) {
  if (!casesQuiz || casesQuiz.finished) return;
  const q = casesQuiz.questions[casesQuiz.index];
  if (q.chosen !== null && q.chosen !== undefined) return;
  q.chosen = idx;
  if (idx === q.correctIndex) {
    casesQuiz.score += 1;
    if (typeof playFeedback === "function") playFeedback("correct");
    if (typeof awardAction === "function") awardAction("quizCorrect");
  } else {
    recordCasesMistake(q, idx);
    if (typeof playFeedback === "function") playFeedback("wrong");
  }
  renderCasesView();
  scrollCasesQuizFeedback();
}
function nextCasesQuiz() {
  if (!casesQuiz) return;
  if (casesQuiz.index < casesQuiz.questions.length - 1) {
    casesQuiz.index += 1;
  } else {
    casesQuiz.finished = true;
    if (typeof saveBestScore === "function") saveBestScore("cases-quiz-" + casesQuiz.mode, casesQuiz.score, casesQuiz.questions.length);
    if (typeof awardAction === "function") awardAction("lessonComplete");
    if (typeof playFeedback === "function") playFeedback(casesQuiz.score === casesQuiz.questions.length ? "perfect" : "complete");
  }
  renderCasesView();
  scrollCasesQuizQuestion();
}
function casesQuizScrollBehavior() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}
function casesQuizChromeHeight(selector) {
  const el = document.querySelector(selector);
  if (!el) return 0;
  const style = window.getComputedStyle ? window.getComputedStyle(el) : null;
  if (style && (style.display === "none" || style.visibility === "hidden")) return 0;
  return el.offsetHeight || 0;
}
function casesQuizScrollTo(top) {
  window.scrollTo({ top: Math.max(0, top), behavior: casesQuizScrollBehavior() });
}
function scrollCasesQuizFeedback() {
  const feedback = $("casesQuizFeedback");
  const next = $("casesQuizNext");
  if (!feedback) return;
  const run = () => {
    const headerH = casesQuizChromeHeight(".topbar");
    const footerH = casesQuizChromeHeight(".bottom-nav");
    const margin = 12;
    const viewH = window.innerHeight || document.documentElement.clientHeight || 0;
    const fbRect = feedback.getBoundingClientRect();
    const nextRect = next ? next.getBoundingClientRect() : fbRect;
    const spanTop = Math.min(fbRect.top, nextRect.top);
    const spanBottom = Math.max(fbRect.bottom, nextRect.bottom);
    if (spanTop >= headerH + margin && spanBottom <= viewH - footerH - margin) return;
    const availableH = viewH - headerH - footerH - margin * 2;
    let target;
    if (spanBottom - spanTop <= availableH) {
      target = window.scrollY + spanBottom - (viewH - footerH - margin);
    } else {
      target = window.scrollY + fbRect.top - headerH - margin;
    }
    casesQuizScrollTo(Math.max(window.scrollY, target));
  };
  if (window.requestAnimationFrame) window.requestAnimationFrame(run);
  else run();
}
function scrollCasesQuizQuestion() {
  const el = $("casesQuizPanel") || document.querySelector(".cases-quiz-result") || $("casesQuiz");
  if (!el) return;
  const run = () => {
    const headerH = casesQuizChromeHeight(".topbar");
    const margin = 12;
    casesQuizScrollTo(window.scrollY + el.getBoundingClientRect().top - headerH - margin);
  };
  if (window.requestAnimationFrame) window.requestAnimationFrame(run);
  else run();
}
function scrollToCasesQuiz() {
  const el = $("casesQuiz");
  if (!el) return;
  const headerH = casesQuizChromeHeight(".topbar");
  const margin = 12;
  casesQuizScrollTo(window.scrollY + el.getBoundingClientRect().top - headerH - margin);
}
function bindCasesQuiz() {
  const grid = $("grid");
  if (!grid) return;
  grid.querySelectorAll("[data-cases-quiz-mode]").forEach(b => {
    b.addEventListener("click", () => { casesState.quizMode = b.dataset.casesQuizMode; casesQuiz = null; renderCasesView(); scrollToCasesQuiz(); });
  });
  const start = $("casesQuizStart");
  if (start) start.addEventListener("click", startCasesQuiz);
  grid.querySelectorAll("[data-cases-quiz-opt]").forEach(b => {
    b.addEventListener("click", () => answerCasesQuiz(parseInt(b.dataset.casesQuizOpt, 10)));
  });
  const next = $("casesQuizNext");
  if (next) next.addEventListener("click", nextCasesQuiz);
}
