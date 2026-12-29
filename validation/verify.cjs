// Run from a checkout with Node.js 22+. Default checks work without network access.
"use strict";
const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const root = path.join(__dirname, "..");
const statistics = require("../assets/stats.js");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const load = (k) => {
  const [a, b] = read("data/" + k + ".js").split(/;\s*const BOOK = /);
  return [JSON.parse(a.slice(16)), JSON.parse(b.trim().slice(0, -1))];
};
const inventory = read("validation/links.csv");
const [g] = load("guildrun"),
  [a] = load("slay-the-spire"),
  [b] = load("slay-the-spire-2"),
  [n] = load("9-kings"),
  [d] = load("die-in-the-dungeon");
for (const game of [
  "9-kings",
  "guildrun",
  "slay-the-spire",
  "slay-the-spire-2",
  "die-in-the-dungeon",
]) {
  const [rec, book] = load(game);
  for (const [k, x] of Object.entries(book)) {
    assert(x.desc?.trim() && x.enDesc?.trim() && x.wiki, game + " " + k);
    assert(/[а-яё]/i.test(x.desc) && !/[а-яё]/i.test(x.enDesc), game + " " + k);
    assert(
      !/face value of (?!\d)|For every ,|\b0 ?1 Energy|\b\d+ 1 (?:Energy|Star)|\b(?:less|more) 1 Energy/i.test(
        x.enDesc,
      ),
      game + " " + k,
    );
    assert(
      !/Тратит всю \.|\d+ 1 ед\. энергии|Даёт \./i.test(x.desc),
      game + " " + k,
    );
    if (game.startsWith("slay-the-spire")) {
      const page = new URL(x.wiki);
      assert.equal(page.origin, "https://slaythespire.wiki.gg");
      assert(page.pathname.startsWith("/wiki/") && page.pathname.length > 6);
      assert.equal(
        page.pathname.startsWith("/wiki/Slay_the_Spire_2:"),
        game === "slay-the-spire-2",
        k,
      );
      if (k.startsWith("events:"))
        assert(["#Options", "#Dishes"].includes(page.hash), k);
      if (k.startsWith("campfires:"))
        assert(
          ["#Standard_Options", "#Special_Options"].includes(page.hash),
          k,
        );
      else assert(x.otherWiki, k);
    }
    for (const link of [x.wiki, x.otherWiki, x.source, x.extraLink].filter(
      Boolean,
    )) {
      const url = new URL(link);
      assert.equal(url.protocol, "https:");
      assert(
        inventory.includes('"' + url.href + '"'),
        game + " " + k + " URL absent from link audit",
      );
    }
  }
  if (rec.lists)
    for (const [key, items] of Object.entries(rec.lists)) {
      assert.equal(new Set(items.map((x) => x.id)).size, items.length, key);
      for (const row of items)
        assert(book[key + ":" + row.id], key + " " + row.id);
    }
}
// Audit the complete snapshots, but rank only relics acquired after spawning.
const home = read("index.html");
for (const [data, name, expected] of [
  [a, "slay-the-spire", 175],
  [b, "slay-the-spire-2", 309],
]) {
  const { calculate, lists } = statistics(data);
  const ranked = calculate("relics", "held").rows.sort((x, y) => y.pc - x.pc);
  assert.equal(ranked.length, expected);
  assert.equal(lists.relics.length, expected);
  const ids = new Set(ranked.map((r) => r.id));
  const defaults =
    data === a
      ? ["Burning Blood", "Ring of the Snake", "Cracked Core", "Pure Water"]
      : [
          "Burning Blood",
          "Ring of the Snake",
          "Cracked Core",
          "Divine Right",
          "Bound Phylactery",
          "Song Bow",
        ];
  assert.deepEqual(
    data.lists.relics
      .filter((r) => !ids.has(r.id))
      .map((r) => r.en)
      .sort(),
    defaults.sort(),
  );
  for (const mode of Object.keys(data.modes.relics)) {
    assert(
      calculate("relics", mode).rows.every((row) => ids.has(row.id)),
      name + " " + mode,
    );
  }
  assert.deepEqual(
    Array.from(home.matchAll(/href="([^"]+)#tab=relics&amp;show=([^"]+)"/g))
      .filter((m) => m[1] === name + ".html")
      .map((m) => m[2]),
    ranked.slice(0, 3).map((r) => r.id),
  );
}
const count = (xs, f) => xs.filter(f).length;
const unique = (xs, f) => new Set(xs.map(f)).size;
const total = (xs, f) => xs.reduce((s, x) => s + f(x), 0);
for (let x of [g.D, g.R]) {
  assert.equal(x.all.N, x.nonSSS.N + x.sss.N + x.redRift.N);
  for (const stat of Object.values(x))
    for (const v of Object.values(stat.hero))
      assert(v[0] >= 0 && v[0] <= stat.N);
}
assert.equal(
  total(a.lists.characters, (x) => x.sample),
  a.sampleTotal,
);
assert.equal(
  total(b.lists.characters, (x) => x.runs),
  b.meta.runs,
);
assert.equal(
  total(b.lists.characters, (x) => x.wins),
  b.meta.wins,
);
for (const card of a.lists.cards)
  for (const key of Object.keys(a.meta)) {
    const { all, ...perHero } = card[key];
    assert(all.o >= all.p && all.p >= all.w);
    for (const k of ["o", "p", "w"])
      assert.equal(
        total(Object.values(perHero), (x) => x[k] || 0),
        all[k],
      );
  }
