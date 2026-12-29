"use strict";
const data = RECORDS;

const el = (id) => document.getElementById(id),
  src = el("src"),
  mode = el("mode"),
  group = el("group"),
  qry = el("q"),
  min = el("minimum"),
  sort = el("sort");
const titles = {
  hero: "Герои",
  spec: "Специализации",
  upgrade: "Улучшения A / S",
  relic: "Реликвии",
  kit: "Стартовые наборы",
  item: "Предметы",
  wear: "Предметы героев",
  class: "Классы",
  comps: "Составы",
  pairs: "Пары",
  trios: "Тройки",
  event: "События",
  crossroad: "Развилки",
};
const opt = (key, label) =>
  '<option value="' + esc(key) + '">' + esc(label) + "</option>";
const esc = (x) =>
  String(x).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const num = (x) => Number(x).toLocaleString("ru-RU");
const pct = (x) =>
  x == null
    ? "—"
    : x > 0 && x < 0.0005
      ? "<0,1%"
      : (x * 100).toFixed(1).replace(".", ",") + "%";
const byName = (a, b) => a.localeCompare(b, "ru");
const getHero = (id) => data.M.hero[id][0];
const HERO = "Специализации",
  combo = ["comps", "pairs", "trios"];
let k = "hero",
  rows = [],
  shown = [],
  cols = [],
  ascending = false,
  tag = "",
  total,
  record,
  red,
  base;
