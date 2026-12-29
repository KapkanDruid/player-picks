"use strict";
const el = (id) => document.getElementById(id);
const isGuild = document.body.classList.contains("gladiator-guild-manager");
const menus = {
  characters: isGuild ? "Гладиаторы" : "Короли",
  items: isGuild ? "Предметы" : "Артефакты",
};
let group = Object.hasOwn(menus, Site.params.get("tab"))
    ? Site.params.get("tab")
    : "characters",
  sort = "count",
  dir = -1;
function show(v, init = false) {
  group = v;
  const data = RECORDS[v];
  Site.tabs(menus, v, show);
  el("title").textContent = data.title;
  el("note").textContent = data.note;
  sort = data.base ? "count" : "name";
  dir = data.base ? -1 : 1;
  el("filters").innerHTML =
    '<label class="grow">Поиск<input type="search" id="q" placeholder="Название или эффект"></label><button id="csv">Скачать CSV</button>';
  el("q").oninput = paint;
  if (init) {
    Site.restore(el("filters"));
    if (["name", "count", "pc"].includes(Site.params.get("order")))
      sort = Site.params.get("order");
    if (Site.params.has("dir")) dir = Site.params.get("dir") === "1" ? 1 : -1;
  }
  paint();
}
function paint() {
  const data = RECORDS[group],
    q = Site.clean(el("q").value);
  const rows = data.rows
    .filter(([id]) => Site.clean(Site.find([id])).includes(q))
    .map(([id, count]) => ({
      id,
      refs: [id],
      name: BOOK[id].ru,
      sub: BOOK[id].name,
      count,
      pc: data.base ? (100 * count) / data.base : null,
    }));
  Site.sortRows(rows, sort, dir);
  const columns = [{ k: "name", title: "Название", kind: "name" }];
  if (data.base)
    columns.push(
      { k: "count", title: data.col, kind: "num" },
      { k: "pc", title: "Доля", kind: "pct" },
    );
  else
    columns.push({
      k: "note",
      title: "Оценка",
      kind: "meta",
      html: () => "Положительное упоминание",
      sort: false,
    });
  Site.grid({
    target: "rows",
    columns,
    rows,
    sort,
    dir,
    sortBy: (key) => {
      dir = key === sort ? -dir : key === "name" ? 1 : -1;
      sort = key;
      paint();
    },
    persist: (show) =>
      Site.store({ tab: group, q: el("q").value, order: sort, dir, show }),
  });
  el("bottom").innerHTML =
    "<span>Строк — " +
    rows.length +
    " из " +
    data.rows.length +
    '</span><button id="reset">Сбросить фильтры</button>';
  el("reset").onclick = () => {
    Site.clear();
    show(group);
  };
  el("csv").disabled = !rows.length;
  el("csv").onclick = () =>
    Site.csv(document.body.className + "_" + group, [
      [
        "Название",
        "Оригинал",
        "Количество",
        "Выборка",
        "Доля",
        "Описание",
        "Вики",
      ],
      ...rows.map((r) => [
        r.name,
        r.sub,
        r.count,
        data.base,
        Site.pct(r.pc),
        BOOK[r.id].desc,
        BOOK[r.id].wiki,
      ]),
    ]);
}
show(group, true);
Site.ready();