for (const card of b.lists.cards) {
  assert.equal(card.offered, card.allOffered - card.seen);
  assert.equal(card.picked, card.allPicked - card.bought);
  assert(card.offered >= card.picked && card.picked >= 0);
}
for (const ev of b.lists.events)
  assert.equal(
    ev.total,
    total(b.lists.events, (x) => (x.event === ev.event ? x.chosen : 0)),
  );
const posts = n.posts.filter((p) => p.d >= "2025-05-23" && p.c.length);
assert.equal(
  unique(n.posts, (p) => p.u),
  n.posts.length,
);
assert.deepEqual(
  [
    posts.length,
    unique(posts, (p) => p.a),
    count(posts, (p) => p.c.includes("Lab Rat")),
    count(posts, (p) => p.literal.includes("Lab Rat")),
  ],
  [497, 461, 164, 49],
);
assert.equal(
  unique(d.shot, (x) => x.url),
  d.shot.length,
);
const recent = d.shot.filter((x) => !x.ea),
  one = recent.filter((s, i) => recent.findIndex((y) => y.p === s.p) === i);
function gainedBlock(s) {
  return count(s.deck, (x) => x === "Block") > d.start[s.h][2];
}
assert.deepEqual(
  [
    recent.length,
    count(recent, gainedBlock),
    one.length,
    count(one, gainedBlock),
  ],
  [41, 34, 27, 22],
);
console.log("Offline checks passed for all five games.");
if (!process.argv.includes("--sources")) process.exit(0);
// Fetch public aggregates only if requested. Detect snapshot drift separately from arithmetic errors.
const fixture = process.env.PLAYER_PICKS_FIXTURES;
const corpus = new Map(),
  dood = [],
  st1 = [],
  codex = [],
  races = [],
  steam = [];
for (const mode of ["all", "nonSSS", "sss", "redRift"])
  for (const k of Object.keys(g.D[mode]).filter((x) => x !== "N")) {
    dood.push(
      "https://api.dood.gg/guildrun/stats?kind=" +
        k +
        "&game_version=0.5.14" +
        (mode === "all" ? "" : "&mode=" + mode) +
        "&min_games=1",
    );
  }
for (const co of ["all", "a0", "a10plus", "a20"])
  for (const kind of ["card", "relic", "potion"])
    for (const ch of ["IRONCLAD", "THE_SILENT", "DEFECT", "WATCHER"]) {
      st1.push(
        "https://api.dood.gg/sts1/card-tiers?kind=" +
          kind +
          "&cohort=" +
          co +
          "&min_offered=10&character=" +
          ch,
      );
      if (kind === "card" && co === "all")
        st1.push(
          "https://api.dood.gg/sts1/pick-stats?character=" +
            ch +
            "&kind=" +
            kind +
            "&group=act&cohort=" +
            co +
            "&source=megacrit_dump&min_offered=1",
        );
    }
