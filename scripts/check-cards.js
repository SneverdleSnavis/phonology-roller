// Parser check: fills every built-in card with random rolls (dealing phoneme hands too) and prints the result,
// plus the named lists, tags and families the card list uses. Then it plays random games through the
// language profile (Phase 3), rolling only values that aren't crossed out, and reports any clash that
// still reaches a deck, any card left with nothing to roll, and how long the pile check takes. The game layer
// (Phase 7) is played too: power-ups become tokens (at most 3), Re-roll and Flip tokens change a random kept card,
// curses change the cards drawn while they last, and the deck is checked again after each change.
// Then the phoneme chart (Phase 9): fixed tests of the grid, the merges and card status, and a solver that tries to
// build a chart for each random deck, at the card count and at the end of the game, and reports any it can't.
// Usage: node scripts/check-cards.js [path/to/phonology-challenge.html] [games] [why]
//
// It pulls the pure parsing and rendering code out of the page (everything between
// 'use strict' and the Dice section) and runs it in Node, so no browser is needed.
const fs = require("fs");
const path = require("path");

const file = process.argv[2] || path.join(__dirname, "..", "phonology-challenge.html");
const GAMES = +(process.argv[3] || 30);
const WHY = process.argv[4] === "why";
const html = fs.readFileSync(file, "utf8");
const a = html.indexOf("'use strict';");
const b = html.indexOf("/* ---------- Dice");
if (a < 0 || b < 0) throw new Error("Couldn't find the parser section markers in " + file);

