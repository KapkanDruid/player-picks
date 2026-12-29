for (const chart of document.querySelectorAll(".chart")) {
  const select = chart.querySelector("select");
  if (!select) continue;
  const show = () =>
    chart
      .querySelectorAll(".series")
      .forEach((group, i) => (group.hidden = i !== Number(select.value)));
  select.onchange = show;
  show();
}