const prefix = "https://spire-codex.com/api/runs/";
codex.push(prefix + "community-stats");
for (let k of [
  "cards",
  "relics",
  "potions",
  "events",
  "campfires",
  "shops",
  "upgrades",
]) {
  codex.push(prefix + "metrics/" + k);
  if (["cards", "relics", "potions"].includes(k))
    for (let c of b.lists.characters)
      codex.push(prefix + "metrics/" + k + "?character=" + c.id.toUpperCase());
}
for (const card of [
  ...b.lists.ancientCards,
  ...b.lists.eventCards,
  ...b.lists.cards
    .slice()
    .sort((x, y) => y.picked / y.offered - x.picked / x.offered)
    .slice(0, 12),
  { id: "BLOODLETTING" },
])
  codex.push(prefix + "stats/cards/" + card.id);
for (let id of ["46wrmnl1", "j1n8q4w1"]) {
  const q = "https://www.speedrun.com/api/v1/";
  races.push(
    q + "games/" + id + "/variables",
    q + "games/" + id + "/categories",
    q + "runs?game=" + id + "&status=verified&max=200",
  );
  if (id === "j1n8q4w1")
    races.push(q + "runs?game=" + id + "&status=verified&max=200&offset=200");
}
for (let id of ["2026820", "2784470"])
  steam.push(
    "https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=" +
      id,
  );
