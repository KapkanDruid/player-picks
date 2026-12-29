"use strict";
// The query parameter makes a shared link independent of the reader's saved preference.
const Locale = (() => {
  const url = new URL(location.href);
  let code = url.searchParams.get("lang");
  if (!["en", "ru"].includes(code)) {
    try {
      code = localStorage.getItem("player-picks-language");
    } catch {}
  }
  const en = code === "en";
  code = en ? "en" : "ru";
  document.documentElement.lang = code;
  const buttons = document.querySelectorAll(".languages button");
  for (const button of buttons) {
    const target = button.dataset.lang;
    button.setAttribute("aria-pressed", String(target === code));
    button.addEventListener("click", () => {
      try {
        localStorage.setItem("player-picks-language", target);
      } catch {}
      if (target === code) return;
      const next = new URL(location.href);
      next.searchParams.set("lang", target);
      const charts = [...document.querySelectorAll(".chart select")];
      if (charts.length)
        next.searchParams.set("charts", charts.map((el) => el.value).join(","));
      location.assign(next.href);
    });
  }
  const choices = (url.searchParams.get("charts") || "").split(",");
  document.querySelectorAll(".chart select").forEach((el, i) => {
    if (choices[i] && [...el.options].some((opt) => opt.value === choices[i]))
      el.value = choices[i];
  });
  if (en || url.searchParams.has("lang")) {
    for (const link of document.querySelectorAll('a[href*=".html"]')) {
      if (
        !/^(?:\.\.\/|\.\/)?(?:validation\/)?[\w-]+\.html(?:#|$)/.test(
          link.getAttribute("href"),
        )
      )
        continue;
      const dest = new URL(link.href);
      dest.searchParams.set("lang", code);
      link.href = dest.href;
    }
  }
  if (en && !url.searchParams.has("lang")) {
    url.searchParams.set("lang", code);
    try {
      history.replaceState(null, "", url.href);
    } catch {}
  }
  return { en, code, decimal: en ? "." : ",", format: en ? "en-US" : "ru-RU" };
})();

function L(value) {
  if (!Locale.en || typeof value !== "string") return value;
  const key = value.trim().replace(/\s+/g, " ");
  if (!Object.hasOwn(englishText, key)) return value;
  return value.replace(value.trim(), () => englishText[key]);
}

if (Locale.en) {
  for (const a of document.querySelectorAll('.audit-end a[href$=".csv"]'))
    a.href = a.href.replace(/\.csv$/, ".en.csv");
  const tree = document.createTreeWalker(
    document.documentElement,
    NodeFilter.SHOW_TEXT,
  );
  let node;
  while ((node = tree.nextNode())) {
    if (node.parentElement.closest("script,style,.languages")) continue;
    const translated = L(node.data).replace(/(\d),(\d)(?=%)/g, "$1.$2");
    if (translated !== node.data) node.data = translated;
  }
  for (const attr of ["title", "aria-label", "placeholder", "alt", "content"]) {
    for (const elem of document.querySelectorAll("[" + attr + "]")) {
      if (!elem.closest(".languages"))
        elem.setAttribute(attr, L(elem.getAttribute(attr)));
    }
  }
  document
    .querySelector('meta[property="og:locale"]')
    ?.setAttribute("content", "en_US");
  if (typeof BOOK !== "undefined") {
    for (const entry of Object.values(BOOK)) {
      entry.original = entry.desc;
      entry.desc = entry.enDesc;
      entry.extra = entry.enExtra;
      for (const k of ["sourceLabel", "wikiLabel", "extraLabel", "warn"])
        if (entry[k]) entry[k] = L(entry[k]);
    }
  }
  if (typeof RECORDS !== "undefined" && RECORDS.lists) {
    for (const map of [RECORDS.captions, ...Object.values(RECORDS.modes)]) {
      for (const key in map) map[key] = L(map[key]);
    }
    for (const rows of [
      ...Object.values(RECORDS.lists),
      RECORDS.omitted || [],
    ]) {
      for (const row of rows) {
        row.localName = row.ru;
        row.ru = row.en || row.ru;
        if (row.eventEn) row.eventRu = row.eventEn;
        if (row.origin) row.origin = row.originEn || L(row.origin);
        for (const field of ["how", "condition", "background"])
          if (row[field]) row[field] = L(row[field]);
      }
    }
  }
  if (typeof RECORDS !== "undefined" && RECORDS.K) {
    for (const k in RECORDS.K) RECORDS.K[k] = k;
    for (const vote of RECORDS.votes) vote.why = L(vote.why);
    for (const key of ["dev", "buff"])
      RECORDS[key] = RECORDS[key].map((row) => row.map(L));
  }
}