function setup(reset = true, focus = "") {
  red = src.value === "R";
  record = data[src.value][mode.value];
  total = record.N;
  const prev = reset ? focus : group.value,
    prevsort = reset ? "games" : sort.value;
  if (reset) {
    min.value = "1";
    qry.value = "";
    tag = "";
    ascending = false;
  }
  if (!(k in record) && k !== "kit") {
    k = "hero";
    ascending = false;
    tag = "";
    min.value = "1";
    qry.value = "";
  }
  base = k === "kit" ? "relic" : k;
  el("sample").innerHTML =
    "<strong>" +
    num(total) +
    " забегов</strong> · " +
    (red ? "26.12.2026" : "30.11.2026") +
    "<br>" +
    (mode.value === "all"
      ? pct(data[src.value].redRift.N / total) +
        " выборки приходится на Red Rift"
      : "Доля рассчитана по выбранной сложности");
  Site.tabs(
    Object.fromEntries(
      Object.entries(titles).filter(([x]) => x in record || x === "kit"),
    ),
    k,
    (next) => {
      k = next;
      setup();
    },
  );
  el("title").textContent = titles[k];
  const notes = {
    hero:
      "Нажмите на имя героя, чтобы увидеть его базовые способности и перейти к специализациям. Место Leyline дано по числу боёв за всё демо и не зависит от фильтров." +
      (red
        ? " Продажа означает, что к концу забега героя уже нет ни на поле, ни в резерве."
        : ""),
    spec: "«У героя» — доля среди всех записей специализаций этого героя. «В забегах» — доля во всей выбранной выборке. Ограничение по числу забегов и поиск не меняют знаменатели.",
    upgrade:
      "Улучшения рангов A и S сгруппированы по классам. Источник объединяет применения одного улучшения разными героями. Можно отобрать доступные герою улучшения, включая классы от специализаций. Число забегов по-прежнему общее для всех героев.",
    relic:
      "Стартовые наборы вынесены отдельно. Метка режима The Red Rift исключена. Выберите редкость, чтобы сравнить реликвии одной категории.",
    kit: "Здесь только записи Starter Kit. Доля рассчитана от всех забегов выбранной сложности.",
    item: "Сравнивайте предметы одной редкости. Для просмотра частых сочетаний конкретного героя с предметами выберите Redrift → Предметы героев.",
    wear: "До шести частых сочетаний для каждого героя по версии Redrift. Процент рассчитан от всех забегов выбранной сложности.",
    class:
      "Забег с несколькими классами учитывается в каждой соответствующей строке.",
    comps:
      "40 самых частых составов в таблице Redrift. Введите имя героя, чтобы оставить составы с ним.",
    pairs:
      "40 частых пар в таблице Redrift. В одной команде может быть несколько таких пар.",
    trios:
      "40 частых троек в таблице Redrift. Тройка может входить в более крупный состав.",
    event:
      "Здесь учитывается встреча события в забеге. В этот счётчик попадают и обязательные события.",
    crossroad:
      "Тексты развилок из журнала. Переводы одного текста учитываются раздельно. Для удобства язык определён приблизительно по алфавиту.",
  };
  el("note").textContent = notes[k];
  const sums = {},
    groups = new Set();
  rows = [];
  for (const [id, v] of Object.entries(record[base])) {
    let [name, cat, url, tags, eligible] = data.M[base]?.[id] || [
      "",
      "",
      "",
      [],
    ];
    if (k === "kit") {
      if (cat !== "Стартовый набор") continue;
      name = name.replace(/^Starter Kit: /, "");
      cat = "";
    }
    if (k === "relic" && ["Стартовый набор", "Метка режима"].includes(cat))
      continue;
    if (k === "wear") {
      let [h, i] = id.split("_");
      [name, , url] = data.M.item[i];
      cat = getHero(h);
    }
    if (combo.includes(k)) name = id.split("_").map(getHero).join(" + ");
    if (k === "spec") sums[cat] = (sums[cat] || 0) + v[0];
    if (k === "upgrade" && !cat) cat = "Без класса в данных";
    if (cat) cat.split(", ").forEach((c) => groups.add(c));
    const link = url
      ? /^https:\/\/redrift\.gg\//.test(url)
        ? url
        : "https://dood.gg" + url + "/"
      : "";
    rows.push({
      id,
      name,
      cat,
      link,
      eligible: eligible || [],
      tags: tags || [],
      games: v[0],
      rate: v[0] / total,
      win: v[1],
      official: k === "hero" ? data.OFF[name] : null,
      reserve: k === "hero" ? (red ? v[4] : v[2]) : null,
      sold: k === "hero" && red ? v[2] : null,
      decided: red && k !== "hero" ? v[2] : null,
    });
  }
  if (k === "spec")
    for (let r of rows) {
      r.denom = sums[r.cat];
      r.part = r.games / r.denom;
    }
  const label = {
    spec: "Все герои",
    wear: "Все герои",
    hero: "Все классы",
    upgrade: "Все классы",
    item: "Все редкости",
    relic: "Все редкости",
    crossroad: "Все языки",
  };
  group.hidden = !groups.size;
  group.innerHTML =
    opt("", label[k] || "Все группы") +
    [...groups]
      .sort(byName)
      .map((t) => opt(t, t))
      .join("");
  if (k === "upgrade") {
    const heroList = Object.values(data.M.hero)
      .map((h) => h[0])
      .sort(byName);
    group.innerHTML +=
      '<optgroup label="Доступно герою">' +
      heroList.map((h) => opt("@" + h, "Герой · " + h)).join("") +
      "</optgroup>";
    heroList.forEach((h) => groups.add("@" + h));
  }
  group.value = groups.has(prev) ? prev : "";
  cols = [
    ["name", k === "hero" ? "Герой" : "Название", ""],
    ["games", "Забеги", "num"],
    ["rate", "В забегах", ""],
  ];
  if (k === "spec") cols.push(["part", "У героя", ""]);
  cols.push(["win", red && k === "hero" ? "Акт 2" : "Победы", ""]);
  if (k === "hero") {
    cols.push(["official", "Место Leyline", "extra"]);
    if (red) cols.push(["sold", "Продан", "extra"]);
    cols.push(["reserve", "Резерв", "extra"]);
  }
  sort.innerHTML = cols
    .filter((c) => c[0] !== "rate")
    .map(([id, t]) =>
      opt(
        id,
        id === "games"
          ? "По популярности"
          : id === "name"
            ? "По названию"
            : id === "part"
              ? "Доля у героя"
              : t,
      ),
    )
    .join("");
  sort.value = cols.some((c) => c[0] === prevsort) ? prevsort : "games";
  if (sort.value !== prevsort) ascending = false;
  let params =
    "kind=" +
    base +
    "&game_version=0.5.14" +
    (mode.value === "all" ? "" : "&mode=" + mode.value) +
    "&min_games=1";
  el("source").href = red
    ? "https://redrift.gg/meta"
    : "https://dood.gg/en/guildrun/tiers/?" + params + "&metric=play_rate";
  el("raw").href = red
    ? "https://redrift.gg/meta/_payload.json"
    : "https://api.dood.gg/guildrun/stats?" + params;
  for (const r of rows) {
    r.refs =
      k === "wear"
        ? ["hero:" + r.id.split("_")[0], "item:" + r.id.split("_")[1]]
        : combo.includes(k)
          ? r.id.split("_").map((id) => "hero:" + id)
          : [base + ":" + r.id];
    r.terms = Site.clean(
      [r.name, r.cat, ...r.tags, ...r.eligible, Site.find(r.refs)].join(" "),
    );
  }
  if (!rows.some((r) => r.tags.includes(tag))) tag = "";
  render();
}
function render() {
  let key = sort.value,
    search = qry.value.trim().toLowerCase(),
    f = group.value;
  shown = rows.filter(
    (r) =>
      r.games >= +min.value &&
      (!f ||
        r.cat.split(", ").includes(f) ||
        (f.startsWith("@") && r.eligible.includes(f.slice(1)))) &&
      (!tag || r.tags.includes(tag)) &&
      r.terms.includes(Site.clean(search)),
  );
  shown.sort((a, b) => {
    if (a[key] == null || b[key] == null)
      return (a[key] == null) - (b[key] == null);
    const delta = key === "name" ? byName(a.name, b.name) : a[key] - b[key];
    return (
      (ascending ? 1 : -1) * delta ||
      b.games - a.games ||
      byName(a.name, b.name)
    );
  });
  el("count").textContent = shown.length + " из " + rows.length;

  el("export").disabled = shown.length === 0;
  let chips = "";
  if (["spec", "wear"].includes(k))
    chips = ["Rowan", "Nyx", "Tilly", "Dragomir"]
      .map((h) => '<button data-who="' + h + '">' + h + "</button>")
      .join("");
  if (k === "hero")
    chips =
      '<button data-who="Rowan">Три специализации Rowan →</button><button data-key="official">Рейтинг Leyline</button>';
  let tags = [...new Set(rows.flatMap((r) => r.tags))];
  if (tags.length)
    chips += tags
      .sort(byName)
      .map(
        (t) =>
          '<button data-tag="' +
          esc(t) +
          '" ' +
          (tag === t ? 'aria-pressed="true"' : "") +
          ">" +
          esc(t) +
          "</button>",
      )
      .join("");
  if (f || tag || search || min.value !== "1" || key !== "games" || ascending)
    chips += '<button data-reset="1">Сбросить</button>';
  el("mini").innerHTML = chips;
  let msg = "";
  if (k === "upgrade" && f.startsWith("@"))
    msg =
      "<b>" +
      esc(f.slice(1)) +
      "</b> · Эти варианты встречаются в списке улучшений героя на Redrift. Частоты рассчитаны по всем героям.";
  if (k === "spec" && f) {
    const h = rows.filter((r) => r.cat === f).sort((a, b) => b.games - a.games);
    if (h.length)
      msg =
        "<b>" +
        esc(f) +
        "</b> · " +
        num(h[0].denom) +
        " записей · " +
        h
          .map((r) => esc(r.name) + " <b>" + esc(pct(r.part)) + "</b>")
          .join(" · ") +
        (h.length < 3 ? " · В данных есть не все специализации." : "");
  }
  if (tag)
    msg +=
      (msg ? "<br>" : "") +
      "Метка «" +
      esc(tag) +
      "» отмечает упоминание механики в описании эффекта. Подробности доступны по ссылке в строке.";
  el("summary").innerHTML = msg ? '<div class="tip">' + msg + "</div>" : "";

  const shownRows = shown.map((r) => {
    const desc = BOOK[r.refs[0]];
    const sub = [
      r.cat,
      !combo.includes(k) && k !== "wear" && desc.ru && desc.ru !== r.name
        ? desc.ru
        : "",
    ]
      .filter(Boolean)
      .join(" · ");
    const more =
      k === "hero"
        ? '<button class="next" data-who="' +
          esc(r.name) +
          '">Специализации ' +
          esc(r.name) +
          " →</button>"
        : "";
    return {
      ...r,
      sub,
      more,
      rate: r.rate * 100,
      part: r.part == null ? null : r.part * 100,
    };
  });
  const columns = cols.map(([id, title]) => ({
    k: id,
    title,
    kind:
      id === "name"
        ? "name"
        : ["rate", "part"].includes(id)
          ? "pct"
          : id === "win"
            ? "win"
            : "num",
    sort: id === "rate" ? false : id,
    html: ["win", "reserve", "sold"].includes(id)
      ? (r) => esc(pct(r[id]))
      : id === "official"
        ? (r) => "№ " + r.official
        : null,
  }));
  Site.grid({
    target: "rows",
    rows: shownRows,
    columns,
    sort: key,
    dir: ascending ? 1 : -1,
    sortBy: by,
    persist: (show) =>
      Site.store({
        tab: k,
        src: src.value,
        mode: mode.value,
        group: group.value,
        minimum: min.value === "1" ? "" : min.value,
        q: qry.value,
        tag,
        sort: sort.value === "games" ? "" : sort.value,
        up: ascending ? "1" : "",
        show,
      }),
  });
  el("foot").textContent =
    "Строк в таблице — " +
    shown.length +
    " из " +
    rows.length +
    ". Выборка — " +
    num(total) +
    " забегов. " +
    (k === "spec" ? "Доля у героя рассчитана до применения фильтров. " : "") +
    (red && k !== "hero"
      ? "Процент побед учитывает только известные исходы. "
      : "");
}
function download() {
  const q = (x) => {
    let a = String(x ?? "");
    if (/^\s*[=+@-]/.test(a)) a = "'" + a;
    return '"' + a.replace(/"/g, '""') + '"';
  };
  const part = (x) => (x == null ? "" : (100 * x).toFixed(3).replace(".", ","));
  const contents = [
    [
      "№",
      "Источник",
      "Версия",
      "Сложность",
      "База",
      "Категория",
      "ID",
      "Название",
      "Группа",
      "Забеги",
      "Доля забегов, %",
      "Записи специализаций героя",
      "Доля у героя, %",
      red && k === "hero" ? "Прошли акт 2, %" : "Победы, %",
      "Известные исходы Redrift",
      "Место Leyline",
      "Продан, %",
      "Резерв, %",
      "Метки",
      "Ссылка",
    ],
    ...shown.map((r, i) => [
      i + 1,
      src.selectedOptions[0].text,
      "0.5.14",
      mode.selectedOptions[0].text,
      total,
      titles[k],
      r.id,
      r.name,
      r.cat,
      r.games,
      part(r.rate),
      r.denom,
      part(r.part),
      part(r.win),
      r.decided,
      r.official,
      part(r.sold),
      part(r.reserve),
      r.tags.join(", "),
      r.link,
    ]),
  ];
  const file = new Blob(
    ["\ufeff", contents.map((row) => row.map(q).join(";")).join("\r\n")],
    { type: "text/csv;charset=utf-8" },
  );
  const a = document.createElement("a");
  a.download = ["Guildrun", src.value, mode.value, k].join("_") + ".csv";
  a.href = URL.createObjectURL(file);
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 15000);
}
function by(id) {
  ascending =
    sort.value === id ? !ascending : ["official", "name"].includes(id);
  sort.value = id;
  render();
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const { tab, who, key, reset, tag: t } = btn.dataset;
  if (tab) return;
  else if (who) {
    Site.clear();
    const jump = k === "hero" && btn.closest("tbody");
    if (k !== "wear") k = "spec";
    setup(true, who);
    if (jump) el("tabs").scrollIntoView({ block: "start" });
  } else if (key) {
    if (btn.closest("#mini")) {
      sort.value = key;
      ascending = true;
      render();
    } else by(key);
  } else if (reset) {
    Site.clear();
    setup();
  } else if (t) {
    tag = tag === t ? "" : t;
    render();
  } else if (btn.id === "export") download();
});
qry.oninput = render;
min.onchange = group.onchange = render;
sort.onchange = () => {
  ascending = ["official", "name"].includes(sort.value);
  render();
};
src.onchange = mode.onchange = () => {
  Site.clear();
  setup(false);
};

Site.restore(el("scope"));
const first = Site.params.get("tab");
if (Object.hasOwn(titles, first)) k = first;
const saved = Site.params.get("show");
setup();
Site.restore(el("filters"));
tag = rows.some((r) => r.tags.includes(Site.params.get("tag")))
  ? Site.params.get("tag")
  : "";
ascending = Site.params.get("up") === "1";
Site.expand(saved);
render();
Site.ready();