async function fetchGroup(group) {
  for (let url of new Set(group)) {
    if (fixture) {
      const key = require("node:crypto")
        .createHash("sha256")
        .update(new URL(url).href)
        .digest("hex")
        .slice(0, 24);
      corpus.set(
        url,
        JSON.parse(
          require("node:zlib")
            .gunzipSync(fs.readFileSync(path.join(fixture, key + ".gz")))
            .toString(),
        ),
      );
    } else {
      const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw Error("HTTP " + res.status + " " + url);
      corpus.set(url, await res.json());
      await new Promise((r) => setTimeout(r, 500));
    }
  }
}
Promise.all([[...dood, ...st1], codex, steam, races].map(fetchGroup))
  .then(() => {
    const json = (url) => corpus.get(url) || null;
    console.log(
      "Snapshot",
      json(prefix + "community-stats").data_through,
      "report",
      b.meta.date,
    );
    const totals = {},
      bad = [];
    function compare(cat, key, stored, actual, tol = 0) {
      let r = (totals[cat] ??= { checked: 0, errors: 0 });
      r.checked++;
      if (
        stored === actual ||
        (stored == null && actual == null) ||
        (typeof stored === "number" &&
          typeof actual === "number" &&
          Math.abs(stored - actual) <= tol)
      )
        return;
      bad.push({ cat, key, stored, actual });
      r.errors++;
    }
    const sum = (arr, key) => arr.reduce((s, z) => s + (z?.[key] || 0), 0);
    for (const u of dood) {
      const r = json(u),
        z = g.D[r.mode],
        t = z[r.kind];
      compare("CritCap totals", r.mode + r.kind, z.N, r.version.mode_runs);
      compare(
        "CritCap totals",
        r.mode + r.kind,
        Object.keys(t).length,
        r.rows.length,
      );
      for (const y of r.rows) {
        const row = t[y.id],
          key = r.mode + " " + r.kind + " " + y.id;
        compare("CritCap count", key, row?.[0], y.games);
        compare("CritCap win", key, row?.[1], y.win_rate);
        if (row?.length > 2)
          compare("CritCap reserve", key, row[2], y.reserve_rate);
      }
    }
    for (const cohort of ["all", "a0", "a10plus", "a20"])
      for (const kind of ["card", "relic", "potion"]) {
        const list = a.lists[kind + "s"],
          heroes = ["IRONCLAD", "THE_SILENT", "DEFECT", "WATCHER"];
        const src = heroes.map((c) =>
          json(
            "https://api.dood.gg/sts1/card-tiers?kind=" +
              kind +
              "&cohort=" +
              cohort +
              "&min_offered=10&character=" +
              c,
          ),
        );
        const acts =
          kind === "card"
            ? heroes.map((c) =>
                json(
                  "https://api.dood.gg/sts1/pick-stats?character=" +
                    c +
                    "&kind=" +
                    kind +
                    "&group=act&cohort=" +
                    cohort +
                    "&source=megacrit_dump&min_offered=1",
                ),
              )
            : [];
        for (const z of list) {
          const x = z[cohort] || {},
            row = x.all || {},
            label = cohort + " " + z.id,
            keys = ["ironclad", "silent", "defect", "watcher"];
          const records = src.map((r) => r?.tiers[z.id]);
          for (const [col, field] of Object.entries({
            o: "offered",
            p: "picked",
            w: "picked_wins",
            h: "held_runs",
          })) {
            if (col === "h" && kind === "card") continue;
            compare(
              "StS1 " + kind + " " + col,
              label,
              row[col] || 0,
              sum(records, field),
            );
            keys.forEach((k, i) =>
              compare(
                "StS1 heroes " + col,
                label + " " + k,
                x[k]?.[col] || 0,
                records[i]?.[field] || 0,
              ),
            );
          }
          if (row.h)
            compare(
              "StS1 held win",
              label,
              row.v,
              records.reduce(
                (s, r) => s + (r?.held_runs * r?.held_win_rate || 0),
                0,
              ) / row.h,
              0.000006,
            );
          for (let i = 0; i < 4; i++)
            if (row.a?.[i]) {
              const data = acts.map((v) => v?.groups[i + 1]?.[z.id]);
              compare(
                "StS1 acts picked",
                label + " " + i,
                row.a[i][0],
                sum(data, "picked"),
              );
              compare(
                "StS1 acts offered",
                label + " " + i,
                row.a[i][1],
                sum(data, "offered"),
              );
            }
        }
      }
    const m = (k) =>
        json("https://spire-codex.com/api/runs/metrics/" + k)?.rows || [],
      c = json("https://spire-codex.com/api/runs/community-stats");
    for (const z of b.lists.characters)
      for (const f of ["runs", "wins", "abandoned"])
        compare(
          "StS2 heroes",
          z.id + " " + f,
          z[f],
          c.by_character.find((t) => t.id === z.id)[f],
        );
    const sh = m("shops"),
      up = m("upgrades"),
      events = m("events"),
      camp = m("campfires");
    for (const k of [
      "cards",
      "relics",
      "potions",
      "eventCards",
      "ancientCards",
    ]) {
      const key = k.endsWith("Cards") ? "cards" : k;
      const raw = m(key),
        perHero = Object.fromEntries(
          b.lists.characters.map((h) => [
            h.id,
            m(key + "?character=" + h.id.toUpperCase()),
          ]),
        );
      for (const z of b.lists[k]) {
        let x = raw.find((t) => t.id === z.id && !t.upgraded),
          shop = sh.find((s) => s.entity_type === key && s.id === z.id),
          smith = up.find((r) => r.id === z.id);
        const test = (f, v, tag = k) =>
          compare("StS2 " + tag, z.id + " " + f, z[f], v);
        if (k === key)
          for (let [f, h] of [
            ["seen", "seen"],
            ["bought", "bought"],
            ["shopWins", "wins"],
          ])
            test(f, shop?.[h], "shop");
        if (key === "cards") {
          test("smith", smith?.picks, "smith");
          test("smithWins", smith?.wins, "smith");
        }
        if (k === "cards") {
          test("allOffered", x?.offered);
          test("allPicked", x?.picked);
          test("offered", x?.offered - (shop?.seen || 0));
          test("picked", x?.picked - (shop?.bought || 0));
          test(
            "held",
            z.id === "BLOODLETTING"
              ? json(
                  "https://spire-codex.com/api/runs/stats/cards/BLOODLETTING",
                ).picks
              : x?.lift_n,
            "held",
          );
          let detail = json(
            "https://spire-codex.com/api/runs/stats/cards/" + z.id,
          );
          if (detail) {
            test("held", detail.picks, "card details");
            test("wins", detail.wins, "card details");
          }
        }
        if (k === "relics" || k === "potions") {
          test("held", x?.picks);
          test("wins", x?.wins);
          if (k === "relics") {
            test("offered", x?.offered);
            test("picked", x?.picked);
            const anc = c.ancient_offers[z.id];
            test("ancientOffered", anc?.offered, "ancient");
            test("ancientPicked", anc?.picks, "ancient");
          } else test("used", x?.used);
        }
        if (k.endsWith("Cards")) {
          let detail = json(
            "https://spire-codex.com/api/runs/stats/cards/" + z.id,
          );
          test("held", detail?.picks);
          test("wins", detail?.wins);
          if (z.outOf) {
            const y = events.find((t) => t.event + "." + t.option === z.sID),
              anc = c.ancient_offers[z.sID];
            test("at", y ? y.chosen : anc?.picks, "special");
            test(
              "outOf",
              y
                ? sum(
                    events.filter((t) => t.event === y.event),
                    "chosen",
                  )
                : anc?.offered,
              "special",
            );
          }
        }
        if (k === key && z.by)
          for (const [hero, r] of Object.entries(z.by)) {
            const item = perHero[hero]?.find(
              (v) => v.id === z.id && !v.upgraded,
            );
            for (const field of ["offered", "picked", "used"])
              if (r[field] != null)
                compare(
                  "StS2 by hero " + field,
                  z.id + " " + hero,
                  r[field],
                  item?.[field],
                );
            if (r.held != null)
              compare(
                "StS2 by hero held",
                z.id + " " + hero,
                r.held,
                k === "cards"
                  ? z.id === "BLOODLETTING"
                    ? json(
                        "https://spire-codex.com/api/runs/stats/cards/BLOODLETTING",
                      ).by_character.find(
                        (r) => r.character.toLowerCase() === hero,
                      )?.picks
                    : item?.lift_n
                  : item?.picks,
              );
          }
      }
    }
    for (let k of ["events", "campfires"])
      for (const z of b.lists[k]) {
        const ev = k === "events",
          x = ev
            ? events.find((t) => t.event === z.event && t.option === z.option)
            : camp.find((t) => t.choice === z.id);
        for (const f of ["chosen", "wins"])
          compare("StS2 " + k, z.id + " " + f, z[f], x?.[f]);
        compare(
          "StS2 " + k,
          z.id + " total",
          z.total,
          sum(ev ? events.filter((t) => t.event === z.event) : camp, "chosen"),
        );
      }
    for (const [id, list] of [
      ["2784470", n.ach],
      ["2026820", d.lists.awards],
    ]) {
      const items =
        json(
          "https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=" +
            id,
        )?.achievementpercentages?.achievements || [];
      for (const row of list)
        compare(
          "Steam " + id,
          row.i || row.id,
          row.steam ?? row.pc,
          +items.find((z) => z.name === (row.id || "ACHIEV_" + row.i))?.percent,
          0.05,
        );
    }
    for (const [id, list] of [
      ["46wrmnl1", n.runs],
      ["j1n8q4w1", d.speed],
    ]) {
      const url = "https://www.speedrun.com/api/v1/",
        get = (s) => json(url + s)?.data || [],
        vars = get("games/" + id + "/variables"),
        cats = get("games/" + id + "/categories");
      const root = "runs?game=" + id + "&status=verified&max=200",
        all = get(root).concat(get(root + "&offset=200"));
      const rows = all.map((r) => {
        const opt = {};
        for (const [k, v] of Object.entries(r.values)) {
          let vr = vars.find((z) => z.id === k);
          if (vr) opt[vr.name] = vr.values.values[v]?.label;
        }
        return {
          url: r.weblink,
          date: r.date,
          time: r.times.primary_t,
          cat: cats.find((c) => c.id === r.category)?.name,
          ...opt,
        };
      });
      console.log(
        id,
        rows.length,
        rows.filter((r) => r.Frog && r.cat === "Any%").length,
        rows.filter((r) => r.King && ["Year 33%", "Year 99%"].includes(r.cat))
          .length,
      );
      for (let row of list) {
        const url = row.u || row.url,
          r = rows.find((t) => t.url === url);
        compare("Runs " + id, url, !!r, true);
        if (!r) continue;
        compare("Run date " + id, url, row.d || row.date, r.date);
        compare("Run time " + id, url, row.s || row.time, r.time, 0.001);
        compare(
          "Run hero " + id,
          url,
          row.k || row.Frog,
          r.King?.replace("King of ", "") || r.Frog,
        );
        compare(
          "Run category " + id,
          url,
          row.v ? "Year " + (row.v === "99" ? "99" : "33") + "%" : "Any%",
          r.cat,
        );
        if (row.v)
          compare(
            "Limitations",
            url,
            { b: "Buildings Only", t: "Troops Only" }[row.v] || "None",
            r.Limitations || "None",
          );
      }
    }
    console.table(totals);
    if (bad.length) {
      console.log("Differences:", bad.length, bad.slice(0, 12));
      console.log("Compare source timestamps before interpreting changes.");
      process.exitCode = 1;
    } else console.log("Source comparison passed.");
  })
  .catch((err) => {
    console.error("Could not complete source validation:", err.message);
    process.exitCode = 2;
  });
