"use strict";
(() => {
  const $ = (id) => document.getElementById(id),
    { text, number, pct, link, params } = Site;
  const { calculate, first, percent, sts1, sts2, dice } = statistics(RECORDS);
  const { modes, lists, captions, meta } = RECORDS;
  const heroNames = Object.fromEntries(
    lists.characters.map((z) => [dice ? z.en : z.id, z.ru]),
  );
  const dieNames = dice
    ? Object.fromEntries(
        [...lists.dice, ...lists.relics, ...lists.curse, ...lists.extra].map(
          (z) => [z.id.startsWith("dic-") ? z.en : z.id, z.ru],
        ),
      )
    : {};
  const pools = {
    ...heroNames,
    shared: "Общие",
    colorless: "Бесцветные",
    event: "События",
    ancient: "Древние",
    shop: "Магазин",
  };
  const valid = (obj, v) => Object.hasOwn(obj, v);
  let tab = valid(modes, params.get("tab"))
    ? params.get("tab")
    : Object.keys(modes)[0];
  let mode = valid(modes[tab], params.get("mode"))
    ? params.get("mode")
    : first(tab);
  let filters = {},
    query = params.get("q") || "",
    limit = 25,
    order = "",
    dir = -1;
  const snapshot = () => dice && ["shot", "gain", "copies"].includes(mode);
  const special = () => tab === "eventCards" || tab === "ancientCards";
  const cards = () => tab === "cards" || special();
  const num = (x) => (x == null ? "—" : number(x));
  const dict = (field) =>
    Object.fromEntries(
      [...new Set(lists[tab].map((r) => r[field]).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, "ru"))
        .map((k) => [k, field === "pool" ? pools[k] || k : k]),
    );
  const metaLabels = {
    sampleHero: [
      "Забеги по героям",
      "Распределение 5 517 забегов с победами и поражениями за 1 ноября 2020 года. В других режимах можно свериться с опросом и забегами до этажей 50–51.",
    ],
    evCard: sts1
      ? [
          "Выбор карт событий",
          "Доля встреч с событием, в которых взяли карту. В архиве за 1 ноября 2020 года 5 517 забегов. Повторные копии считаются один раз.",
        ]
      : [
          "Выбор карт событий",
          "Для 8 из 23 карт известен ответ, дающий карту. Доля считается от всех ответов в событии. Не все варианты доступны каждому игроку.",
        ],
    stream: [
      "Карты событий у стримеров",
      "Доля встреч с событием, в которых взяли карту. Учтены 565 забегов опытных игроков на A20 за 2022–2024 годы.",
    ],
    win20: [
      "Карты событий в победах на A20",
      "Доля встреч с событием, в которых взяли карту. Выборка включает 6 916 побед с достижением 55-го этажа или выше.",
    ],
    via: [
      "Выбор реликвий Древних",
      "Для 8 из 21 карты можно измерить, как часто брали связанную с ней реликвию. Выбор реликвии не гарантирует получение карты.",
    ],
    pick: [
      "Частота выбора",
      "Сколько раз взяли из числа предложений. " +
        (sts1
          ? "В архиве действует порог в 10 показов."
          : tab === "cards"
            ? "Из расчёта исключены торговые этажи. Для разбивки по героям выберите «Все показы»."
            : "Учитываются развилки вне магазина, когда игрок не забрал всё."),
    ],
    raw: [
      "Все показы карт",
      "Как часто брали карту при показе в наградах или магазине.",
    ],
    held: [
      "Частота получения",
      "Доля партий, где предмет получили хотя бы раз. У отдельных героев показано абсолютное число партий.",
    ],
    shop: [
      "Покупки в магазине",
      "Доля покупок среди показов товара. Частота выбора в наградах рассчитывается отдельно.",
    ],
    smith: [
      "Улучшения карт",
      "Сколько раз игроки улучшали карту. Результаты боёв зависят в том числе от длины забега.",
    ],
    used: [
      "Применение зелий",
      "Доля участий с хотя бы одним применением среди тех, в которых зелье было получено.",
    ],
    anc: [
      "Выбор у Древних",
      "Сколько раз взяли реликвию из числа предложений Древних.",
    ],
    event: [
      "Решения в событиях",
      "Доля варианта среди решений в конкретном событии. Условия доступности могут различаться.",
    ],
    fire: [
      "Действия у костра",
      "Доля действия среди всех зарегистрированных действий у костра.",
    ],
    char: [
      "Выбор героя",
      "На каждого участника партии приходится одна запись. Учитываются и досрочно оставленные забеги.",
    ],
    survey: [
      "За кого играют регулярно",
      "Опрос сообщества, 579 ответов. Участники могли указать нескольких героев.",
    ],
    main: [
      "Кого выбирают постоянно",
      "Доля из 579 участников опроса, которые играют только за одного героя.",
    ],
    late: [
      "Забеги до этажей 50–51",
      "Какая доля забегов, завершившихся на этих этажах, приходится на каждого героя.",
    ],
    gain: [
      "Прирост кубиков",
      "В какой доле колод кубиков этого типа оказалось больше, чем было у героя на старте. Учитываются только снимки после релиза.",
    ],
    shot: [
      "На итоговых экранах",
      "В какой доле снимков видна эта сущность. Несколько копий на одном экране засчитываются один раз.",
    ],
    copies: [
      "Количество копий",
      "Сумма всех распознанных копий на выбранных экранах.",
    ],
    speed: [
      "Спидраны Any%",
      "Доля героя среди опубликованных забегов с указанным персонажем. У одного игрока может быть несколько результатов.",
    ],
    steam: [
      "Достижения Steam",
      "Доля игроков, выполнивших условие хотя бы раз.",
    ],
    catalog: [
      "Справочник",
      "По этой категории нет статистики выбора. Откройте строку, чтобы сверить эффект.",
    ],
  };
  function start(reset = true, keepSearch = false) {
    const open =
      keepSearch && document.querySelector(".fold-filters[aria-expanded=true]");
    if (reset) {
      filters = {};
      order = "";
      dir = -1;
      limit = 25;
      if (!keepSearch) query = "";
      Site.clear();
    }
    Site.tabs(captions, tab, (t) => {
      tab = t;
      mode = first(t);
      start();
    });
    let inputs = "";
    function add(id, label, values) {
      if (Object.keys(values).length > 1)
        inputs += Site.options(id, label, values);
    }
    add("mode", "Показатель", modes[tab]);
    if (sts1 && tab !== "characters" && !special())
      add("asc", "Вознесение", {
        all: "Все уровни",
        a0: "Только A0",
        a10plus: "A10 и выше",
        a20: "Только A20",
      });
    if (sts2 && lists[tab].some((z) => z.beta))
      add("edition", "Версия", {
        "": "Вместе с β",
        base: "Основная",
        beta: "Только дополнения β",
      });
    if (sts2 && tab === "cards")
      add("multi", "Кооператив", {
        "": "Все карты",
        no: "Без карт для кооператива",
        only: "Только для кооператива",
      });
    if (tab === "extra")
      add("batch", "Группа", {
        "": "Все группы",
        enemy: "Противники",
        config: "Варианты зелий",
        corrupted: "Искажённые реликвии",
        technical: "Служебные записи",
      });
    if (snapshot()) {
      if (mode !== "gain")
        add("period", "Период", {
          new: "После релиза",
          ea: "Ранний доступ",
          both: "Оба периода",
        });
      add("single", "Авторы", { "": "Все снимки", one: "По одному на автора" });
      if (["relics", "curse"].includes(tab))
        add("complete", "Панель реликвий", {
          "": "Все панели",
          yes: "Только без прокрутки",
        });
      add("outcome", "Исход", {
        "": "Все исходы",
        win: "Победа",
        loss: "Поражение",
      });
    }
    if (
      tab !== "characters" &&
      (sts1 || (sts2 && ["raw", "held", "smith"].includes(mode)) || snapshot())
    )
      add("hero", "Герой забега", { "": "Все герои", ...heroNames });
    if (!dice && !special())
      add("pool", "Пул", { "": "Все пулы", ...dict("pool") });
    add("kind", "Тип", { "": "Все типы", ...dict("type") });
    add("rarity", "Редкость", { "": "Любая редкость", ...dict("rarity") });
    if (tab === "events")
      add("evt", "Событие", {
        "": "Все события",
        ...Object.fromEntries(
          lists.events
            .map((z) => [z.event, z.eventRu])
            .sort((a, b) => a[1].localeCompare(b[1], "ru")),
        ),
      });
    if (["shop", "raw", "anc", "pick"].includes(mode))
      add("minimum", "Минимум показов", {
        0: "Без порога",
        100: "100",
        1000: "1 000",
        10000: "10 000",
        100000: "100 000",
      });
    $("filters").innerHTML =
      inputs +
      '<label class="grow">Поиск<input id="q" type="search" placeholder="Название или эффект"></label>' +
      (inputs ? '<button id="reset">Сбросить</button>' : "") +
      '<button id="csv">Скачать CSV</button>';
    if (!reset) {
      Site.restore($("filters"));
      limit = Math.max(
        25,
        Math.min(lists[tab].length, Number(params.get("limit")) || 25),
      );
      order = params.get("order") || "";
      dir = params.get("up") === "1" ? 1 : -1;
    }
    if ($("mode")) $("mode").value = mode;
    if ($("reset"))
      $("reset").onclick = () => {
        mode = first(tab);
        start();
      };
    $("q").value = query;
    $("q").oninput = () => {
      query = $("q").value;
      limit = 25;
      Site.clear();
      draw();
    };
    $("filters").onchange = (e) => {
      if (e.target.tagName !== "SELECT") return;
      if (e.target.id === "mode") {
        mode = e.target.value;
        start(true, true);
        return;
      }
      Site.clear();
      limit = 25;
      order = "";
      dir = -1;
      draw();
    };
    draw();
    if (open)
      document
        .querySelector(".fold-filters")
        ?.setAttribute("aria-expanded", "true");
  }
  function heads() {
    const choice =
      mode === "pick" || mode === "raw" || mode === "shop" || mode === "anc";
    const catalog = mode === "catalog";
    let cols = [
      {
        k: "name",
        kind: "name",
        title: tab === "events" ? "Событие и решение" : "Название",
      },
    ];
    const add = (k, title, kind = "num", extra = {}) =>
      cols.push({ k, title, kind, ...extra });
    const bonus = (title, pc = false) =>
      add("bonus", title, "num", pc ? { html: (r) => pct(r.bonus) } : {});
    if (catalog) {
      add("group", "Группа", "meta");
      return cols;
    }
    if (["survey", "main", "steam"].includes(mode)) {
      add("pc", mode === "steam" ? "Игроки Steam" : "Доля", "pct");
      if (mode !== "steam")
        bonus(mode === "survey" ? "Только им" : "Регулярно", true);
      if (mode === "steam" && tab === "characters") bonus("Открыли", true);
      return cols;
    }
    const counts = {
      evCard: sts1 ? "Взяли" : "Ответы за карту",
      via: "Взяли реликвию",
      stream: "Взяли",
      win20: "Взяли",
      sampleHero: "Забеги",
      pick: "Взяли",
      anc: "Взяли",
      raw: "Взяли",
      shop: "Купили",
      char: "Участия",
      held: sts1 ? "Забеги" : "Участия",
      used: "Применили",
      fire: "Действия",
      event: "Решения",
      speed: "Заявки",
      shot: "Снимки",
      gain: "Колоды",
      copies: "Копии",
      smith: "Улучшения",
      late: "Забеги",
    };
    add("n", counts[mode]);
    if (mode === "copies") {
      bonus("Снимки");
      return cols;
    }
    if (mode === "smith" || (mode === "held" && filters.hero)) {
      bonus("Победы", true);
      return cols;
    }
    add(
      "den",
      ["evCard", "stream", "win20"].includes(mode)
        ? sts1
          ? "Встречи"
          : "Все ответы"
        : mode === "via"
          ? "Показы"
          : choice
            ? "Показы"
            : mode === "used"
              ? "Получали"
              : mode === "event"
                ? "В событии"
                : "Всего",
    );
    add("pc", choice ? "Частота" : "Доля", "pct");
    if (
      ["held", "shop", "char", "event", "fire"].includes(mode) ||
      (mode === "pick" && sts1)
    )
      bonus("Победы", true);
    else if (choice) bonus(tab === "cards" ? "В колодах" : "Получали");
    else if (mode === "speed") bonus("Авторы");
    else if (mode === "gain") bonus("Прирост, шт.");
    else if (mode === "shot") bonus(tab === "characters" ? "Победы" : "Копии");
    return cols;
  }
  const groups = {
    basic: ["Стартовые карты", "С ними герой начинает забег."],
    token: [
      "Создаваемые карты",
      "Появляются благодаря другим картам или эффектам.",
    ],
    curse: [
      "Проклятия",
      "Попадают в колоду по особым правилам, в том числе как плата за награду.",
    ],
    status: ["Статусы", "Их добавляют эффекты боя."],
    quest: ["Задания", "Отражают ход задания."],
  };
  function explainCards(result) {
    const skipped = $("omitted"),
      coverage = $("coverage");
    skipped.innerHTML = "";
    coverage.innerHTML = "";
    if (!cards()) return;
    const specialTabs = ["eventCards", "ancientCards"].filter((t) => lists[t]);
    const entries = Object.entries(groups).map(([k, [label, why]]) => {
      const n = RECORDS.omitted.filter((z) => z.family === k).length;
      return n
        ? "<p><strong>" + label + " · " + n + "</strong> " + why + "</p>"
        : "";
    });
    coverage.innerHTML =
      '<details class="method"><summary>Какие карты входят в рейтинг?</summary><p>В обычных наградах учтены ' +
      lists.cards.length +
      " карт с данными о показах и выборе. Карты событий" +
      (sts2 ? " и Древних" : "") +
      " вынесены в отдельные вкладки. При смене показателя остаются только строки с данными. Отсутствие записи не означает нулевую частоту.</p>" +
      entries.join("") +
      "</details>";
    const q = Site.clean(query);
    if (!q || (q.length < 2 && result.length)) return;
    const hits = new Map();
    const matches = (z) =>
      [z.ru, z.en, z.id].some((n) => Site.clean(n).includes(q));
    for (const z of RECORDS.omitted.filter(matches)) {
      const [label, why] = groups[z.family];
      const reason =
        why + (z.smith ? " Улучшений у костра — " + num(z.smith) + "." : "");
      hits.set(
        z.ru + label,
        "<p><strong>" +
          text(z.ru + " · " + z.en) +
          "</strong> — " +
          label.toLowerCase() +
          ". " +
          reason +
          "</p>",
      );
    }
    for (const t of ["cards", ...specialTabs]) {
      for (const z of lists[t].filter(matches)) {
        if (tab === t && result.some((r) => r.id === z.id)) continue;
        const missing = t !== "cards" && sts2 && !z.outOf;
        const target = missing ? "held" : first(t);
        const url = new URLSearchParams({
          tab: t,
          mode: target,
          q: z.en,
          show: z.id,
        });
        const reason = missing
          ? "Нет данных о выборе. "
          : tab === t
            ? "Не входит в текущую выборку. "
            : "";
        const dest = captions[t] + (missing ? " · в финальной колоде" : "");
        hits.set(
          z.id,
          "<p><strong>" +
            text(z.ru + " · " + z.en) +
            "</strong> — " +
            reason +
            '<a href="#' +
            text(url) +
            '" data-jump="' +
            text(url) +
            '">' +
            dest +
            " →</a></p>",
        );
      }
    }
    if (hits.size)
      skipped.innerHTML =
        '<div class="why"><strong>Вне текущего рейтинга</strong>' +
        Array.from(hits.values()).slice(0, 5).join("") +
        (hits.size > 5
          ? "<details><summary>Ещё " +
            (hits.size - 5) +
            "</summary>" +
            Array.from(hits.values()).slice(5).join("") +
            "</details>"
          : "") +
        "</div>";
  }
  $("omitted").onclick = (e) => {
    const a = e.target.closest("[data-jump]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const dest = new URLSearchParams(a.dataset.jump);
    tab = dest.get("tab");
    mode = dest.get("mode");
    query = dest.get("q");
    start(true, true);
    Site.expand(dest.get("show"));
    draw();
    document.querySelector(".exposed")?.scrollIntoView({ block: "center" });
  };
  function draw() {
    filters = Site.controls($("filters"));
    const { rows, shots } = calculate(tab, mode, filters);
    const cols = heads();
    if (!cols.some((c) => c.k === order)) {
      order = cols.some((c) => c.k === "pc")
        ? "pc"
        : mode === "catalog"
          ? "name"
          : "n";
      dir = order === "name" ? 1 : -1;
    }
    let [title, note] = metaLabels[mode];
    if (mode === "steam" && tab === "characters") {
      title = "Прошли игру за героя";
      note =
        "Доля игроков Steam, прошедших игру этим героем хотя бы раз. Синдер доступна со старта.";
    }
    if (mode === "held" && cards()) {
      title = "Карты в финальной колоде";
      note =
        "Учитывается хотя бы одна копия к концу партии. Для отдельного героя показано число участий.";
    }
    if (mode === "catalog") title = captions[tab] + " · справочник";
    if (mode === "pick" && tab === "relics" && sts2)
      note =
        "Учитываются развилки вне магазина, когда игроку предложили несколько реликвий и он взял не все. При малом числе показов доли нестабильны.";
    if (mode === "pick" && tab === "cards" && sts2)
      note =
        "Оценка по журналам. Из общих показов и выборов вычтены записи магазинов. Фильтр кооператива меняет набор карт, статистика забегов остаётся общей.";
    if (mode === "pick")
      title = tab === "cards" ? "Выбор карт в наградах" : "Выбор реликвий";
    if (sts1 && mode === "late")
      note += " Достигшие этих этажей отличаются от всех стартовавших игроков.";
    if (sts2 && mode === "shop")
      note += " Покупки в старых версиях могли записываться неполно.";
    if (snapshot())
      note +=
        " Итоговые экраны публикуют сами игроки. Значок на снимке не показывает, сколько раз предмет предлагали.";
    $("title").textContent = title;
    $("note").textContent = note;
    $("metric").textContent = snapshot()
      ? "Снимков — " +
        shots.length +
        " · авторов — " +
        new Set(shots.map((x) => x.p)).size +
        " · побед — " +
        shots.filter((x) => x.w === "win").length
      : sts1 && filters.asc
        ? "Забегов в архиве для выбранной сложности — " +
          num(meta[filters.asc].n)
        : sts2 && mode === "char"
          ? "Всего участий — " + num(meta.runs)
          : "";
    if (sts2 && special() && mode !== "held") {
      const button = document.createElement("button");
      button.className = "next";
      button.textContent =
        "Показать все карты в итоговых колодах · " + lists[tab].length + " →";
      button.onclick = () => {
        mode = "held";
        start();
      };
      $("metric").append(button);
    }
    const result = rows
      .map((r) => {
        const z = r.z;
        r.group =
          [...(z.tags || []), z.rarity].filter(Boolean).join(" · ") ||
          captions[tab];
        r.sub = [
          tab === "events" ? z.en : z.en === r.name ? "" : z.en,
          special() ? z.origin : pools[z.pool] || z.pool,
          z.type,
          z.rarity,
          z.mp ? "Кооператив" : "",
          z.beta ? "β" : "",
          z.group === "legacy" ? "Ранний доступ" : "",
          !dice && r.den > 0 && r.den < 30 ? "Меньше 30 наблюдений" : "",
        ]
          .filter(Boolean)
          .join(" · ");
        return r;
      })
      .filter((r) =>
        Site.clean(
          [
            r.name,
            r.sub,
            r.group,
            r.z.id,
            r.z.how,
            r.z.originEn,
            Site.find(r.refs),
          ].join(" "),
        ).includes(Site.clean(query)),
      );
    explainCards(result);
    Site.sortRows(result, order, dir);
    $("count").textContent = result.length + " из " + lists[tab].length;
    const restore = result.findIndex((r) => r.id === params.get("show"));
    if (restore >= limit && location.hash.includes("show="))
      limit = restore + 1;
    const showRows = result.slice(0, limit);
    for (const r of showRows) r.more = details(r);
    Site.grid({
      target: "rows",
      columns: cols,
      rows: showRows,
      sort: order,
      dir,
      sortBy: (k) => {
        dir = order === k ? -dir : ["name", "group"].includes(k) ? 1 : -1;
        order = k;
        draw();
      },
      persist: (show) =>
        Site.store({
          tab,
          ...filters,
          order,
          up: dir === 1 ? "1" : "",
          limit: limit > 25 ? limit : "",
          show,
        }),
    });
    $("bottom").innerHTML =
      result.length > limit
        ? "<span>Показано " +
          limit +
          " из " +
          result.length +
          '</span><button id="more">Показать ещё</button><button id="all">Все строки</button>'
        : "";
    if ($("more")) {
      $("more").onclick = () => {
        limit += 50;
        draw();
      };
      $("all").onclick = () => {
        limit = result.length;
        draw();
      };
    }
    $("csv").onclick = () => {
      const paper = [
        [
          "Игра",
          "Раздел",
          "Показатель",
          "Фильтры",
          ...cols.map((c) => c.title),
          "Название EN",
          "Описание",
          "Вики",
          "Источник",
        ],
      ];
      const opt = [...$("filters").querySelectorAll("select:not(#mode)")]
        .map((s) => s.selectedOptions[0]?.textContent)
        .join(" / ");
      for (let r of result) {
        const item = BOOK[r.refs[0]];
        paper.push([
          document.querySelector("h1").textContent,
          captions[tab],
          modes[tab][mode],
          opt,
          ...cols.map((c) =>
            c.kind === "pct" || c.html ? pct(r[c.k]) : r[c.k],
          ),
          r.z.en,
          [item.desc, item.extra].filter(Boolean).join(" "),
          item.wiki,
          item.source,
        ]);
      }
      Site.csv(document.body.className + "_" + tab + "_" + mode, paper);
    };
  }
  function details(r) {
    const z = r.z,
      lines = [];
    let links = "";
    const add = (name, value) => {
      if (value != null)
        lines.push(
          "<div><dt>" + text(name) + "</dt><dd>" + text(value) + "</dd></div>",
        );
    };
    const pair = (name, n, d) => {
      if (n != null && d > 0)
        add(name, num(n) + " из " + num(d) + " · " + pct(percent(n, d)));
    };
    if (!dice) {
      if (z.cost != null)
        add(
          "Стоимость",
          (z.cost < 0 ? "X" : z.cost) +
            " эн." +
            (z.stars ? " · " + z.stars + " ★" : ""),
        );
      if (z.mp) add("Режим", "Совместный");
      if (special()) {
        add(tab === "ancientCards" ? "Реликвия" : "Событие", z.origin);
        add("Ответ", z.condition);
        add("Как получить", z.how);
        if (z.originURL)
          links =
            '<div class="cites">' +
            link(
              z.originURL,
              tab === "ancientCards"
                ? "Реликвия в Spire Codex"
                : "Условия события",
            ) +
            "</div>";
        if (sts2)
          pair(
            tab === "ancientCards" ? "Выбор реликвии" : "Доля ответов",
            z.at,
            z.outOf,
          );
        if (sts2 && !z.outOf) add("Выбор", "Нет данных о выборе этой карты.");
        if (sts1) {
          for (const [label, s] of [
            ["Архив 2020 года", z.mainsample],
            ["Стримеры · A20", z.special],
            ["Победы · A20", z.won20],
          ]) {
            const counts = filters.hero
              ? s.by[filters.hero]
              : [s.taken, s.offered];
            pair(label, ...counts);
          }
          if (mode === "stream" && !filters.hero)
            links =
              "<details><summary>Журналы забегов · " +
              z.special.refs.length +
              '</summary><div class="cites report-refs">' +
              z.special.refs
                .map(([t, , u], i) =>
                  link(u, i + 1 + " · " + (t ? "Взяли" : "Отказ")),
                )
                .join("") +
              "</div></details>";
        }
      }
      if (sts1) {
        const v = z[filters.asc]?.[filters.hero || "all"];
        if (v) {
          pair("Выбор", v.p, v.o);
          pair("Победы при выборе", v.w, v.p);
          if (v.h) add("Забеги с предметом", num(v.h));
          v.a?.forEach(([n, d], i) => pair("Акт " + (i + 1), n, d));
        }
        if (tab === "characters") {
          pair("Архив 2020 года", z.sample, RECORDS.sampleTotal);
          add("Играют регулярно", pct(z.survey));
          add("Только им", pct(z.main));
          pair("Этажи 50–51", z.late, meta.lateTotal || 552317);
        }
      } else {
        const x = filters.hero ? z.by?.[filters.hero] : z;
        if (tab === "characters") {
          pair("Победы", z.wins, z.runs);
          pair("Оставили партию", z.abandoned, z.runs);
          if (z.rest)
            for (const [id, p] of Object.entries(z.rest))
              add(lists.campfires.find((y) => y.id === id)?.ru || id, pct(p));
        }
        if (tab === "cards" || tab === "relics") {
          if (!filters.hero)
            pair(
              tab === "cards" ? "Награды" : "Среди альтернатив",
              z.picked,
              z.offered,
            );
          if (tab === "cards")
            pair(
              "Все показы",
              filters.hero ? x?.picked : z.allPicked,
              filters.hero ? x?.offered : z.allOffered,
            );
          pair("У Древних", z.ancientPicked, z.ancientOffered);
        }
        if (!filters.hero && !special()) {
          pair("Купили", z.bought, z.seen);
          pair("Применили", z.used, z.held);
        }
        if (x?.smith != null) {
          add("Улучшения", num(x.smith));
          pair("Победы с улучшением", x.smithWins, x.smith);
        }
        if (x?.held != null) {
          add(cards() ? "В колодах" : "Получали", num(x.held));
          pair("Победы", x.wins, x.held);
        }
        if (tab === "cards")
          x?.acts?.forEach((v, i) => {
            if (v != null) add("Акт " + (i + 1) + " с магазинами", pct(v));
          });
        if (!filters.hero && tab === "cards" && z.by)
          for (let [id, v] of Object.entries(z.by))
            pair((heroNames[id] || id) + " с магазинами", v.picked, v.offered);
        if (["events", "campfires"].includes(tab))
          pair("Победы", z.wins, z.chosen);
      }
    } else if (tab === "characters") {
      add("Прошли за героя", pct(z.steam));
      pair("Спидраны", z.speed, RECORDS.speed.length);
    }
    if (r.matches?.length && snapshot() && tab !== "characters") {
      const counts = {};
      for (const s of r.matches)
        for (const key of new Set(tab === "dice" ? s.deck : s.rel)) {
          if (!dieNames[key] || key === z.id || key === z.en) continue;
          counts[key] = (counts[key] || 0) + 1;
        }
      const pairs = Object.entries(counts)
        .filter(([, n]) => n >= 2)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4);
      if (pairs.length)
        add(
          "На тех же снимках",
          pairs.map(([k, n]) => dieNames[k] + " (" + n + ")").join(", "),
        );
    }
    const stats =
      (lines.length ? '<dl class="facts">' + lines.join("") + "</dl>" : "") +
      links;
    if (!r.matches?.length) return stats;
    return (
      stats +
      '<button data-proof="' +
      text(r.id) +
      '" class="next">' +
      (mode === "speed" ? "Забеги" : "Снимки") +
      " · " +
      r.matches.length +
      " →</button>"
    );
  }
  $("rows").addEventListener("click", (e) => {
    const proof = e.target.closest("[data-proof]");
    if (!proof) return;
    const row = calculate(tab, mode, filters).rows.find(
      (x) => x.id === proof.dataset.proof,
    );
    const dialog = $("proofs");
    $("proofName").textContent = row.name;
    $("proofList").innerHTML = row.matches
      .map((s, i) => {
        if (mode === "speed")
          return (
            '<p class="proof">' +
            link(
              s.url,
              i + 1 + ". " + s.date + " · " + num(s.time) + " с · " + s.Version,
            ) +
            "</p>"
          );
        const caption = [
          i + 1,
          (heroNames[s.h] || "Герой неизвестен") +
            (s.y === "starter" ? " (по реликвии)" : ""),
          s.w === "win" ? "Победа" : "Поражение",
          s.ea ? "Ранний доступ" : "После релиза",
          s.more ? "Панель обрезана" : "",
        ]
          .filter(Boolean)
          .join(" · ");
        const img = tab === "dice" && s.deckpic ? s.deckpic : s.thumb;
        const members = tab === "dice" ? s.deck : s.rel;
        const legend = Object.entries(
          members.reduce((c, id) => {
            c[id] = (c[id] || 0) + 1;
            return c;
          }, {}),
        )
          .map(
            ([id, n]) =>
              text(dieNames[id] || "Не распознано") + (n > 1 ? " × " + n : ""),
          )
          .join(" · ");
        return (
          '<figure class="proof">' +
          (img
            ? '<img loading="lazy" alt="Итоговый экран ' +
              (i + 1) +
              '" src="' +
              img +
              '">'
            : "") +
          "<figcaption>" +
          link(s.url, caption) +
          "<p>" +
          legend +
          "</p></figcaption></figure>"
        );
      })
      .join("");
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  if ($("proofClose")) $("proofClose").onclick = () => $("proofs").close();
  start(false);
  Site.ready();
})();
