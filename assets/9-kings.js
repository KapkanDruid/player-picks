"use strict";
const $ = (id) => document.getElementById(id),
  D = RECORDS,
  { K, M, refs: R, posts: P } = D;
const esc = (t) =>
    String(t ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  link = (url, name) =>
    '<a href="' +
    esc(url) +
    '" rel="noreferrer" target="_blank">' +
    esc(name) +
    " ↗</a>",
  pLink = (i) => link(P.find((x) => x.i === i).u, "№" + i),
  frac = (x) => Number(x).toFixed(1).replace(".", Locale.decimal) + "%",
  date = (t) => t.split("-").reverse().join("."),
  numa = (a) => new Set(a.map((x) => x.a)).size;
const tabs = {
  c: L("Карты"),
  pair: L("Пары карт"),
  k: L("Короли в билдах"),
  shots: L("Скриншоты"),
  votes: L("Любимые короли"),
  runs: L("Спидраны"),
  e: L("Указы"),
  p: L("Перки"),
  ach: L("Достижения"),
  dev: L("От студии"),
};
const periods = {
  ea: L("С 23.05.25 · без демо"),
  rel: L("С 12.11.26 · релиз 1.0"),
  r29: L("С 29.07.26 · патч №29"),
  early: "23.05.25 – 28.07.26",
  yr: L("Только 2026 год"),
  full: L("Весь период с демо"),
  demo: L("Только демо"),
};
const check = (x) =>
  ({
    ea: x.d >= "2025-05-23",
    rel: x.d >= "2026-11-12",
    r29: x.d >= "2026-07-29",
    early: x.d >= "2025-05-23" && x.d < "2026-07-29",
    yr: x.d.startsWith("2026"),
    full: true,
    demo: x.d < "2025-05-23",
  })[val("period")];
const captions = {
  c: [
    L("Карты, которые называют в сборках"),
    L(
      "За 100% взяты сообщения с хотя бы одной распознанной картой. Карта учитывается один раз за сообщение. Фильтры колоды и типа скрывают строки и сохраняют знаменатель.",
    ),
  ],
  pair: [
    L("Какие карты называют вместе"),
    L(
      "Одно сообщение может описывать несколько этапов или вариантов билда. Совместное упоминание само по себе не доказывает, что карты одновременно стояли на поле.",
    ),
  ],
  k: [
    L("За кого собирали необычные билды"),
    L(
      "Включены сообщения с одним однозначно указанным основным королём. Здесь есть и разборы своих партий, и советы по сборкам.",
    ),
  ],
  e: [
    L("Указы в рассказах игроков"),
    L(
      "Считаются сообщения, где автор явно назвал взятый указ. Копии не умножают результат. Советы без подтверждения выбора пропущены.",
    ),
  ],
  p: [
    L("Перки в рассказах игроков"),
    L(
      "Явных названий взятых перков мало. Описания одного лишь эффекта пропущены. Для выводов о предпочтениях всей аудитории этих данных недостаточно.",
    ),
  ],
  shots: [
    L("За кого сыграли авторы скриншотов"),
    L(
      "Из 288 последних публикаций Steam за 4–27 декабря 2026 года отобраны 78 итоговых экранов с читаемым королём и годом. Взято по одному самому свежему из них от каждого автора. Режимы и сложности разные.",
    ),
  ],
  votes: [
    L("Кого назвали любимым на Reddit"),
    L(
      "Пять обсуждений, 64 прямых ответа. Из 59 различимых аккаунтов 39 назвали одного явного фаворита. Учитывается один ответ от человека. Доступность королей менялась со временем. Нажмите «Открыть» в столбце примеров, чтобы прочитать мотивы.",
    ),
  ],
  runs: [
    L("Кого выбрали для прохождения на время"),
    L(
      "Только проверенные заявки Speedrun.com за 2025–2026 годы. Результаты до версии 1.0. Участник мог отправить несколько забегов. Можно оставить по одному быстрейшему в пределах выбранных условий.",
    ),
  ],
  ach: [
    L("Какие действия совершали хотя бы раз"),
    L(
      "Steam показывает долю игроков, получивших конкретное достижение за всё время. Условия и даты добавления различаются. Эти проценты не измеряют шансы выбора или победы в партии.",
    ),
  ],
};
const keys = {
  c: L("Карта"),
  pair: L("Две карты"),
  k: L("Король"),
  shots: L("Король"),
  votes: L("Король"),
  runs: L("Король"),
  e: L("Указ"),
  p: L("Перк"),
  ach: L("Условие достижения"),
};
const isforum = () => ["c", "e", "p", "pair", "k"].includes(tab),
  isitem = () => ["c", "e", "p"].includes(tab);
let tab = "c",
  sort = "pc",
  dir = -1,
  limit = 25,
  rows = [],
  visible = [],
  pool = [],
  cols = [],
  title = "",
  denom = 0;
const val = (id) => $(id)?.value || "",
  options = (id, caption, d) =>
    "<label>" +
    caption +
    '<select id="' +
    id +
    '">' +
    Object.entries(d)
      .map(([k, v]) => '<option value="' + esc(k) + '">' + esc(v) + "</option>")
      .join("") +
    "</select></label>",
  dictionary = (list) =>
    Object.fromEntries([...new Set(list)].sort().map((v) => [v, L(v)])),
  count = (t, f) => t.filter(f).length;
function go(v, focus = false) {
  tab = v;
  dir = -1;
  sort = "pc";
  limit = 25;
  Site.tabs(tabs, tab, go);
  $("pane").hidden = v === "dev";
  $("dev").hidden = v !== "dev";
  if (focus) $("tabs").scrollIntoView({ block: "start" });
  if (v === "dev") {
    Site.store({ tab });
    return;
  }
  [$("title").textContent, $("note").textContent] = captions[tab];
  let s = "";
  if (isforum()) s += options("period", L("Дата сообщения"), periods);
  if (v === "c" || v === "pair")
    s += options("coding", L("Как считать карты"), {
      tagged: L("Исходная разметка"),
      literal: L("По названию"),
    });
  if (tab === "c" || tab === "pair")
    s += options("king", L("Король в описании"), {
      "": L("Все, включая неизвестных"),
      ...Object.fromEntries(Object.entries(K).slice(0, 9)),
    });
  if (isitem()) {
    const owners = new Set(P.flatMap((x) => x[v]).map((n) => M[n][1]));
    s += options("owner", L("Источник карты или бонуса"), {
      "": L("Все колоды"),
      ...Object.fromEntries(Object.entries(K).filter(([k]) => owners.has(k))),
    });
    if (tab === "c")
      s += options("kind", L("Тип"), {
        "": L("Все типы"),
        ...dictionary(P.flatMap((x) => x.c).map((n) => M[n][2])),
      });
  }
  if (v === "pair")
    s +=
      options("anchor", L("С чем сочетают"), {
        "": L("Любая карта"),
        ...dictionary(P.flatMap((x) => x.c)),
      }) +
      options("min", L("Минимум"), {
        all: L("От 1 упоминания"),
        two: L("От 2 упоминаний"),
        five: L("От 5 упоминаний"),
      });
  if (v === "shots")
    s += options("stage", L("Прожито лет"), {
      "": L("Все итоги"),
      long: L("99 лет и больше"),
      short: L("Меньше 99 лет"),
    });
  if (v === "votes")
    s += options("topic", L("Обсуждение"), {
      "": L("Все пять обсуждений"),
      ...Object.fromEntries(
        D.topics.map((t) => [t.id, date(t.date) + " · " + t.n + L(" отв.")]),
      ),
    });
  if (v === "runs")
    s +=
      options("goal", L("Категория"), {
        y33: L("33-й год · без ограничений"),
        y99: L("99-й год"),
        b: L("33-й год · только здания"),
        t: L("33-й год · только отряды"),
      }) +
      options("lev", L("Сложность"), {
        "": L("Обе сложности"),
        King: L("Король"),
        Peasant: L("Крестьянин"),
      }) +
      options("unit", L("Подсчёт"), {
        all: L("Все результаты"),
        best: L("Лучший от каждого"),
      });
  if (v === "ach")
    s += options("group", L("Действие"), {
      "": L("Все группы"),
      ...dictionary(D.ach.map((x) => x.g)),
    });
  $("filters").innerHTML =
    s +
    L('<label class="grow">Поиск<input id="q" type="search" placeholder="') +
    (v === "c" ? L("Крыса или Lab Rat") : L("Название или ключевое слово")) +
    L('"></label><button id="csv">Скачать CSV</button>') +
    (v === "ach" ? "" : L('<button id="raw">Примеры CSV</button>'));
  $("filters")
    .querySelectorAll("select")
    .forEach(
      (o) =>
        (o.onchange = () => {
          limit = 25;
          build();
        }),
    );
  $("q").oninput = () => {
    limit = 25;
    draw();
  };
  $("csv").onclick = () => download(false);
  if ($("raw")) $("raw").onclick = () => download(true);
  build();
}
function build() {
  let tips = "",
    metric = "",
    group = new Map();
  const add = (n, x) => {
    if (!group.has(n)) group.set(n, []);
    group.get(n).push(x);
  };
  cols = { name: keys[tab] };
  rows = [];
  if (isforum()) {
    let f = tab === "pair" ? "c" : tab;
    pool = P.filter(
      (x) => x[f].length && check(x) && (!val("king") || val("king") === x.k),
    );
    const literal = f === "c" && val("coding") === "literal";
    if (f === "c") {
      if (literal) pool = pool.map((x) => ({ ...x, c: x.literal || [] }));
      $("note").textContent = literal
        ? L(
            "Проверка на тех же сообщениях. Ищем полное название по-русски или по-английски и простые формы множественного числа. Сокращения пропускаются, обычные слова могут дать ложные совпадения. Знаменатель до отбора пары остаётся прежним.",
          )
        : captions[tab][1] +
          L(
            " В разметке есть пропуски и неоднозначные сокращения. Сравните с режимом «По названию».",
          );
    }
    for (const x of pool) {
      if (f === "k") add(x.k, x);
      else if (tab === "pair") {
        let a = [...x.c].sort();
        for (let i = 0; i < a.length; i++)
          for (let j = i + 1; j < a.length; j++) add(a[i] + " + " + a[j], x);
      } else for (let n of x[f]) add(n, x);
    }
    if (!literal && tab === "c" && !val("king") && val("period") === "ea")
      tips =
        L(
          "Из 68 сообщений со Shrine в 54 есть и Lab Rat (79,4%). Среди 164 сообщений с Lab Rat святилище есть в 54 (32,9%). ",
        ) +
        pLink(1203) +
        " · " +
        pLink(1528);
    if (tab === "k")
      tips =
        L("Колоду можно дополнять чужими картами. Например, в ") +
        pLink(1236) +
        L(" игрок за Алчность добавил к наёмникам кладбище из колоды Крови.");
    if (tab === "pair")
      tips = val("anchor")
        ? L("Доля рассчитана среди сообщений с картой ") +
          esc(val("anchor")) +
          "."
        : L(
            "В знаменателе все сообщения с картами. Выберите конкретную карту, чтобы увидеть частоту её сочетаний с остальными.",
          );
    if (tab === "e" && ["ea", "full", "early"].includes(val("period")))
      tips =
        L(
          "Overwork даёт постройкам поддержки дополнительное срабатывание. Игроки сочетали его со святилищами и лабораторными крысами. ",
        ) + pLink(1456);
    if (!literal && val("period") === "rel" && tab === "c" && !val("king"))
      tips =
        L(
          "После выхода 1.0 в теме всего 14 сообщений с названиями карт. В шести встречается Slime, в трёх из этих шести — и Singularity. ",
        ) +
        pLink(1592) +
        " · " +
        pLink(1594);
    if (literal && tab === "c")
      tips = L(
        "«Rats» не совпадает с Lab Rat. Разница между способами подсчёта показывает, как меняется результат от трактовки текста.",
      );
    if (val("anchor")) pool = pool.filter((x) => x.c.includes(val("anchor")));
    metric =
      L("Сообщений — ") +
      pool.length +
      L(" · авторов — ") +
      numa(pool) +
      " · " +
      link(R.forum, "Steam");
    if (isitem()) cols.owner = L("Колода");
    cols.n = L("Сообщ.");
    cols.pc = L("Доля");
    cols.auth = L("Авторы");
  } else if (tab === "shots") {
    pool = D.shots.filter(
      (x) => !val("stage") || (val("stage") === "long" ? x.y >= 99 : x.y < 99),
    );
    pool.forEach((x) => add(x.k, x));
    metric =
      L("Авторов — ") +
      pool.length +
      " · " +
      link(R.screens, L("Галерея Steam"));
    cols.n = L("Экраны");
    cols.pc = L("Доля");
    cols.med = L("Медиана лет");
    tips = L(
      "Игроки сами решают, чем поделиться. Затяжные и необычные партии могут быть представлены чаще. Джокер показан отдельно.",
    );
  } else if (tab === "votes") {
    pool = D.votes.filter((x) => !val("topic") || x.thread === val("topic"));
    pool.forEach((x) => add(x.k, x));
    cols.n = L("Ответы");
    cols.pc = L("Доля");
    metric =
      L("Ответов — ") +
      pool.length +
      " · " +
      D.topics
        .filter((t) => !val("topic") || t.id === val("topic"))
        .map((t) => link(t.url, date(t.date)))
        .join(" · ");
    tips =
      L(
        "Эти ответы не удалось независимо подтвердить. Значения приведены по исходной разметке. Мнения об Алчности расходятся. ",
      ) +
      link(
        "https://www.reddit.com/r/9Kings/comments/1kv3ghn/comment/mutn1ce/",
        L("Один игрок"),
      ) +
      L(" любит тратить золото на поиск редких сочетаний. ") +
      link(
        "https://steamcommunity.com/app/2784470/discussions/0/601906153570506789/#c601906267549617881",
        L("Другой"),
      ) +
      L(
        " недоволен тем, что траты уменьшают армию наёмников. Второй отзыв из Steam в подсчёт Reddit не входит.",
      );
  } else if (tab === "runs") {
    pool = D.runs.filter(
      (x) =>
        x.v === val("goal").replace("y", "") &&
        (!val("lev") || x.l === val("lev")),
    );
    if (val("unit") === "best")
      pool = [
        ...new Map(
          [...pool].sort((a, b) => b.s - a.s).map((x) => [x.a, x]),
        ).values(),
      ];
    pool.forEach((x) => add(x.k, x));
    cols.n = L("Забеги");
    cols.pc = L("Доля");
    cols.auth = L("Игроки");
    cols.best = L("Лучшее время");
    metric =
      L("Забегов — ") +
      pool.length +
      L(" · участников — ") +
      numa(pool) +
      " · " +
      link(R.speed, "Speedrun.com") +
      " · " +
      link(R.api, "API");
    tips = L(
      "Показаны только опубликованные и проверенные результаты. Люди, которые загружают спидраны, целенаправленно сокращают время прохождения.",
    );
  } else {
    pool = D.ach.filter((x) => !val("group") || val("group") === x.g);
    rows = pool.map((x) => ({
      name: Locale.en ? BOOK["ach:" + x.i].desc : x.r,
      sub: x.n,
      owner: L(x.g),
      pc: x.pc,
      search: x.r + " " + x.n + " " + x.g,
      id: x.i,
    }));
    cols.owner = L("Группа");
    cols.pc = L("Игроки Steam");
    metric =
      L("Достижений — ") +
      pool.length +
      L(" из 99 · ") +
      link(R.ach, "Steam") +
      " · " +
      link(R.aapi, "API");
    tips = L(
      "9 зачарований на отряде получили 71,1% игроков. Девять разных зачарований на одном бойце — 24,0%. Для второго достижения условие строже.",
    );
  }
  denom = pool.length;
  if (["k", "shots", "votes", "runs"].includes(tab) && pool.length)
    for (const k of Object.keys(K).slice(0, tab === "shots" ? 10 : 9)) {
      if (!group.has(k)) group.set(k, []);
    }
  for (const [n, t] of group) {
    const item = M[n],
      pair = n.split(" + "),
      isK = !!K[n],
      ys = tab === "shots" ? t.map((x) => x.y).sort((a, b) => a - b) : [];
    if (
      isitem() &&
      ((val("owner") && item[1] !== val("owner")) ||
        (val("kind") && item[2] !== val("kind")))
    )
      continue;
    if (
      tab === "pair" &&
      ((val("anchor") && !pair.includes(val("anchor"))) ||
        t.length < { all: 1, two: 2, five: 5 }[val("min")])
    )
      continue;
    const name = isK ? K[n] : n,
      sub = isK
        ? n === "Joker"
          ? n
          : "King of " + n
        : tab === "pair"
          ? pair.map((a) => M[a][0]).join(" + ")
          : item[0] + (tab === "c" ? " · " + item[2] : "");
    const owner = isitem() ? K[item[1]] : "";
    rows.push({
      id: n,
      name,
      sub: Locale.en
        ? isK
          ? n === "Joker"
            ? ""
            : "King of " + n
          : tab === "c"
            ? L(item[2])
            : ""
        : sub,
      owner,
      n: t.length,
      pc: (100 * t.length) / denom,
      auth: numa(t),
      med: ys.length
        ? (ys[Math.floor(ys.length / 2)] +
            ys[Math.floor((ys.length - 1) / 2)]) /
          2
        : null,
      best: t.length && tab === "runs" ? Math.min(...t.map((x) => x.s)) : null,
      t,
      search: [name, sub, owner, n].join(" "),
    });
  }
  $("metric").innerHTML = metric;
  $("guide").innerHTML = tips;
  draw();
}
function formatTime(s) {
  return s == null
    ? "—"
    : Math.floor(s / 60) +
        ":" +
        String(Math.floor(s % 60)).padStart(2, "0") +
        (s % 1
          ? Locale.decimal + String(Math.round(1000 * (s % 1))).padStart(3, "0")
          : "");
}
const clean = (s) => s.toLowerCase().replaceAll("ё", "е").trim(),
  label = (r, k) =>
    k === "pc" ? frac(r.pc) : k === "best" ? formatTime(r.best) : (r[k] ?? "—");

function draw() {
  for (const r of rows) {
    r.refs =
      tab === "ach"
        ? ["ach:" + r.id]
        : tab === "pair"
          ? r.id.split(" + ")
          : [r.id];
    r.id = String(r.id);
  }
  visible = Site.sortRows(
    rows.filter((r) =>
      clean(r.search + " " + Site.find(r.refs)).includes(clean(val("q"))),
    ),
    sort,
    dir,
  );
  const columns = Object.entries(cols).map(([k, title]) => ({
    k,
    title,
    kind:
      k === "name"
        ? "name"
        : k === "pc"
          ? "pct"
          : k === "owner"
            ? "meta"
            : "num",
    html: k === "best" ? (r) => formatTime(r.best) : null,
  }));
  if (tab !== "ach")
    columns.push({
      k: "examples",
      title: L("Примеры"),
      sort: false,
      kind: "actions",
      html: (r, i) =>
        r.n
          ? '<button class="examples" data-e="' + i + L('">Открыть</button>')
          : "—",
    });
  Site.grid({
    target: "rows",
    rows: visible.slice(0, limit),
    columns,
    sort,
    dir,
    sortBy: (k) => {
      dir = k === sort ? -dir : ["owner", "name", "best"].includes(k) ? 1 : -1;
      sort = k;
      draw();
    },
    persist: (show) =>
      Site.store({
        tab,
        ...Site.controls($("filters")),
        order: sort,
        up: dir === 1 ? "1" : "",
        limit: limit > 25 ? limit : "",
        show,
      }),
  });
  $("bottom").innerHTML =
    L("<span>Строк — ") +
    Math.min(visible.length, limit) +
    L(" из ") +
    visible.length +
    "</span>" +
    (visible.length > limit
      ? L('<button id="more">Показать ещё</button>')
      : "") +
    L('<button id="reset">Сбросить фильтры</button>');
  if ($("more"))
    $("more").onclick = () => {
      limit += 50;
      draw();
    };
  $("reset").onclick = () => go(tab);
  $("csv").disabled = !visible.length;
  if ($("raw")) $("raw").disabled = !visible.length;
}
function detail(i) {
  const r = visible[i];
  $("mt").textContent = r.name + " · " + r.n + L(" из ") + denom;
  let a = [...r.t].sort((x, y) =>
    tab === "runs" ? x.s - y.s : String(y.d).localeCompare(String(x.d)),
  );
  let intro = isforum()
    ? L(
        "Ссылки ведут на конкретные сообщения. В каждом перечислены распознанные элементы. Карты могли встречаться на разных этапах сборки.",
      )
    : tab === "shots"
      ? L(
          "Ссылка открывает экран итогов. Номер соответствует позиции в исходной галерее.",
        )
      : tab === "votes"
        ? L(
            "Смысл ответа передан по-русски. Нажмите дату для перехода к комментарию.",
          )
        : L("Самые быстрые попытки идут первыми.");
  $("evidence").innerHTML =
    '<p class="muted" style="margin:12px 0">' +
    intro +
    "</p>" +
    a
      .map((x) => {
        let s = "";
        if (isforum())
          s =
            link(x.u, "Steam №" + x.i) +
            " · " +
            date(x.d) +
            L(" · автор #") +
            x.a +
            (x.k ? " · " + K[x.k] : "") +
            "<p>" +
            esc(x.c.join(" · ")) +
            "</p>" +
            (x.e.length
              ? L("<small>Указы — ") + esc(x.e.join(", ")) + "</small>"
              : "") +
            (x.p.length
              ? L("<small>Перки — ") + esc(x.p.join(", ")) + "</small>"
              : "");
        if (tab === "shots")
          s =
            link(x.u, L("Скриншот №") + (x.i + 1)) +
            L(" · прожито лет — ") +
            x.y;
        if (tab === "votes")
          s =
            link(x.u, L("Ответ · ") + date(x.d)) +
            " · " +
            link(
              D.topics.find((t) => t.id === x.thread).url,
              L("Вся тема на Reddit"),
            ) +
            "<p>" +
            esc(x.why || L("Автор назвал короля без объяснения.")) +
            "</p>";
        if (tab === "runs")
          s =
            link(x.u, formatTime(x.s)) +
            " · " +
            date(x.d) +
            " · " +
            esc(x.l) +
            "<small>" +
            esc(x.patch) +
            L(" · участник ") +
            esc(x.a) +
            "</small>";
        return '<div class="proof">' + s + "</div>";
      })
      .join("");
  $("modal").showModal();
  $("modal").scrollTop = 0;
}
function download(raw) {
  let opts = [...$("filters").querySelectorAll("select")]
      .map((s) => s.selectedOptions[0].textContent)
      .join(" / "),
    lines = [];
  if (raw) {
    lines = [
      [
        L("Раздел"),
        L("Фильтры"),
        L("Дата"),
        L("Ссылка"),
        L("Король"),
        L("Автор в источнике"),
        L("Комментарий Steam"),
        L("Карты"),
        L("Указы"),
        L("Перки"),
        L("Мотив выбора"),
        L("Лет"),
        L("Секунды"),
        L("Сложность"),
        L("Патч"),
      ],
    ];
    for (let x of new Set(visible.flatMap((r) => r.t)))
      lines.push([
        tabs[tab],
        opts,
        x.d,
        x.u,
        K[x.k],
        x.a,
        isforum() ? x.i : "",
        x.c?.join(", "),
        x.e?.join(", "),
        x.p?.join(", "),
        x.why,
        x.y,
        x.s,
        x.l,
        x.patch,
      ]);
  } else {
    lines = [
      [
        L("Раздел"),
        L("Фильтры"),
        ...Object.values(cols),
        L("Подпись"),
        L("Знаменатель"),
        L("Источник"),
      ],
    ];
    for (const r of visible)
      lines.push([
        tabs[tab],
        opts,
        ...Object.keys(cols).map((k) => label(r, k)),
        r.sub,
        tab === "ach" ? L("Игроки Steam") : denom,
        r.t?.[0]?.u || (tab === "ach" ? R.ach : ""),
      ]);
  }

  Site.csv("9Kings_" + tab + (raw ? "_examples" : ""), lines);
}
$("rows").addEventListener("click", (e) => {
  const i = e.target.closest("[data-e]")?.dataset.e;
  if (i !== undefined) detail(+i);
});
document.querySelectorAll("[data-jump]").forEach(
  (b) =>
    (b.onclick = () => {
      Site.clear();
      go(b.dataset.jump, true);
    }),
);
$("close").onclick = () => $("modal").close();
$("modal").onclick = (e) => {
  if (
    e.target === $("modal") &&
    (e.clientX < $("modal").getBoundingClientRect().left ||
      e.clientX > $("modal").getBoundingClientRect().right)
  )
    $("modal").close();
};
$("sources").innerHTML = [
  link(R.forum, "Show us your wildest BUILDS!") +
    L(
      " · В исходном отчёте рассмотрены 1 613 комментариев от 23.02.2025 до 24.12.2026, в том числе 1 365 с текстом после удаления цитат и ссылок. Без ограничения по дате выделены 756 сообщений с картами от 690 авторов, 175 с основным королём, 62 с указом и 9 с перком. Эти группы пересекаются.",
    ),
  L(
    "В описаниях сборок и рекомендациях искались названия, понятные сокращения и варианты написания, преимущественно по-английски. В исходной разметке учитывался контекст. Карты на изображениях не распознавались. Возможны пропуски и ошибки интерпретации. Точные повторы одного автора исключены. «Авторы» — уникальные аккаунты в строке. Номера авторов Steam условные. Варианты Хаоса учтены под базовым именем, когда оно звучало явно.",
  ),
  L(
    "Периоды задаются датой сообщения по UTC, а не версией клиента. По умолчанию отсчёт с 23 мая 2025. Граница выхода ",
  ) +
    link(R.rel, L("версии 1.0")) +
    L(
      " — 12 ноября 2026. В старых сообщениях встречаются изменённые карты. Категория колоды указывает происхождение карты, и у играющего короля она может быть позаимствована.",
    ),
  L("Названия сверялись с ") +
    link(R.w + "Cards", L("картами")) +
    ", " +
    link(R.w + "Perks", L("перками")) +
    ", " +
    link(R.w + "Decrees", L("указами")) +
    L(" и ") +
    link(R.items, L("каталогом LoadoutGG")) +
    L(
      ". Русские подписи даны для поиска по смыслу и могут отличаться от локализации.",
    ),
  link(R.screens, "Steam") +
    L(
      " · У итоговых экранов учтён заголовок с именем правителя. Показатель лет — из правой панели. Результаты режимов, сложностей и испытаний смешаны. Количество сыгранных одним игроком партий неизвестно.",
    ),
  "Reddit · " +
    D.topics.map((t) => link(t.url, date(t.date))).join(" · ") +
    L(
      ". Учтены прямые ответы без голосов за комментарии. Исключены авторы исходных постов, удалённые аккаунты, ничьи и неопределённые ответы.",
    ),
  link(R.speed, "Speedrun.com") +
    " · " +
    link(R.api, L("Проверенные заявки")) +
    L(
      ". Используются четыре категории из 195 записей. Суммировать категории нельзя. ",
    ) +
    link(R.ach, L("Достижения Steam")) +
    " · " +
    link(R.aapi, L("Проценты API")) +
    L(". Округление до 0,1 п. п."),
  L(
    "«CSV» выгружает все строки с текущими фильтрами, «Примеры» — соответствующие первичные записи по одной на источник. Снимок данных фиксирован. Цифры на внешних страницах со временем меняются.",
  ),
]
  .map((t) => "<p>" + t + "</p>")
  .join("");
$("dev").innerHTML =
  L('<h2>Что раскрыла Sad Socket</h2><p class="write">Проверены ') +
  link(R.archive, L("83 публикации в Steam")) +
  L(
    ". Среди них есть выводы по внутренним данным. Полной таблицы частот выбора студия в них не приводит.</p>",
  ) +
  L(
    '<div class="case"><h3>Старое усиление работало в слишком узкой связке</h3><p>До патча №29 в <b class="green">21 из 24</b> сообщений с Reinforce также фигурировала Lab Rat (87,5%). Для сравнения, в остальных описаниях с картами с начала раннего доступа до того же патча — <b>139 из 443</b> (31,4%). Одна и та же карта могла усиливать другого бойца. ',
  ) +
  pLink(971) +
  " · " +
  pLink(1277) +
  " · " +
  pLink(1528) +
  L(
    '</p><p class="write">Это подсчёт по исходной разметке сообщений Steam. Он согласуется с объяснением студии, но не позволяет оценить долю всех забегов. Для проверки выберите период до 29 июля и откройте Reinforce.</p><button id="old">Показать 24 сообщения</button></div>',
  ) +
  L(
    '<div class="tablebox dv"><table><thead><tr><th>Механика</th><th>Наблюдение студии</th><th>Что изменили</th></tr></thead><tbody>',
  ) +
  D.dev
    .map(
      ([n, v, obs, res]) =>
        "<tr><td>" +
        n +
        "<small>" +
        link(R.official[v], L("Патч №") + v) +
        "</small></td><td>" +
        obs +
        "</td><td>" +
        res +
        "</td></tr>",
    )
    .join("") +
  "</tbody></table></div>" +
  L(
    '<div class="case"><h3>Как работает цепочка с крысами</h3><p>Lab Rat растёт вместе с соседними участками и не имеет обычного предела уровня. Shrine улучшает случайный участок каждый год. Указ Overwork повторяет эффект построек поддержки. Так один прирост уровня может передаваться от крысы к крысе. ',
  ) +
  pLink(1203) +
  " · " +
  pLink(1456) +
  L(
    '</p><p class="write">Есть и другой пример. После выхода 1.0 в трёх из шести описаний со Slime назвали Singularity. Слизни размножаются на свободных участках. Слияние копий суммирует их характеристики и освобождает место для нового размножения. ',
  ) +
  pLink(1592) +
  " · " +
  pLink(1594) +
  "</p></div>" +
  L(
    '<h3>На сколько усилили перки 4 июля 2025 года</h3><p class="write">Здесь проценты означают величину бонуса. Студия не указала порядок популярности внутри восьмёрки.</p><div class="tablebox"><table><thead><tr><th>Перк</th><th>Характеристика</th><th>Бонус</th></tr></thead><tbody>',
  ) +
  D.buff
    .map(
      (v) =>
        "<tr><td><details><summary>" +
        esc(v[0]) +
        "</summary>" +
        Site.entry("old:" + v[0]) +
        "</details></td><td>" +
        esc(v[1]) +
        "</td><td>" +
        esc(v[2]) +
        "</td></tr>",
    )
    .join("") +
  "</tbody></table></div>" +
  L('<p class="write">В ') +
  link(R.n31, L("патче №31")) +
  L(
    " добавили просмотр сборок соперника после PvP. Публичного свода по всем матчам эта возможность не даёт.</p>",
  );
$("old").onclick = () => {
  Site.clear();
  go("c", true);
  $("period").value = "early";
  $("q").value = "Reinforce";
  build();
  detail(0);
};

const selected = Site.params.get("tab");
go(Object.hasOwn(tabs, selected) ? selected : "c");
if (tab !== "dev") {
  Site.restore($("filters"));
  const key = Site.params.get("order");
  if (key && Object.hasOwn(cols, key)) sort = key;
  dir = Site.params.get("up") === "1" ? 1 : -1;
  limit = Math.min(
    5000,
    Math.max(25, parseInt(Site.params.get("limit")) || 25),
  );
  Site.expand(Site.params.get("show"));
  build();
}
Site.ready();