const harness = `
const WHY = ${WHY};
globalThis.matchMedia = () => ({ matches: false });
${html.slice(a, b)}
const { cards, problems, lists } = parseLibrary(DEFAULT_SOURCE);
console.log(cards.length + " cards" + (problems.length ? ", problems: " + JSON.stringify(problems) : ""));
for (const d of Object.values(lists)) {
  const uses = cards.reduce((n, c) => n + c.slots.filter((s) => s.list === d.name).length, 0);
  const typed = d.types ? " · types: " + d.options.map((o, i) => o + (d.types[i] ? "=" + d.types[i] : "")).join(", ") : "";
  console.log("@" + d.name.padEnd(9) + " " + d.options.length + " options, used " + uses + "x" + typed + (d.warnings.length ? "  !! " + d.warnings.join(" / ") : "") + (uses ? "" : "  !! not used"));
}
let warned = 0;
for (const c of cards) {
  const values = [];
  for (let i = 0; i < c.slots.length; i++) {
    const sl = c.slots[i];
    if (condState(sl.cond, values) === "unmet") { values[i] = { skipped: true }; continue; }
    if (sl.kind === "pool") {
      const hand = dealHand(sl, values.filter((v) => v && v.sym).map((v) => v.sym));
      if (!hand.length) { values[i] = { n: 0, of: 0, sym: null, label: "no phoneme" }; continue; }
      const n = rollValue(hand.length);
      values[i] = { n, of: hand.length, sym: hand[n - 1], label: phonemeLabel(hand[n - 1]) };
      continue;
    }
    let n;
    do { n = rollValue(sl.sides); } while (sl.options && n > sl.options.length);
    const label = sl.options ? sl.options[n - 1] : String(n * (sl.mult || 1) + (sl.offset || 0));
    values[i] = { n, label };
  }
  if (c.warnings.length) warned++;
  console.log(
    c.rank.padEnd(4) + " " + c.name.padEnd(26) + " | " + c.slots.map(dieName).join(" ").padEnd(18) + " | " +
    ruleText(c, values) + (c.warnings.length ? "  !! " + c.warnings.join(" / ") : "")
  );
}
console.log(warned + " card(s) with warnings");
const fams = {};
for (const c of cards) if (c.family) (fams[c.family] = fams[c.family] || []).push(c.name);
const tagged = {};
for (const c of cards) for (const k of Object.keys(c.tags)) tagged[k] = (tagged[k] || 0) + 1;
console.log("Tags: " + (Object.entries(tagged).map(([k, n]) => k + " on " + n).join(", ") || "none"));
console.log("Families: " + (Object.entries(fams).map(([f, n]) => f + " (" + n.join(", ") + ")").join("; ") || "none"));
const ids = new Set(cards.map((c) => c.id));
const lost = Object.values(RENAMED_IDS).filter((id) => !ids.has(id));
if (lost.length) console.log("!! RENAMED_IDS points at ids that no longer exist: " + lost.join(", "));
if (isLegacyDefault(DEFAULT_SOURCE)) console.log("!! DEFAULT_SOURCE is listed in LEGACY_DEFAULTS, so it would never load.");
const table = phonemes(), bands = {};
for (const p of table) bands[p.band] = (bands[p.band] || 0) + 1;
console.log(\`Phoneme table: \${table.length} of \${PHOIBLE_DATA.split(" ").filter(Boolean).length} PHOIBLE segments readable (\${Object.entries(bands).map(([b, n]) => n + " " + b).join(", ")}).\`);

// Cursed wording: every ceiling card under Exact count, and a few cards under Multiplier.
const fillRandom = (c) => { const v = []; c.slots.forEach((sl, i) => { if (condState(sl.cond, v) === "unmet") { v[i] = { skipped: true }; return; } const o = slotCandidates(sl, v, profileBase([], (id) => null, universeFrom(lists))); const x = o[rollValue(o.length) - 1]; v[i] = x ? (x.sym ? { n: x.n, label: x.label, sym: x.sym } : { n: x.n, label: x.label }) : { n: 0, sym: null, label: "none" }; }); return v; };
for (const c of cards.filter(isCeiling)) console.log("Exact count  | " + ruleText(cursedCard(c, [{ kind: "exact-count", name: "Exact count" }]), fillRandom(cursedCard(c, [{ kind: "exact-count", name: "Exact count" }]))));
for (const c of cards.filter((c) => cursesFor(c, [{ kind: "multiplier", name: "Multiplier", factor: 3 }]).length).slice(0, 4)) {
  const cc = cursedCard(c, [{ kind: "multiplier", name: "Multiplier", factor: 3 }]);
  console.log("Multiplier×3 | " + cc.slots.map(dieName).join(" ") + " | " + ruleText(cc, fillRandom(cc)));
}
const oddsCards = cards.filter((c) => cursesFor(c, [{ kind: "long-odds", name: "Long odds" }]).length);
console.log("Long odds acts on " + oddsCards.length + " cards: " + oddsCards.map((c) => c.name).join(", "));
for (const l of ["place", "manner", "vheight", "special"]) console.log("  @" + l + ": " + lists[l].options.map((o) => o + " " + (optionFreq({ list: l }, o) == null ? "?" : optionFreq({ list: l }, o).toFixed(0) + "%")).join(", "));

// Random games through the profile, with the game layer on: power-ups become tokens (at most 3), curses change
// the cards drawn while they last, and tokens are spent on kept cards at random.
const byId = new Map(cards.map((c) => [c.id, c])), uni = universeFrom(lists);
let worst = 0, forced = 0, crossed = 0, bad = 0, stuck = 0, keptN = 0;
const asideKinds = {}, mods = { tokens: 0, gaveUp: 0, changed: 0, curses: 0, cursedKept: 0, cleansed: 0, ended: 0 };
const cardFor = (id) => byId.get(id);
// Fills every empty slot of a card with a random value that isn't crossed out. null if one has nothing left.
function fill(card, values, base) {
  for (let i = 0; i < card.slots.length; i++) {
    if (values[i]) continue;
    if (condState(card.slots[i].cond, values) === "unmet") { values[i] = { skipped: true }; continue; }
    const st = slotChoices(card, values, i, base);
    crossed += st.crossed.length;
    if (!st.ok.length) { stuck++; console.log("!! nothing left to roll on " + card.name + (card.cursedBy ? " (cursed by " + card.cursedBy.map(curseLabel).join(", ") + ")" : "")); return null; }
    if (st.ok.length === 1 && st.crossed.length) forced++;
    const c = st.ok[rollValue(st.ok.length) - 1];
    values[i] = c.sym ? { n: c.n, label: c.label, sym: c.sym } : { n: c.n, label: c.label };
  }
  return values;
}
const chartDecks = [];
// A kept card whose prerequisite has left the deck, after a Re-roll or Flip, is allowed: the profile panel shows it.
let orphaned = 0;
const realClashes = (b) => { if (b.clashes.some((c) => c.key.startsWith("needs:"))) orphaned++; return b.clashes.filter((c) => !c.key.startsWith("needs:")); };
for (let g = 0; g < ${GAMES}; g++) {
  const deck = [];
  let tokens = [], curses = [];
  let pile = shuffle(cards.flatMap(copyIds));
  for (let turn = 0; turn < 30; turn++) {
    const t0 = Date.now();
    let base = profileBase(deck, cardFor, uni);
    const fams = new Map();
    deck.forEach((e) => { const c = byId.get(e.cardId); if (c && c.family) fams.set(c.family, e.name); });
    const drawn = (c) => cursedCard(c, cursesFor(c, curses));
    const open = pile.filter((id) => { const r = blockReason(drawn(byId.get(baseIdOf(id))), base, fams); if (r) asideKinds[r.kind] = (asideKinds[r.kind] || 0) + 1; return !r; });
    worst = Math.max(worst, Date.now() - t0);
    if (!open.length) break;
    const pid = open[0], card = drawn(byId.get(baseIdOf(pid)));
    pile = pile.filter((id) => id !== pid);
    // Spend a Re-roll, Flip or Cleanse token now and then.
    const tok = tokens[rollValue(tokens.length + 2) - 1];
    if (tok && tok.kind === "cleanse" && curses.length) { curses.splice(rollValue(curses.length) - 1, 1); tokens = tokens.filter((t) => t !== tok); mods.cleansed++; }
    if (tok && (tok.kind === "reroll" || tok.kind === "flip")) {
      const targets = modTargets(tok.kind, deck, cardFor, uni);
      if (targets.length) {
        tokens = tokens.filter((t) => t !== tok);
        const t = targets[rollValue(targets.length) - 1], sl = t.slots[rollValue(t.slots.length) - 1];
        const changed = changedSlots(t.card, sl.i);
        const values = clearSlots(t.values, changed);
        if (sl.flip) values[sl.i] = { n: sl.flip.n, label: sl.flip.label, flipped: tok.name };
        if (fill(t.card, values, t.base)) {
          deck[deck.indexOf(t.entry)] = changedEntry(t.entry, t.card, values, changed, tok.name);
          mods.changed++;
          const after = realClashes(profileBase(deck, cardFor, uni));
          if (after.length) { bad++; console.log("!! clash after " + tok.name + " changed " + t.card.name + ": " + after.map((c) => c.text).join(" / ")); }
        }
      }
    }
    // A token may have changed the deck since the pile was checked, so check the drawn card again, as the game does.
    base = profileBase(deck, cardFor, uni);
    fams.clear();
    deck.forEach((e) => { const c = byId.get(e.cardId); if (c && c.family) fams.set(c.family, e.name); });
    if (blockReason(card, base, fams)) continue;
    if (card.modifier) {
      if (tokens.length >= 3) { mods.gaveUp++; tokens.splice(rollValue(4) - 1, 1); }
      if (tokens.length < 3) { tokens.push({ kind: card.modifier, name: card.name }); mods.tokens++; }
      continue;
    }
    if (card.curse) {
      const values = fill(card, [], base) || [];
      const k = curseFrom(card, values);
      curses = curses.filter((x) => x.kind !== k.kind).concat(k);
      mods.curses++;
      continue;
    }
    const values = fill(card, [], base) || [];
    const e = { id: "e" + turn, cardId: card.id, name: card.name, createdAt: turn, rolled: rolledFacts(card, values), rolls: rollSummary(card, values) };
    if (card.cursedBy) { e.curse = card.cursedBy; mods.cursedKept++; }
    const syms = values.filter((v) => v && v.sym).map((v) => v.sym);
    if (syms.length) e.phonemes = syms;
    deck.push(e); keptN++;
    // The counters count kept cards; Exact count only the ceiling cards it changed.
    const hit = new Set((card.cursedBy || []).map((k) => k.kind));
    curses.forEach((k) => { if (k.kind !== "exact-count" || hit.has("exact-count")) k.left--; });
    mods.ended += curses.filter((k) => k.left <= 0).length;
    curses = curses.filter((k) => k.left > 0);
    const after = realClashes(profileBase(deck, cardFor, uni));
    if (after.length) { bad++; console.log("!! clash after keeping " + card.name + (card.cursedBy ? " (cursed)" : "") + ": " + after.map((c) => c.text).join(" / ")); }
    if (deck.length === BUILD_AT) chartDecks.push({ deck: deck.slice(), when: "at the card count" });
  }
  if (deck.length > BUILD_AT) chartDecks.push({ deck: deck.slice(), when: "at the end" });
}

// The phoneme chart (Phase 9): fixed tests of the grid, the merges and card status, then a chart for each random deck.
let chartTests = 0, chartFails = 0;
const T = (ok, msg) => { chartTests++; if (!ok) { chartFails++; console.log("!! chart: " + msg); } };
const eq = (got, want, msg) => T(JSON.stringify(got) === JSON.stringify(want), msg + ": got " + JSON.stringify(got) + ", want " + JSON.stringify(want));
const spotOf = (s) => { const x = chartSpot(describePhoneme(s)); return x.col + " " + x.row; };
for (const p of phonemes()) {
  const x = chartSpot(p);
  T(CHART_LINES[x.vowel ? "vcols" : "cols"].includes(x.col) && CHART_LINES[x.vowel ? "vrows" : "rows"].includes(x.row), "no place on the chart for /" + p.sym + "/: " + x.col + " " + x.row);
}
for (const [s, want] of Object.entries({ k: "velar plosive", w: "labial-velar glide", "ɥ": "labial-palatal glide", "kp": "labial-velar plosive", j: "palatal glide", "ɹ": "alveolar approximant", l: "alveolar lateral approximant", "ɬ": "alveolar lateral fricative", "ɺ": "alveolar lateral tap", "ɾ": "alveolar tap", r: "alveolar trill", "tʃ": "postalveolar affricate", "ǁ": "alveolar click", "ɓ": "bilabial plosive", "ʕ": "pharyngeal fricative", i: "front close", u: "back close" })) eq(spotOf(s), want, "spot of /" + s + "/");
eq(cellSort(["tʰ", "d", "t"]), ["t", "d", "tʰ"], "cell order");
eq(cellSort(["u", "ũ", "ɯ"]), ["ɯ", "u", "ũ"], "vowel cell order");
// Merged names. Each merge is also checked through a chart, so merging a merged line works too.
const named = (axis, ...lines) => { let c = newChart(); for (let i = 1; i < lines.length; i++) { const m = mergeCheck(c, axis, lines[0], lines[i]); if (!m.ok) return m.reason; c = mergeChart(c, axis, lines[0], lines[i]); } return lineTitle(axis, lineGroup(c, axis, lines[0])); };
for (const [axis, lines, want] of [
  ["cols", ["alveolar", "retroflex"], "coronal"], ["cols", ["dental", "alveolar"], "denti-alveolar"], ["cols", ["bilabial", "labiodental"], "labial"],
  ["cols", ["bilabial", "velar"], "peripheral"], ["cols", ["velar", "uvular"], "dorsal"], ["cols", ["velar", "labial-velar"], "velar"], ["cols", ["postalveolar", "alveolo-palatal"], "palato-alveolar"],
  ["cols", ["pharyngeal", "glottal"], "laryngeal"], ["cols", ["uvular", "glottal"], "guttural"],
  ["cols", ["alveolar", "velar"], "Alveolar and velar don’t form a natural class."],
  ["rows", ["approximant", "lateral approximant"], "liquid"], ["rows", ["approximant", "lateral approximant", "glide"], "approximant"], ["rows", ["glide", "approximant"], "approximant"],
  ["rows", ["trill", "tap"], "rhotic"], ["rows", ["trill", "tap", "glide"], "sonorant"], ["rows", ["plosive", "affricate"], "stop"], ["rows", ["plosive", "nasal"], "occlusive"],
  ["rows", ["plosive", "fricative"], "obstruent"], ["rows", ["fricative", "approximant"], "continuant"], ["rows", ["fricative", "lateral fricative"], "fricative"],
  ["rows", ["plosive", "trill"], "Plosive and trill don’t form a natural class."], ["rows", ["click", "plosive"], "Clicks don’t combine with anything."], ["rows", ["trill", "lateral tap"], "liquid"],
  ["vrows", ["close", "near-close"], "high"], ["vrows", ["close", "close-mid"], "non-low"], ["vrows", ["close", "open"], "Close and open don’t form a natural class."],
  ["vcols", ["front", "central"], "non-back"], ["vcols", ["front", "back"], "Front and back don’t form a natural class."],
]) eq(named(axis, ...lines), want, axis + " " + lines.join(" + "));
// The chart as displayed: only lines in use show, and merging can change the open cells.
const chartOf = (...sounds) => ({ ...newChart(), sounds });
let lay = chartLayout(chartOf("p", "t", "k", "m", "n")).consonants;
eq(lay.cols.map((c) => c.name), ["bilabial", "alveolar", "velar"], "columns in use");
eq(lay.rows.map((c) => c.name), ["plosive", "nasal"], "rows in use");
eq(lay.open, 1, "open cells");
const occl = mergeChart(chartOf("p", "t", "k", "m", "n"), "rows", "plosive", "nasal");
lay = chartLayout(occl).consonants;
eq([lay.rows.map((c) => c.name), lay.open, lay.cells.get("velar|plosive+nasal")], [["occlusive"], 0, ["k"]], "merged rows");
eq(chartLayout(splitChart(occl, "rows", "nasal")).consonants.open, 1, "splitting");
const cor = mergeChart(mergeChart(chartOf("t̪", "t", "ʈ"), "cols", "dental", "alveolar"), "cols", "alveolar", "retroflex");
eq(chartLayout(cor).consonants.cols.map((c) => c.name), ["coronal"], "merging a merged line");
eq(chartLayout(takeOutLine(cor, "cols", "retroflex")).consonants.cols.map((c) => c.name), ["denti-alveolar", "retroflex"], "taking one line out of a merge");
eq(chartLayout(takeOutLine(occl, "rows", "nasal")).consonants.rows.map((c) => c.name), ["plosive", "nasal"], "taking a line out of a pair splits it");
eq(mergePartners(chartOf("p", "t", "k"), "cols", "alveolar", chartLayout(chartOf("p", "t", "k")).consonants.cols).map((x) => [x.name, x.check.ok && x.check.name]), [["bilabial", false], ["velar", false]], "no partners for alveolar");
eq(mergePartners(chartOf("p", "t", "k"), "cols", "velar", chartLayout(chartOf("p", "t", "k")).consonants.cols).map((x) => [x.name, x.check.ok && x.check.name]), [["bilabial", "peripheral"], ["alveolar", false]], "partners for velar");
eq(chartLayout(mergeChart(chartOf("p", "t", "k"), "cols", "bilabial", "velar")).consonants.cols.map((c) => c.name), ["peripheral", "alveolar"], "a merged line sits where the first one was");
// The Finish screen's text: rows with their cells, merged names, and sounds in the order the chart shows them.
eq(chartText(chartOf("t", "p", "b", "m", "i", "u")).split(String.fromCharCode(10)), ["Consonants (4, 1 open cell)", "  plosive: bilabial p b; alveolar t", "  nasal: bilabial m", "Vowels (2, 0 open cells)", "  close: front i; back u"], "chart as text");
eq(chartText(occl).split(String.fromCharCode(10)).slice(1), ["  occlusive: bilabial p m; alveolar t n; velar k"], "merged chart as text");
eq(chartText(newChart()), "", "empty chart as text");
eq(chartOrder(chartOf("u", "k", "i", "p")), ["p", "k", "i", "u"], "sounds in chart order");
eq(cleanChart({ sounds: ["k", "k", "not a sound"], merges: { cols: [["alveolar", "velar"], ["dental", "alveolar"]] } }), { sounds: ["k"], merges: { cols: [["dental", "alveolar"]], rows: [], vrows: [], vcols: [] } }, "cleaning a saved chart");
// Card status. entryOf keeps a card with the given value for each slot, by its label; null skips a slot.
const byName = (name, nth) => cards.filter((c) => c.name === name)[nth || 0];
const entryOf = (card, labels, syms) => {
  const values = card.slots.map((s, i) => { if (labels[i] == null) return { skipped: true }; const k = s.options ? s.options.indexOf(labels[i]) : 0; return { n: k + 1, label: String(labels[i]) }; });
  return { id: "t" + card.id, cardId: card.id, name: card.name, category: card.category, rolled: rolledFacts(card, values), phonemes: syms };
};
const statusOf = (card, labels, sounds, syms, extra) => { const es = [entryOf(card, labels, syms)].concat(extra || []); return deckStatus(es, cardFor, sounds.sounds ? sounds : chartOf(...sounds)).cards[0]; };
const expectStatus = (name, labels, sounds, want, syms, nth, extra) => { const r = statusOf(byName(name, nth), labels, sounds, syms, extra); eq(r.status, want, name + " " + JSON.stringify(labels) + " with " + JSON.stringify(sounds.sounds || sounds) + " (" + r.why + ")"); };
expectStatus("Include place", ["do", 3, "velar"], ["k"], "waiting");
expectStatus("Include place", ["do", 3, "velar"], ["k", "ɡ", "ŋ"], "settled");
expectStatus("Include place", ["don't", null, "velar"], [], "settled");
expectStatus("Include place", ["don't", null, "velar"], ["k"], "broken");
expectStatus("Include place", ["do", 3, "dorsal"], ["c", "k"], "waiting");
expectStatus("Include place", ["do", 3, "dorsal"], ["c", "k", "q"], "settled");
expectStatus("Include place", ["do", 2, "palatal"], ["ɕ", "ç"], "settled");
expectStatus("Place limitations", [1, "velar"], ["k"], "settled");
expectStatus("Place limitations", [1, "velar"], ["k", "ɡ"], "broken");
expectStatus("Manner limitations", [1, "nasal"], ["m", "n"], "broken");
expectStatus("Place neutralization", ["uvular"], [], "waiting");
expectStatus("Place neutralization", ["uvular"], ["q"], "settled");
expectStatus("Consonant Count Small", [6], ["p", "t", "k"], "waiting");
expectStatus("Consonant Count Small", [3], ["p", "t", "k"], "settled");
expectStatus("Consonant Count Small", [2], ["p", "t", "k"], "broken");
expectStatus("Vowel Count Small", [2], ["i", "u", "a"], "broken");
expectStatus("Voicing", ["do", 4], ["p", "b", "t"], "waiting");
expectStatus("Voicing", ["do", 4], ["p", "b", "t", "d"], "settled");
expectStatus("Voicing", ["don't", null], ["p", "t"], "settled");
expectStatus("Voicing", ["don't", null], ["p", "b"], "broken");
expectStatus("Consonant gap", ["voiced", "velar", "plosive"], ["k", "p", "b"], "settled");
expectStatus("Consonant gap", ["voiced", "velar", "plosive"], ["k", "ɡ", "p", "b"], "broken");
expectStatus("Consonant gap", ["voiceless", "velar", "plosive"], ["kʰ", "p"], "settled");
expectStatus("Vowel gap", ["close", "back"], ["i", "ɔ"], "settled");
expectStatus("Vowel gap", ["close", "back"], ["i", "ɔ", "u"], "broken");
expectStatus("Include special", ["do", 1, "ejectives"], ["kʼ"], "settled");
expectStatus("Include special", ["do", 2, "semivowels"], ["j", "w"], "settled");
expectStatus("Include manner", ["do", 2, "lateral"], ["l", "ɬ"], "settled");
expectStatus("Include manner", ["do", 2, "approximant"], ["l", "j"], "settled");
expectStatus("Include place category", ["do", 2, "peripheral"], ["p", "k"], "settled");
expectStatus("Include place category", ["do", 1, "apical"], ["t"], "waiting");
expectStatus("Include place category", ["do", 1, "apical"], ["t̺"], "settled");
expectStatus("Include place category", ["don't", null, "coronal"], ["t"], "broken");
expectStatus("Total minor places", [2], ["p", "t", "k"], "broken");
expectStatus("Total minor places", [3], ["p", "t", "k"], "settled");
expectStatus("Total major places", [2], ["p", "f", "t"], "settled");
expectStatus("Non-Vocalic Nucleus", [1], ["n̩"], "settled");
expectStatus("Quantity distinction", ["do"], ["aː"], "settled");
expectStatus("Quantity distinction", ["don't"], ["kː"], "broken");
expectStatus("Include vowel feature", ["do", 1, "nasality"], ["ã"], "settled");
expectStatus("Include vowel feature", ["do", 1, "tone"], ["a"], "later");
expectStatus("Include vowel feature", ["don't", null, "tone"], ["a"], "settled");
expectStatus("Total vowel features", ["don't", 2], ["a"], "settled");
expectStatus("Total vowel features", ["do", 2], ["ã", "aː"], "settled");
expectStatus("Total vowel features", ["do", 4], ["ã", "aː", "a̤"], "settled");
expectStatus("Total vowel features", ["do", 1], ["ã", "aː"], "broken");
expectStatus("Total vowel features", ["do", 3], ["ã", "a̤"], "settled", null, 0, [entryOf(byName("Quantity distinction"), ["don't"])]);
expectStatus("Total vowel features", ["do", 2], ["ã"], "settled", null, 0, [entryOf(byName("Include vowel feature"), ["do", 1, "tone"])]);
expectStatus("Marked rounding", ["do", 1, "front rounded"], ["y"], "settled");
expectStatus("Common phonemes", [2], ["p", "t", "k"], "settled");
expectStatus("Common phonemes", [2], ["p"], "waiting");
expectStatus("Rare phoneme", ["ʘ"], ["ʘ"], "settled", ["ʘ"]);
expectStatus("Rare phoneme", ["ʘ"], ["p"], "waiting", ["ʘ"]);
// Symmetry: a full set inside the line, with every row holding the same series of sounds.
expectStatus("Place symmetry", ["do", "velar"], ["k", "ɡ", "x", "ɣ"], "settled");
expectStatus("Place symmetry", ["do", "velar"], ["k", "ɡ", "x"], "waiting");
expectStatus("Place symmetry", ["do", "velar"], ["k", "x", "ɣ"], "waiting");
expectStatus("Place symmetry", ["do", "velar"], ["k", "ɡ", "x", "ɣ", "ŋ"], "settled");
expectStatus("Place symmetry", ["do", "velar"], ["k", "ɡ", "kʷ", "x", "ɣ"], "waiting");
expectStatus("Place symmetry", ["do", "velar"], ["k"], "waiting");
expectStatus("Place symmetry", ["do", "velar"], ["ŋ", "ɰ"], "waiting");
expectStatus("Place symmetry", ["do", "velar"], ["k", "ɡ", "p"], "settled");
expectStatus("Place symmetry", ["do", "pharyngeal"], ["ħ", "ʕ"], "settled");
expectStatus("Place symmetry", ["don't", "velar"], ["k"], "settled");
expectStatus("Place symmetry", ["don't", "velar"], ["k", "ɡ", "x"], "settled");
expectStatus("Place symmetry", ["don't", "velar"], ["k", "ɡ", "x", "ɣ"], "broken");
expectStatus("Manner symmetry", ["do", "plosive"], ["p", "b", "t", "d"], "settled");
expectStatus("Manner symmetry", ["do", "plosive"], ["p", "b", "t"], "waiting");
expectStatus("Manner symmetry", ["do", "nasal"], ["m", "n"], "settled");
expectStatus("Vowel height symmetry", ["do", "close"], ["i", "u"], "settled");
expectStatus("Vowel height symmetry", ["do", "close"], ["i", "u", "ĩ"], "waiting");
expectStatus("Vowel height symmetry", ["do", "close"], ["i", "u", "ĩ", "ũ"], "settled");
expectStatus("Vowel height symmetry", ["do", "close"], ["i"], "waiting");
expectStatus("Vowel backness symmetry", ["do", "front"], ["i", "e", "ĩ"], "waiting");
expectStatus("Vowel backness symmetry", ["do", "front"], ["i", "e", "ĩ", "ẽ"], "settled");
expectStatus("Vowel feature symmetry", ["do", "nasality"], ["i", "u", "ĩ", "ũ"], "settled");
expectStatus("Vowel feature symmetry", ["do", "nasality"], ["i", "u", "ĩ"], "waiting");
expectStatus("Vowel feature symmetry", ["do", "tone"], ["i"], "later");
// Open cells count on the chart as displayed, so a merge can settle the card.
expectStatus("Open cells", [1], ["p", "t", "k", "m", "n"], "settled", null, 1);
expectStatus("Open cells", [0], ["p", "t", "k", "m", "n"], "waiting", null, 1);
expectStatus("Open cells", [0], occl, "settled", null, 1);
expectStatus("Open cells", [3], ["i", "u", "a"], "waiting", null, 0);
expectStatus("Open cells", [1], ["i", "u", "a"], "settled", null, 0);
// Cards the chart can't settle stay for later.
for (const c of ["Phoneme neutralization", "Marginal phonemes", "Diphthong Count", "Foot type", "Tone count", "Vowel harmony", "Consonant rules", "Reduplication", "Rule interaction", "Maximum syllable"]) {
  const card = byName(c); eq(statusOf(card, card.slots.map((s) => (s.options ? s.options[0] : 1)), ["p"]).status, "later", c);
}
// A cursed ceiling card is an exact count.
{ const card = byName("Place limitations"), e = { ...entryOf(cursedCard(card, [{ kind: "exact-count", name: "Exact count" }]), [2, "velar"]), cardId: card.id, curse: [{ kind: "exact-count", name: "Exact count" }] };
  eq(deckStatus([e], cardFor, chartOf("k")).cards[0].status, "waiting", "exact count, too few");
  eq(deckStatus([e], cardFor, chartOf("k", "ɡ")).cards[0].status, "settled", "exact count, right");
  eq(deckStatus([e], cardFor, chartOf("k", "ɡ", "ŋ")).cards[0].status, "broken", "exact count, too many"); }
// Numbers the phoneme table can't reach are crossed out, and the die shrinks to what's left.
{ const open = (name, nth, values, i) => slotChoices(byName(name, nth), values, i, profileBase([], cardFor, uni)).ok.map((c) => c.label);
  eq(open("Non-Vocalic Nucleus", 0, [], 0), ["1", "2", "3", "4", "5", "6", "7"], "Non-Vocalic Nucleus stops at the table's 7");
  const lam = byName("Include place category"), doIt = { n: 1, label: "do" };
  eq(slotChoices(lam, [doIt, { n: 12, label: "12" }], 2, profileBase([], cardFor, uni)).ok.map((c) => c.label), ["peripheral", "coronal", "apical"], "12 laminal is crossed out");
  eq(slotChoices(lam, [doIt, { n: 20, label: "20" }], 2, profileBase([], cardFor, uni)).ok.map((c) => c.label), ["peripheral", "coronal"], "20 apical and laminal are crossed out");
  T(profileBase([entryOf(byName("Non-Vocalic Nucleus"), [9])], cardFor, uni).clashes.some((c) => /phoneme table has only 7/.test(c.text)), "a saved deck over the table's limit shows a clash");
  eq(tableTotalRoom("minor-places"), 11, "minor places on the chart");
  eq(tableTotalRoom("vowel-open-cells"), 14, "the most open vowel cells"); }
// Which cards the chart reads: all of the inventory cards, nothing else.
const lang = cards.filter((c) => !c.modifier && !c.curse), inv = lang.filter((c) => /inventory/i.test(c.category));
eq([lang.length, inv.length], [93, 55], "language and inventory cards");
// The build screen's palette: the IPA chart, search, and what adding a sound would break.
{ const grid = paletteGrid(), inGrid = new Set([...grid.consonants.cells.values(), ...grid.vowels.cells.values()].flat());
  for (const p of phonemes()) if (plainSound(p)) T(inGrid.has(p.sym), "/" + p.sym + "/ is plain but not on the IPA chart");
  for (const s of ["k", "ɡ", "t̠ʃ", "w", "kǃ", "a", "ə", "tʼ", "ɓ"]) T(inGrid.has(s), "/" + s + "/ should be on the IPA chart");
  for (const s of ["kʰ", "kʷ", "iː", "ĩ", "mb"]) T(!inGrid.has(s), "/" + s + "/ should be in search only");
  eq(grid.consonants.cells.get("bilabial|ejective"), ["pʼ"], "ejectives have their own row");
  eq(grid.consonants.cells.get("bilabial|plosive"), ["p", "b", "b̥"], "the usual pair comes first in the IPA chart");
  eq(spotOf("pʼ"), "bilabial plosive", "an ejective still locks into the plosive row");
  const top = (q, n) => searchSounds(q).slice(0, n || 1).map((p) => p.sym);
  eq(top("k"), ["k"], "an exact symbol comes first");
  eq(top("g"), ["ɡ"], "a plain g finds /ɡ/");
  eq(top("tʃ"), ["t̠ʃ"], "tʃ finds the table's /t̠ʃ/");
  eq(top("d͡ʒ"), ["d̠ʒ"], "a tie bar is ignored");
  eq(top("kʷ"), ["kʷ"], "a symbol with a mark");
  eq(top("voiced velar plosive"), ["ɡ"], "search by name");
  eq(top("velar nasal"), ["ŋ"], "the name of a voiced sonorant");
  eq(top("Voiceless  Uvular"), ["q"], "case and spacing don't matter, and the most common comes first");
  T(searchSounds("voiced velar").every((p) => !p.name.includes("voiceless")), "voiced doesn't find voiceless");
  T(searchSounds("velar").slice(0, 5).every((p) => p.places.includes("velar")), "velar puts velars ahead of velarized sounds");
  T(searchSounds("coronal").some((p) => p.sym === "t") && !searchSounds("coronal").some((p) => p.sym === "k"), "a class name finds its members");
  T(searchSounds("aspirated").every((p) => p.aspirated), "aspirated");
  T(searchSounds("glide").some((p) => p.sym === "j"), "glide is a chart row");
  T(searchSounds("sʰ").length > 0 && searchSounds("ʰ").some((p) => p.sym === "kʰ"), "a mark alone finds what has it");
  eq(searchSounds("  "), [], "nothing typed");
  eq(searchSounds("zzz"), [], "no match");
  const near = searchSounds("nasal").map((p) => p.pct);
  T(searchSounds("voiced").length > 50 && near.length > 10, "searches find plenty");
  const warnIn = (name, labels, sounds, sym, nth, syms) => soundWarnings(chartGoals([entryOf(byName(name, nth), labels, syms)], cardFor), chartOf(...sounds))(sym);
  eq(warnIn("Include place", ["don't", null, "velar"], [], "p"), [], "another place is fine");
  eq(warnIn("Include place", ["don't", null, "velar"], [], "k").length, 1, "a ruled-out place warns");
  eq(warnIn("Include place", ["don't", null, "velar"], ["k"], "ɡ").length, 1, "a card already broken warns about making it worse");
  eq(warnIn("Include place", ["don't", null, "velar"], ["k"], "k"), [], "a sound on the chart has nothing to add");
  eq(warnIn("Include place", ["do", 1, "velar"], [], "k"), [], "a floor doesn't warn");
  eq(warnIn("Place limitations", [1, "velar"], [], "k"), [], "up to a limit is fine");
  eq(warnIn("Place limitations", [1, "velar"], ["k"], "ɡ").length, 1, "past a limit warns");
  eq(warnIn("Consonant Count Small", [3], ["p", "t"], "k"), [], "up to a count is fine");
  eq(warnIn("Consonant Count Small", [3], ["p", "t", "k"], "m").length, 1, "past a count warns");
  eq(warnIn("Consonant Count Small", [3], ["p", "t", "k"], "a"), [], "a vowel isn't a consonant");
  eq(warnIn("Open cells", [0], ["p", "t", "m"], "k"), [], "open cells never warn");
  for (const card of cards) for (const s of ["k", "a", "kʷ"]) { const e = card.slots.length && !card.modifier && !card.curse ? [entryOf(card, card.slots.map((x) => (x.options ? x.options[0] : 1)))] : []; const w = e.length ? soundWarnings(chartGoals(e, cardFor), chartOf())(s) : []; T(w.every((x) => typeof x === "string" && !/undefined|NaN|null|Infinity/.test(x)), "warning wording for " + card.name + ": " + w.join(" ")); } }
// A chart for each random deck: at the card count, and once the pile runs out. Finding no chart doesn't prove there
// isn't one. With "why" as the last argument, each such deck is cut down to the fewest cards that still have no chart.
const solves = (deck, effort) => solveChart(deck, cardFor, effort).ok;
const showEntry = (e) => e.name + (e.curse ? " (cursed)" : "") + " [" + (Array.isArray(e.rolled) ? e.rolled.filter((x) => !x.skipped).map((x) => x.value).join(", ") : e.rolls) + "]" + (e.phonemes ? " /" + e.phonemes.join("/ /") + "/" : "");
function smallestCore(deck) {
  const goals = chartGoals(deck, cardFor);
  let core = deck.filter((e, k) => !goals[k].later);
  for (const e of core.slice()) {
    const without = core.filter((x) => x !== e);
    if (!solves(without, { steps: 60, restarts: 2 })) core = without;
  }
  return core;
}
const chartStats = { "at the card count": { tried: 0, none: 0, plainTried: 0, plainNone: 0 }, "at the end": { tried: 0, none: 0, plainTried: 0, plainNone: 0 } };
let chartNone = 0, chartWorst = 0, chartTried = 0;
const noChart = new Map();
for (const { deck, when } of chartDecks) {
  chartTried++;
  const t0 = Date.now(), plain = !deck.some((e) => e.curse), st = chartStats[when];
  const r = solveChart(deck, cardFor);
  chartWorst = Math.max(chartWorst, Date.now() - t0);
  st.tried++; if (plain) st.plainTried++;
  if (r.ok) {
    const ok = deckStatus(deck, cardFor, r.chart);
    if (!ok.ready) console.log("!! chart: the solver's chart isn't ready");
    const text = finishText(deck, r.chart, ok);
    T(!text.includes("Not settled") && text.split(String.fromCharCode(10)).filter((l) => /^  [0-9]+[.] /.test(l)).length === deck.length, "finish text for a finished deck lists every card once, none unsettled");
    continue;
  }
  { const text = finishText(deck, r.chart, r.status), off = r.status.broken + r.status.waiting;
    T(text.includes("Not settled (" + off + ")") && text.includes("Finished with " + off + " card"), "finish text puts the unsettled cards first"); }
  if (WHY && solves(deck, { steps: 300, restarts: 3 })) continue;
  chartNone++; st.none++; if (plain) st.plainNone++;
  const off = r.status.cards.filter((c) => c.status === "waiting" || c.status === "broken");
  const named = (c) => deck.find((e) => e.id === c.id);
  const core = WHY ? smallestCore(deck) : null;
  const sure = WHY && solves(core, { steps: 800, restarts: 5 }) ? "(the full deck has no chart found, but these cards alone do) " : "";
  const shown = WHY ? [sure + core.map(showEntry).sort().join("  +  ")] : off.map((c) => showEntry(named(c)) + ": " + c.why);
  const k = shown.join("  +  ");
  noChart.set(k, (noChart.get(k) || 0) + 1);
  if (WHY) console.log("!! no chart found (" + when + ", " + deck.length + " cards" + (plain ? "" : ", cursed deck") + "): " + k);
}
if (!WHY) for (const [k, n] of [...noChart].sort((x, y) => y[1] - x[1])) console.log("!! no chart found" + (n > 1 ? " (" + n + "x)" : "") + ": " + k);
const statLine = (w) => { const x = chartStats[w]; return w + " " + x.none + " of " + x.tried + " (" + x.plainNone + " of " + x.plainTried + " without curses)"; };
console.log(\`Chart: \${chartTests} tests, \${chartFails} failed. Solver: \${chartNone} of \${chartTried} decks with no chart found: \${statLine("at the card count")}, \${statLine("at the end")}. Slowest: \${chartWorst} ms.\`);
console.log(\`Profile: ${GAMES} games, \${keptN} cards kept (\${mods.cursedKept} cursed), \${crossed} values crossed out, \${forced} set without a roll, \${bad} clashes reached a deck, \${stuck} cards stuck, \${orphaned} checks with a kept card missing its prerequisite. Set-aside checks: \${Object.entries(asideKinds).map(([k, n]) => k + " " + n).join(", ") || "none"}. Game layer: \${mods.tokens} tokens taken, \${mods.gaveUp} given up at the cap, \${mods.changed} kept cards changed, \${mods.curses} curses taken, \${mods.ended} ran out, \${mods.cleansed} cleansed. Slowest pile check: \${worst} ms.\`);
`;
new Function(harness)();
