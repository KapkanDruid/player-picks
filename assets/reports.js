"use strict";
(() => {
  const $ = (id) => document.getElementById(id),
    { text, number, pct, link, params } = Site;
  const { calculate, first, percent, sts1, sts2, dice, lists } =
    statistics(RECORDS);
  const { modes, captions, meta } = RECORDS;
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
    shared: L("Общие"),
    colorless: L("Бесцветные"),
    event: L("События"),
    ancient: L("Древние"),
    shop: L("Магазин"),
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
        .sort((a, b) => a.localeCompare(b, Locale.code))
        .map((k) => [k, field === "pool" ? pools[k] || k : L(k)]),
    );
  const metaLabels = {
    sampleHero: [
      L("Забеги по героям"),
      L(
        "Распределение 5 517 забегов с победами и поражениями за 1 ноября 2020 года. В других режимах можно свериться с опросом и забегами до этажей 50–51.",
      ),
    ],
    evCard: sts1
      ? [
          L("Выбор карт событий"),
          L(
            "Доля встреч с событием, в которых взяли карту. В архиве за 1 ноября 2020 года 5 517 забегов. Повторные копии считаются один раз.",
          ),
        ]
      : [
          L("Выбор карт событий"),
          L(
            "Для 8 из 23 карт известен ответ, дающий карту. Доля считается от всех ответов в событии. Не все варианты доступны каждому игроку.",
          ),
        ],
    stream: [
      L("Карты событий у стримеров"),
      L(
        "Доля встреч с событием, в которых взяли карту. Учтены 565 забегов опытных игроков на A20 за 2022–2024 годы.",
      ),
    ],
    win20: [
      L("Карты событий в победах на A20"),
      L(
        "Доля встреч с событием, в которых взяли карту. Выборка включает 6 916 побед с достижением 55-го этажа или выше.",
      ),
    ],
    via: [
      L("Выбор реликвий Древних"),
      L(
        "Для 8 из 21 карты можно измерить, как часто брали связанную с ней реликвию. Выбор реликвии не гарантирует получение карты.",
      ),
    ],
    pick: [
      L("Частота выбора"),
      L("Сколько раз взяли из числа предложений. ") +
        (sts1
          ? L("В архиве действует порог в 10 показов.")
          : tab === "cards"
            ? L(
                "Из расчёта исключены торговые этажи. Для разбивки по героям выберите «Все показы».",
              )
            : L(
                "Учитываются развилки вне магазина, когда игрок не забрал всё.",
              )),
    ],
    raw: [
      L("Все показы карт"),
      L("Как часто брали карту при показе в наградах или магазине."),
    ],
    held: [
      L("Частота получения"),
      L(
        "Доля партий, где предмет получили хотя бы раз. У отдельных героев показано абсолютное число партий.",
      ),
    ],
    shop: [
      L("Покупки в магазине"),
      L(
        "Доля покупок среди показов товара. Частота выбора в наградах рассчитывается отдельно.",
      ),
    ],
    smith: [
      L("Улучшения карт"),
      L(
        "Сколько раз игроки улучшали карту. Результаты боёв зависят в том числе от длины забега.",
      ),
    ],
    used: [
      L("Применение зелий"),
      L(
        "Доля участий с хотя бы одним применением среди тех, в которых зелье было получено.",
      ),
    ],
    anc: [
      L("Выбор у Древних"),
      L("Сколько раз взяли реликвию из числа предложений Древних."),
    ],
    event: [
      L("Решения в событиях"),
      L(
        "Доля варианта среди решений в конкретном событии. Условия доступности могут различаться.",
      ),
    ],
    fire: [
      L("Действия у костра"),
      L("Доля действия среди всех зарегистрированных действий у костра."),
    ],
    char: [
      L("Выбор героя"),
      L(
        "На каждого участника партии приходится одна запись. Учитываются и досрочно оставленные забеги.",
      ),
    ],
    survey: [
      L("За кого играют регулярно"),
      L(
        "Опрос сообщества, 579 ответов. Участники могли указать нескольких героев.",
      ),
    ],
    main: [
      L("Кого выбирают постоянно"),
      L(
        "Доля из 579 участников опроса, которые играют только за одного героя.",
      ),
    ],
    late: [
      L("Забеги до этажей 50–51"),
      L(
        "Какая доля забегов, завершившихся на этих этажах, приходится на каждого героя.",
      ),
    ],
    gain: [
      L("Прирост кубиков"),
      L(
        "В какой доле колод кубиков этого типа оказалось больше, чем было у героя на старте. Учитываются только снимки после релиза.",
      ),
    ],
    shot: [
      L("На итоговых экранах"),
      L(
        "В какой доле снимков видна эта сущность. Несколько копий на одном экране засчитываются один раз.",
      ),
    ],
    copies: [
      L("Количество копий"),
      L("Сумма всех распознанных копий на выбранных экранах."),
    ],
    speed: [
      L("Спидраны Any%"),
      L(
        "Доля героя среди опубликованных забегов с указанным персонажем. У одного игрока может быть несколько результатов.",
      ),
    ],
    steam: [
      L("Достижения Steam"),
      L("Доля игроков, выполнивших условие хотя бы раз."),
    ],
    catalog: [
      L("Справочник"),
      L(
        "По этой категории нет статистики выбора. Откройте строку, чтобы сверить эффект.",
      ),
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
    add("mode", L("Показатель"), modes[tab]);
    if (sts1 && tab !== "characters" && !special())
      add("asc", L("Вознесение"), {
        all: L("Все уровни"),
        a0: L("Только A0"),
        a10plus: L("A10 и выше"),
        a20: L("Только A20"),
      });
    if (sts2 && lists[tab].some((z) => z.beta))
      add("edition", L("Версия"), {
        "": L("Вместе с β"),
        base: L("Основная"),
        beta: L("Только дополнения β"),
      });
    if (sts2 && tab === "cards")
      add("multi", L("Кооператив"), {
        "": L("Все карты"),
        no: L("Без карт для кооператива"),
        only: L("Только для кооператива"),
      });
    if (tab === "extra")
      add("batch", L("Группа"), {
        "": L("Все группы"),
        enemy: L("Противники"),
        config: L("Варианты зелий"),
        corrupted: L("Искажённые реликвии"),
        technical: L("Служебные записи"),
      });
    if (snapshot()) {
      if (mode !== "gain")
        add("period", L("Период"), {
          new: L("После релиза"),
          ea: L("Ранний доступ"),
          both: L("Оба периода"),
        });
      add("single", L("Авторы"), {
        "": L("Все снимки"),
        one: L("По одному на автора"),
      });
      if (["relics", "curse"].includes(tab))
        add("complete", L("Панель реликвий"), {
          "": L("Все панели"),
          yes: L("Только без прокрутки"),
        });
      add("outcome", L("Исход"), {
        "": L("Все исходы"),
        win: L("Победа"),
        loss: L("Поражение"),
      });
    }
    if (
      tab !== "characters" &&
      (sts1 || (sts2 && ["raw", "held", "smith"].includes(mode)) || snapshot())
    )
      add("hero", L("Герой забега"), { "": L("Все герои"), ...heroNames });
    if (!dice && !special())
      add("pool", L("Пул"), { "": L("Все пулы"), ...dict("pool") });
    add("kind", L("Тип"), { "": L("Все типы"), ...dict("type") });
    add("rarity", L("Редкость"), {
      "": L("Любая редкость"),
      ...dict("rarity"),
    });
    if (tab === "events")
      add("evt", L("Событие"), {
        "": L("Все события"),
        ...Object.fromEntries(
          lists.events
            .map((z) => [z.event, z.eventRu])
            .sort((a, b) => a[1].localeCompare(b[1], Locale.code)),
        ),
      });
    if (["shop", "raw", "anc", "pick"].includes(mode))
      add("minimum", L("Минимум показов"), {
        0: L("Без порога"),
        100: "100",
        1000: "1 000",
        10000: "10 000",
        100000: "100 000",
      });
    $("filters").innerHTML =
      inputs +
      L(
        '<label class="grow">Поиск<input id="q" type="search" placeholder="Название или эффект"></label>',
      ) +
      (inputs ? L('<button id="reset">Сбросить</button>') : "") +
      L('<button id="csv">Скачать CSV</button>');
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
        title: tab === "events" ? L("Событие и решение") : L("Название"),
      },
    ];
    const add = (k, title, kind = "num", extra = {}) =>
      cols.push({ k, title, kind, ...extra });
    const bonus = (title, pc = false) =>
      add("bonus", title, "num", pc ? { html: (r) => pct(r.bonus) } : {});
    if (catalog) {
      add("group", L("Группа"), "meta");
      return cols;
    }
    if (["survey", "main", "steam"].includes(mode)) {
      add("pc", mode === "steam" ? L("Игроки Steam") : L("Доля"), "pct");
      if (mode !== "steam")
        bonus(mode === "survey" ? L("Только им") : L("Регулярно"), true);
      if (mode === "steam" && tab === "characters") bonus(L("Открыли"), true);
      return cols;
    }
    const counts = {
      evCard: sts1 ? L("Взяли") : L("Ответы за карту"),
      via: L("Взяли реликвию"),
      stream: L("Взяли"),
      win20: L("Взяли"),
      sampleHero: L("Забеги"),
      pick: L("Взяли"),
      anc: L("Взяли"),
      raw: L("Взяли"),
      shop: L("Купили"),
      char: L("Участия"),
      held: sts1 ? L("Забеги") : L("Участия"),
      used: L("Применили"),
      fire: L("Действия"),
      event: L("Решения"),
      speed: L("Заявки"),
      shot: L("Снимки"),
      gain: L("Колоды"),
      copies: L("Копии"),
      smith: L("Улучшения"),
      late: L("Забеги"),
    };
    add("n", counts[mode]);
    if (mode === "copies") {
      bonus(L("Снимки"));
      return cols;
    }
    if (mode === "smith" || (mode === "held" && filters.hero)) {
      bonus(L("Победы"), true);
      return cols;
    }
    add(
      "den",
      ["evCard", "stream", "win20"].includes(mode)
        ? sts1
          ? L("Встречи")
          : L("Все ответы")
        : mode === "via"
          ? L("Показы")
          : choice
            ? L("Показы")
            : mode === "used"
              ? L("Получали")
              : mode === "event"
                ? L("В событии")
                : L("Всего"),
    );
    add("pc", choice ? L("Частота") : L("Доля"), "pct");
    if (
      ["held", "shop", "char", "event", "fire"].includes(mode) ||
      (mode === "pick" && sts1)
    )
      bonus(L("Победы"), true);
    else if (choice) bonus(tab === "cards" ? L("В колодах") : L("Получали"));
    else if (mode === "speed") bonus(L("Авторы"));
    else if (mode === "gain") bonus(L("Прирост, шт."));
    else if (mode === "shot")
      bonus(tab === "characters" ? L("Победы") : L("Копии"));
    return cols;
  }
  const groups = {
    basic: [L("Стартовые карты"), L("С ними герой начинает забег.")],
    token: [
      L("Создаваемые карты"),
      L("Появляются благодаря другим картам или эффектам."),
    ],
    curse: [
      L("Проклятия"),
      L(
        "Попадают в колоду по особым правилам, в том числе как плата за награду.",
      ),
    ],
    status: [L("Статусы"), L("Их добавляют эффекты боя.")],
    quest: [L("Задания"), L("Отражают ход задания.")],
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
      L(
        '<details class="method"><summary>Какие карты входят в рейтинг?</summary><p>В обычных наградах учтены ',
      ) +
      lists.cards.length +
      L(" карт с данными о показах и выборе. Карты событий") +
      (sts2 ? L(" и Древних") : "") +
      L(
        " вынесены в отдельные вкладки. При смене показателя остаются только строки с данными. Отсутствие записи не означает нулевую частоту.</p>",
      ) +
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
        why + (z.smith ? L(" Улучшений у костра — ") + num(z.smith) + "." : "");
      hits.set(
        z.ru + label,
        "<p><strong>" +
          text(Locale.en ? z.en : z.ru + " · " + z.en) +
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
          ? L("Нет данных о выборе. ")
          : tab === t
            ? L("Не входит в текущую выборку. ")
            : "";
        const dest = captions[t] + (missing ? L(" · в финальной колоде") : "");
        hits.set(
          z.id,
          "<p><strong>" +
            text(Locale.en ? z.en : z.ru + " · " + z.en) +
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
        L('<div class="why"><strong>Вне текущего рейтинга</strong>') +
        Array.from(hits.values()).slice(0, 5).join("") +
        (hits.size > 5
          ? L("<details><summary>Ещё ") +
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
      title = L("Прошли игру за героя");
      note = L(
        "Доля игроков Steam, прошедших игру этим героем хотя бы раз. Синдер доступна со старта.",
      );
    }
    if (mode === "held" && cards()) {
      title = L("Карты в финальной колоде");
      note = L(
        "Учитывается хотя бы одна копия к концу партии. Для отдельного героя показано число участий.",
      );
    }
    if (mode === "catalog") title = captions[tab] + L(" · справочник");
    if (mode === "pick" && tab === "relics" && sts2)
      note = L(
        "Учитываются развилки вне магазина, когда игроку предложили несколько реликвий и он взял не все. При малом числе показов доли нестабильны.",
      );
    if (mode === "pick" && tab === "cards" && sts2)
      note = L(
        "Оценка по журналам. Из общих показов и выборов вычтены записи магазинов. Фильтр кооператива меняет набор карт, статистика забегов остаётся общей.",
      );
    if (mode === "pick")
      title =
        tab === "cards" ? L("Выбор карт в наградах") : L("Выбор реликвий");
    if (sts1 && mode === "late")
      note += L(
        " Достигшие этих этажей отличаются от всех стартовавших игроков.",
      );
    if (sts2 && mode === "shop")
      note += L(" Покупки в старых версиях могли записываться неполно.");
    if ((sts1 || sts2) && tab === "relics")
      note += L(
        " Стартовые реликвии героев исключены. Их улучшения учитываются.",
      );
    if (snapshot())
      note += L(
        " Итоговые экраны публикуют сами игроки. Значок на снимке не показывает, сколько раз предмет предлагали.",
      );
    $("title").textContent = title;
    $("note").textContent = note;
    $("metric").textContent = snapshot()
      ? L("Снимков — ") +
        shots.length +
        L(" · авторов — ") +
        new Set(shots.map((x) => x.p)).size +
        L(" · побед — ") +
        shots.filter((x) => x.w === "win").length
      : sts1 && filters.asc
        ? L("Забегов в архиве для выбранной сложности — ") +
          num(meta[filters.asc].n)
        : sts2 && mode === "char"
          ? L("Всего участий — ") + num(meta.runs)
          : "";
    if (sts2 && special() && mode !== "held") {
      const button = document.createElement("button");
      button.className = "next";
      button.textContent =
        L("Показать все карты в итоговых колодах · ") +
        lists[tab].length +
        " →";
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
          [...(z.tags || []).map(L), L(z.rarity)].filter(Boolean).join(" · ") ||
          captions[tab];
        r.sub = [
          tab === "events" ? z.en : z.en === r.name ? "" : z.en,
          special() ? z.origin : pools[z.pool] || z.pool,
          L(z.type),
          L(z.rarity),
          z.mp ? L("Кооператив") : "",
          z.beta ? "β" : "",
          z.group === "legacy" ? L("Ранний доступ") : "",
          !dice && r.den > 0 && r.den < 30 ? L("Меньше 30 наблюдений") : "",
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
            r.z.localName,
            r.z.how,
            r.z.originEn,
            Site.find(r.refs),
          ].join(" "),
        ).includes(Site.clean(query)),
      );
    explainCards(result);
    Site.sortRows(result, order, dir);
    $("count").textContent = result.length + L(" из ") + lists[tab].length;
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
        ? L("<span>Показано ") +
          limit +
          L(" из ") +
          result.length +
          L(
            '</span><button id="more">Показать ещё</button><button id="all">Все строки</button>',
          )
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
          L("Игра"),
          L("Раздел"),
          L("Показатель"),
          L("Фильтры"),
          ...cols.map((c) => c.title),
          L("Название EN"),
          L("Описание"),
          L("Вики"),
          ...(!dice ? [L("Дополнительный справочник")] : []),
          L("Источник"),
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
          ...(!dice ? [item.otherWiki] : []),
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
        add(name, num(n) + L(" из ") + num(d) + " · " + pct(percent(n, d)));
    };
    if (!dice) {
      if (z.cost != null)
        add(
          L("Стоимость"),
          (z.cost < 0 ? "X" : z.cost) +
            L(" эн.") +
            (z.stars ? " · " + z.stars + " ★" : ""),
        );
      if (z.mp) add(L("Режим"), L("Совместный"));
      if (special()) {
        add(tab === "ancientCards" ? L("Реликвия") : L("Событие"), z.origin);
        add(L("Ответ"), z.condition);
        add(L("Как получить"), z.how);
        if (z.originURL)
          links =
            '<div class="cites">' +
            link(
              z.originURL,
              tab === "ancientCards"
                ? L("Реликвия в Spire Codex")
                : L("Условия события"),
            ) +
            "</div>";
        if (sts2)
          pair(
            tab === "ancientCards" ? L("Выбор реликвии") : L("Доля ответов"),
            z.at,
            z.outOf,
          );
        if (sts2 && !z.outOf)
          add(L("Выбор"), L("Нет данных о выборе этой карты."));
        if (sts1) {
          for (const [label, s] of [
            [L("Архив 2020 года"), z.mainsample],
            [L("Стримеры · A20"), z.special],
            [L("Победы · A20"), z.won20],
          ]) {
            const counts = filters.hero
              ? s.by[filters.hero]
              : [s.taken, s.offered];
            pair(label, ...counts);
          }
          if (mode === "stream" && !filters.hero)
            links =
              L("<details><summary>Журналы забегов · ") +
              z.special.refs.length +
              '</summary><div class="cites report-refs">' +
              z.special.refs
                .map(([t, , u], i) =>
                  link(u, i + 1 + " · " + (t ? L("Взяли") : L("Отказ"))),
                )
                .join("") +
              "</div></details>";
        }
      }
      if (sts1) {
        const v = z[filters.asc]?.[filters.hero || "all"];
        if (v) {
          pair(L("Выбор"), v.p, v.o);
          pair(L("Победы при выборе"), v.w, v.p);
          if (v.h) add(L("Забеги с предметом"), num(v.h));
          v.a?.forEach(([n, d], i) => pair(L("Акт ") + (i + 1), n, d));
        }
        if (tab === "characters") {
          pair(L("Архив 2020 года"), z.sample, RECORDS.sampleTotal);
          add(L("Играют регулярно"), pct(z.survey));
          add(L("Только им"), pct(z.main));
          pair(L("Этажи 50–51"), z.late, meta.lateTotal || 552317);
        }
      } else {
        const x = filters.hero ? z.by?.[filters.hero] : z;
        if (tab === "characters") {
          pair(L("Победы"), z.wins, z.runs);
          pair(L("Оставили партию"), z.abandoned, z.runs);
          if (z.rest)
            for (const [id, p] of Object.entries(z.rest))
              add(lists.campfires.find((y) => y.id === id)?.ru || id, pct(p));
        }
        if (tab === "cards" || tab === "relics") {
          if (!filters.hero)
            pair(
              tab === "cards" ? L("Награды") : L("Среди альтернатив"),
              z.picked,
              z.offered,
            );
          if (tab === "cards")
            pair(
              L("Все показы"),
              filters.hero ? x?.picked : z.allPicked,
              filters.hero ? x?.offered : z.allOffered,
            );
          pair(L("У Древних"), z.ancientPicked, z.ancientOffered);
        }
        if (!filters.hero && !special()) {
          pair(L("Купили"), z.bought, z.seen);
          pair(L("Применили"), z.used, z.held);
        }
        if (x?.smith != null) {
          add(L("Улучшения"), num(x.smith));
          pair(L("Победы с улучшением"), x.smithWins, x.smith);
        }
        if (x?.held != null) {
          add(cards() ? L("В колодах") : L("Получали"), num(x.held));
          pair(L("Победы"), x.wins, x.held);
        }
        if (tab === "cards")
          x?.acts?.forEach((v, i) => {
            if (v != null)
              add(L("Акт ") + (i + 1) + L(" с магазинами"), pct(v));
          });
        if (!filters.hero && tab === "cards" && z.by)
          for (let [id, v] of Object.entries(z.by))
            pair(
              (heroNames[id] || id) + L(" с магазинами"),
              v.picked,
              v.offered,
            );
        if (["events", "campfires"].includes(tab))
          pair(L("Победы"), z.wins, z.chosen);
      }
    } else if (tab === "characters") {
      add(L("Прошли за героя"), pct(z.steam));
      pair(L("Спидраны"), z.speed, RECORDS.speed.length);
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
          L("На тех же снимках"),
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
      (mode === "speed" ? L("Забеги") : L("Снимки")) +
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
              i +
                1 +
                ". " +
                s.date +
                " · " +
                num(s.time) +
                L(" с · ") +
                s.Version,
            ) +
            "</p>"
          );
        const caption = [
          i + 1,
          (heroNames[s.h] || L("Герой неизвестен")) +
            (s.y === "starter" ? L(" (по реликвии)") : ""),
          s.w === "win" ? L("Победа") : L("Поражение"),
          s.ea ? L("Ранний доступ") : L("После релиза"),
          s.more ? L("Панель обрезана") : "",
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
              text(dieNames[id] || L("Не распознано")) +
              (n > 1 ? " × " + n : ""),
          )
          .join(" · ");
        return (
          '<figure class="proof">' +
          (img
            ? L('<img loading="lazy" alt="Итоговый экран ') +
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
