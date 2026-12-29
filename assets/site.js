"use strict";
const Site = (() => {
  const byId = (id) => document.getElementById(id);
  const text = (v) =>
    String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const clean = (v) =>
    String(v ?? "")
      .trim()
      .toLowerCase()
      .replaceAll("ё", "е");
  const number = (n) => (n == null ? "—" : n.toLocaleString(Locale.format));
  const pct = (x) =>
    x == null
      ? "—"
      : x > 0 && x < 0.05
        ? Locale.en
          ? "<0.1%"
          : "<0,1%"
        : x.toFixed(1).replace(".", Locale.decimal) + "%";
  const link = (url, label) =>
    url && /^https?:\/\//.test(url)
      ? '<a target="_blank" rel="noopener noreferrer" href="' +
        text(url) +
        '">' +
        text(label) +
        '<svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" stroke-width="1.6" fill="none"/></svg></a>'
      : "";
  const params = new URLSearchParams(location.hash.slice(1));
  function store(values) {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(values))
      if (v !== "" && v != null && v !== false) q.set(k, v);
    const hash = "#" + q.toString();
    if (hash !== location.hash)
      try {
        history.replaceState(null, "", hash);
      } catch {}
  }
  const options = (id, label, data) =>
    "<label>" +
    text(label) +
    '<select id="' +
    id +
    '">' +
    Object.entries(data)
      .map(
        ([k, v]) => '<option value="' + text(k) + '">' + text(v) + "</option>",
      )
      .join("") +
    "</select></label>";
  const find = (ids) =>
    ids
      .map((k) =>
        [
          BOOK[k]?.name,
          BOOK[k]?.ru,
          BOOK[k]?.desc,
          BOOK[k]?.enDesc,
          BOOK[k]?.original,
        ].join(" "),
      )
      .join(" ");
  let feedback;
  byId("share").onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      const t = byId("toast");
      t.hidden = false;
      clearTimeout(feedback);
      feedback = setTimeout(() => (t.hidden = true), 2300);
    } catch {
      window.prompt(L("Скопируйте ссылку на этот вид отчёта"), location.href);
    }
  };
  function entry(k) {
    const a = BOOK[k];
    if (!a) throw Error(L("Не найдено описание ") + k);
    const site =
      a.wiki?.includes("guild-run.wiki") || a.wiki?.includes("guildrun.wiki");
    const spireWiki = a.wiki?.startsWith("https://slaythespire.wiki.gg/");
    const notes = a.warn ? '<p class="warn">' + text(a.warn) + "</p>" : "";
    const detail = a.extra ? "<p>" + text(a.extra) + "</p>" : "";
    return (
      '<div class="entity"><h4>' +
      text(Locale.en ? a.name : a.ru || a.name) +
      (!Locale.en && a.ru && a.ru !== a.name
        ? " <span>" + text(a.name) + "</span>"
        : "") +
      "</h4>" +
      notes +
      "<p>" +
      text(a.desc) +
      "</p>" +
      detail +
      '<div class="cites">' +
      link(
        a.wiki,
        spireWiki
          ? "wiki.gg"
          : a.wikiLabel || (a.general ? L("Раздел вики") : L("Открыть вики")),
      ) +
      link(
        a.otherWiki,
        a.otherWiki && new URL(a.otherWiki).hostname.replace(/^www\./, ""),
      ) +
      link(
        a.source,
        a.sourceLabel ||
          (a.source?.includes("steamcommunity")
            ? "Steam"
            : site
              ? L("Другой вариант")
              : L("Источник описания")),
      ) +
      link(a.extraLink, a.extraLabel || L("Справочник")) +
      "</div></div>"
    );
  }
  function meter(x) {
    return (
      '<div class="meter"><span class="ink" style="--pc:' +
      Math.max(0, Math.min(100, x || 0)) +
      '%"></span><b>' +
      text(pct(x)) +
      "</b></div>"
    );
  }
  // Every report uses the same row layout. Statistical units stay in the column labels.
  let expanded = params.get("show") || "";
  const clear = () => {
    expanded = "";
  };
  function grid({ target, columns, rows, sort, dir, sortBy, persist }) {
    const filters = byId("filters");
    if (filters?.querySelector("select")) {
      let toggle = filters.querySelector(".fold-filters");
      if (!toggle) {
        toggle = document.createElement("button");
        toggle.className = "fold-filters";
        toggle.setAttribute("aria-expanded", "false");
        toggle.onclick = () =>
          toggle.setAttribute(
            "aria-expanded",
            String(toggle.getAttribute("aria-expanded") !== "true"),
          );
        filters.append(toggle);
      }
      const changed = [...filters.querySelectorAll("select")].filter((s) =>
        s.id === "sort" ? s.value !== "games" : s.selectedIndex > 0,
      ).length;
      toggle.textContent =
        L("Фильтры и CSV") + (changed ? " (" + changed + ")" : "");
    }
    const elem = byId(target);
    const header = columns
      .map((c) => {
        const isSort = c.sort !== false,
          key = c.sort || c.k,
          selected = isSort && key === sort;
        const label =
          text(c.title) + (selected ? (dir === 1 ? " ↑" : " ↓") : "");
        return (
          '<th scope="col" class="' +
          (c.kind || "") +
          '" ' +
          (selected
            ? 'aria-sort="' + (dir === 1 ? "ascending" : "descending") + '"'
            : "") +
          ">" +
          (isSort
            ? '<button type="button" data-order="' +
              key +
              '">' +
              label +
              "</button>"
            : label) +
          "</th>"
        );
      })
      .join("");
    function body(row, i) {
      const open = row.id === expanded;
      const cells = columns
        .map((c) => {
          const v = row[c.k];
          let s = c.html
            ? c.html(row, i)
            : c.kind === "pct"
              ? meter(v)
              : text(typeof v === "number" ? number(v) : (v ?? "—"));
          if (c.kind === "name") {
            const sub = row.sub ? "<small>" + text(row.sub) + "</small>" : "";
            s =
              '<button class="reveal" data-reveal="' +
              i +
              '" aria-expanded="' +
              open +
              '" aria-controls="desc-' +
              i +
              '"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg><span>' +
              text(v) +
              sub +
              "</span></button>";
          }
          return (
            '<td class="' +
            (c.kind || "") +
            '" data-label="' +
            text(c.title) +
            '">' +
            s +
            "</td>"
          );
        })
        .join("");
      const content = open ? describe(row) : "";
      return (
        '<tr class="record' +
        (open ? " exposed" : "") +
        '"><td class="rank">' +
        (i + 1) +
        "</td>" +
        cells +
        '</tr><tr class="detail" id="desc-' +
        i +
        '" ' +
        (open ? "" : "hidden") +
        '><td colspan="' +
        (columns.length + 1) +
        '">' +
        content +
        "</td></tr>"
      );
    }
    function describe(row) {
      return (
        '<div class="details">' +
        row.refs.map(entry).join("") +
        (row.more || "") +
        "</div>"
      );
    }
    if (!rows.some((r) => r.id === expanded)) clear();
    elem.innerHTML = rows.length
      ? '<table><thead><tr><th scope="col" class="rank">№</th>' +
        header +
        "</tr></thead><tbody>" +
        rows.map(body).join("") +
        "</tbody></table>"
      : L(
          '<div class="empty"><strong>Совпадений нет</strong><p>Измените запрос или сбросьте фильтры.</p></div>',
        );
    elem.onclick = (e) => {
      const order = e.target.closest("[data-order]");
      if (order) {
        sortBy(order.dataset.order);
        return;
      }
      const btn = e.target.closest(".reveal");
      if (!btn) return;
      const i = Number(btn.dataset.reveal),
        row = rows[i],
        wasOpen = expanded === row.id;
      const old = elem.querySelector(".exposed");
      if (old) {
        old.querySelector(".reveal").setAttribute("aria-expanded", "false");
        old.classList.remove("exposed");
        old.nextElementSibling.hidden = true;
        old.nextElementSibling.cells[0].textContent = "";
      }
      clear();
      if (!wasOpen) {
        const line = btn.closest("tr"),
          info = line.nextElementSibling;
        line.classList.add("exposed");
        btn.setAttribute("aria-expanded", "true");
        info.hidden = false;
        info.cells[0].innerHTML = describe(row);
        expanded = row.id;
        if (line.getBoundingClientRect().top < 0)
          line.scrollIntoView({ block: "start" });
      }
      persist(expanded);
    };
    persist(expanded);
  }
  function restore(root) {
    for (const el of root.querySelectorAll("input,select")) {
      const val = params.get(el.id);
      if (
        val != null &&
        (el.tagName !== "SELECT" ||
          [...el.options].some((o) => o.value === val))
      )
        el.value = val;
    }
  }
  function controls(root) {
    return Object.fromEntries(
      [...root.querySelectorAll("input,select")].map((el) => [el.id, el.value]),
    );
  }
  function csv(name, lines) {
    const escape = (v) => {
      let s = String(v ?? "");
      if (/^\s*[=+@-]/.test(s)) s = "'" + s;
      return '"' + s.replaceAll('"', '""') + '"';
    };
    const blob = new Blob(
      ["\ufeff", lines.map((row) => row.map(escape).join(";")).join("\r\n")],
      { type: "text/csv;charset=utf-8" },
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name + ".csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 15000);
  }
  function tabs(obj, current, go) {
    const nav = byId("tabs");
    nav.innerHTML = Object.entries(obj)
      .map(
        ([k, v]) =>
          '<button data-tab="' +
          text(k) +
          '" aria-pressed="' +
          (current === k) +
          '">' +
          text(v) +
          "</button>",
      )
      .join("");
    nav.onclick = (e) => {
      const t = e.target.closest("button");
      if (t) {
        clear();
        go(t.dataset.tab);
        const b = nav.querySelector("[aria-pressed=true]");
        if (b) b.focus({ preventScroll: true });
      }
    };
  }
  function sortRows(arr, key, dir) {
    return arr.sort((a, b) => {
      const x = a[key],
        y = b[key];
      if (x == null || y == null) return (x == null) - (y == null);
      return (
        (typeof x === "string" ? x.localeCompare(y, Locale.code) : x - y) *
          dir || a.name.localeCompare(b.name, Locale.code)
      );
    });
  }
  function ready() {
    if (params.has("show"))
      requestAnimationFrame(() =>
        document.querySelector(".exposed")?.scrollIntoView({ block: "center" }),
      );
  }
  return {
    text,
    clean,
    number,
    pct,
    grid,
    entry,
    link,
    options,
    tabs,
    sortRows,
    csv,
    store,
    params,
    restore,
    controls,
    find,
    clear,
    ready,
    expand: (id) => {
      expanded = id || "";
    },
  };
})();
