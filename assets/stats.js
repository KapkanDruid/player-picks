"use strict";
// The same calculation feeds both the home charts and the report tables.
function statistics(data) {
  const { game, meta, shot = [], start = {}, speed = [] } = data;
  const sts1 = game === "a",
    sts2 = game === "b",
    dice = game === "d";
  const lists = { ...data.lists };
  // Keep the source snapshot intact for validation. Starter rarity in STS2
  // also covers optional upgrades, so exclude only the initial loadouts.
  if (sts1 || sts2) {
    const starting = new Set([
      "BURNING_BLOOD",
      "RING_OF_THE_SNAKE",
      "CRACKED_CORE",
      ...(sts1
        ? ["PUREWATER"]
        : ["BOUND_PHYLACTERY", "DIVINE_RIGHT", "SONG_BOW"]),
    ]);
    lists.relics = lists.relics
      .filter((r) => !starting.has(r.id.replace(/^RELIC\./, "")))
      .map((r) =>
        sts2 && r.rarity === "Начальная реликвия"
          ? { ...r, rarity: "Улучшение стартовой реликвии" }
          : r,
      );
  }
  const percent = (n, d) => (n != null && d > 0 ? (100 * n) / d : null);
  const first = (t) => Object.keys(data.modes[t])[0];
  function sample(t, m, f) {
    let group = shot.filter(
      (s) =>
        (f.period === "both" || s.ea === (f.period === "ea")) &&
        (!f.complete || !s.more) &&
        (!f.outcome || s.w === f.outcome) &&
        (!f.hero || s.h === f.hero),
    );
    if (f.single)
      group = group.filter((s, i) => group.findIndex((y) => y.p === s.p) === i);
    return group;
  }
  function count(s, z, t, m) {
    if (t === "characters") return Number(s.h === z.en);
    const isDie = t === "dice";
    const matches = (isDie ? s.deck : s.rel).filter(
      (id) => id === (isDie ? z.en : z.id),
    ).length;
    const initial =
      start[s.h]?.[
        ["Attack", "Splash Attack", "Block", "Heal", "Boost"].indexOf(z.en)
      ] || 0;
    return m === "gain" ? Math.max(0, matches - initial) : matches;
  }
  function measure(z, t, m, f, shots) {
    const ratio = (n, den, bonus = null) => ({
      n,
      den,
      pc: percent(n, den),
      bonus,
    });
    const absolute = (n, bonus = null) => ({ n, bonus });
    const rate = (pc, bonus = null) => ({ pc, bonus });
    if (dice) {
      if (m === "catalog") return {};
      if (m === "steam") return rate(z.steam, z.unlock);
      if (m === "speed") {
        const matches = speed.filter((r) => r.Frog === z.en);
        return {
          ...ratio(
            matches.length,
            speed.length,
            new Set(matches.map((r) => r.player)).size,
          ),
          matches,
        };
      }
      if (
        !shots.length ||
        (z.group === "legacy" && (f.period || "new") === "new")
      )
        return {};
      const matches = shots.filter((s) => count(s, z, t, m) > 0);
      const copies = matches.reduce((a, s) => a + count(s, z, t, m), 0);
      return {
        ...(m === "copies"
          ? absolute(copies, matches.length)
          : ratio(
              matches.length,
              shots.length,
              t === "characters"
                ? matches.filter((s) => s.w === "win").length
                : copies,
            )),
        matches,
      };
    }
    if (sts1) {
      if (m === "sampleHero") return ratio(z.sample, data.sampleTotal);
      if (["evCard", "stream", "win20"].includes(m)) {
        const s =
          z[
            m === "win20" ? "won20" : m === "stream" ? "special" : "mainsample"
          ];
        return f.hero ? ratio(...s.by[f.hero]) : ratio(s.taken, s.offered);
      }
      if (m === "survey" || m === "main")
        return rate(z[m], z[m === "survey" ? "main" : "survey"]);
      if (m === "late") return ratio(z.late, meta.lateTotal || 552317);
      const x = z[f.asc || "all"]?.[f.hero || "all"] || {};
      if (m === "pick" && x.o) return ratio(x.p, x.o, percent(x.w, x.p));
      if (m === "held" && x.h > 0)
        return f.hero
          ? absolute(x.h, x.v == null ? null : x.v * 100)
          : ratio(x.h, meta[f.asc || "all"].n, x.v == null ? null : x.v * 100);
      return {};
    }
    if (m === "via" || m === "evCard") return ratio(z.at, z.outOf);
    const x = f.hero ? z.by?.[f.hero] || {} : z;
    if (m === "char") return ratio(z.runs, meta.runs, percent(z.wins, z.runs));
    if (m === "event" || m === "fire")
      return ratio(z.chosen, z.total, percent(z.wins, z.chosen));
    if (m === "raw")
      return f.hero
        ? ratio(x.picked, x.offered, x.held)
        : ratio(z.allPicked, z.allOffered, z.held);
    if (m === "pick") return ratio(z.picked, z.offered, z.held);
    if (m === "anc") return ratio(z.ancientPicked, z.ancientOffered, z.held);
    if (m === "shop")
      return ratio(z.bought, z.seen, percent(z.shopWins, z.bought));
    if (m === "smith") return absolute(x.smith, percent(x.smithWins, x.smith));
    if (m === "held" && x.held != null)
      return f.hero
        ? absolute(x.held, percent(x.wins, x.held))
        : ratio(x.held, meta.seats, percent(x.wins, x.held));
    if (m === "used") return ratio(x.used, x.held);
    return {};
  }
  function calculate(t, m = first(t), f = {}) {
    const shots = sample(t, m, f);
    const rows = [];
    for (const z of lists[t]) {
      if (
        (f.batch && f.batch !== z.group) ||
        (f.multi && z.mp !== (f.multi === "only")) ||
        (f.pool && f.pool !== z.pool) ||
        (f.kind && f.kind !== z.type) ||
        (f.rarity && f.rarity !== z.rarity) ||
        (f.edition && !!z.beta !== (f.edition === "beta")) ||
        (f.evt && f.evt !== z.event)
      )
        continue;
      const v = measure(z, t, m, f, shots);
      if (f.minimum > 0 && !(v.den >= Number(f.minimum))) continue;
      if (
        m !== "catalog" &&
        (m === "copies" || m === "smith" || (m === "held" && f.hero)
          ? v.n == null
          : v.pc == null)
      )
        continue;
      const id = z.id,
        name = t === "events" ? z.eventRu + " · " + z.ru : z.ru;
      rows.push({ id, name, z, refs: [t + ":" + id], ...v });
    }
    return { rows, shots };
  }
  return { calculate, first, percent, sts1, sts2, dice, lists };
}
if (typeof module !== "undefined") module.exports = statistics;
