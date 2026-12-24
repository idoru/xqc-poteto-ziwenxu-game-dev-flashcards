const $ = (selector) => document.querySelector(selector);
const icons = {
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  shuffle: "M3 6h2c6 0 8 12 14 12h2m-4-4 4 4-4 4M3 18h2c2 0 3-1 4.5-3M14 9c2-2.5 3-3 5-3h2m-4-4 4 4-4 4",
  full: "M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5",
  shrink: "M8 4v5H3m18 0h-5V4M8 20v-5H3m18 0h-5v5",
  left: "M20 12H4m7-7-7 7 7 7",
  right: "M4 12h16m-7-7 7 7-7 7",
  bookmark: "M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.5L5 21Z",
  close: "M5 5l14 14M19 5 5 19",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6",
};
const icon = (name) =>
  '<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  icons[name] +
  '"/></svg>';
document.querySelectorAll("[data-icon]").forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const modal = $("dialog"),
  list = $("#list"),
  query = $("#query"),
  topic = $("#topic"),
  progress = $("#progress");
let saved = new Set();
try {
  saved = new Set(JSON.parse(localStorage.getItem("devdeck-saved") || "[]"));
} catch {}
let order = cards,
  current = cards[0],
  savedOnly = false;
const selected = () => cards.find((c) => c.slug === location.hash.slice(1)) || cards[0];
const setLabel = (btn, text) => {
  btn.title = text;
  btn.setAttribute("aria-label", text);
};
function mark() {
  const active = saved.has(current.slug);
  $("#bookmark").setAttribute("aria-pressed", active);
  setLabel($("#bookmark"), active ? "Remove from saved" : "Save term");
}
function render(card) {
  current = card;
  const pos = order.indexOf(current);
  $("h1").textContent = card.title;
  $("h1").classList.toggle("long", card.title.length > 28);
  $("#category").textContent = card.group;
  $("section p").textContent = card.description;
  document.title = card.title + " · Game Dev Deck";
  $("#number").textContent = pos + 1;
  $("#count").textContent = order.length;
  $("#prev").disabled = pos === 0;
  $("#next").disabled = pos === order.length - 1;
  progress.max = order.length;
  progress.value = pos + 1;
  progress.style.setProperty("--value", (pos / (order.length - 1)) * 100 + "%");
  progress.setAttribute("aria-valuetext", pos + 1 + " of " + order.length);
  mark();
  draw(card);
  if (location.hash || card.index) {
    try {
      history.replaceState(null, "", "#" + card.slug);
    } catch {}
  }
}
function move(delta) {
  const card = order[order.indexOf(current) + delta];
  if (card) render(card);
}
$("#prev").onclick = () => move(-1);
$("#next").onclick = () => move(1);
progress.oninput = () => render(order[progress.value - 1]);
window.onhashchange = () => render(selected());
$("#bookmark").onclick = () => {
  if (saved.has(current.slug)) saved.delete(current.slug);
  else saved.add(current.slug);
  try {
    localStorage.setItem("devdeck-saved", JSON.stringify([...saved]));
  } catch {}
  mark();
};
$("#shuffle").onclick = () => {
  if (order === cards) {
    order = cards.filter((c) => c !== current);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    order.unshift(current);
  } else order = cards;
  $("#shuffle").setAttribute("aria-pressed", order !== cards);
  setLabel($("#shuffle"), order === cards ? "Shuffle deck" : "Restore original order");
  render(current);
};
if (!document.fullscreenEnabled) $("#full").remove();
else {
  $("#full").onclick = () =>
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  document.onfullscreenchange = () => {
    setLabel($("#full"), document.fullscreenElement ? "Exit full screen" : "Full screen");
    $("#full i").innerHTML = icon(document.fullscreenElement ? "shrink" : "full");
  };
}
topic.add(new Option("All categories", ""));
groups.forEach((g) => topic.add(new Option(g, g)));
const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
function results() {
  const terms = query.value.trim().split(/\s+/).map(normalize);
  const matches = cards.filter((c) => {
    if ((topic.value && topic.value !== c.group) || (savedOnly && !saved.has(c.slug))) return false;
    const text = normalize([c.title, c.group, c.aliases, c.description].join(" "));
    return terms.every((t) => text.includes(t));
  });
  // Keep exact titles like ACES ahead of substring hits like “surfaces”.
  const title = terms.join("");
  const exact = title && matches.find((c) => normalize(c.title) === title);
  if (exact) {
    const rank = (c) => (c === exact ? 0 : c.group === exact.group ? 1 : 2);
    matches.sort((a, b) => rank(a) - rank(b));
  }
  list.replaceChildren();
  let group;
  for (const card of matches) {
    if (card.group !== group) {
      group = card.group;
      const h = document.createElement("h3");
      h.textContent = group;
      list.append(h);
    }
    const btn = document.createElement("button");
    btn.innerHTML =
      "<small>" +
      String(card.index + 1).padStart(3, "0") +
      "</small>" +
      card.title +
      (saved.has(card.slug) ? "<i>" + icon("bookmark") + "</i>" : "");
    if (card === current) btn.setAttribute("aria-current", "true");
    btn.onclick = () => {
      modal.close();
      render(card);
    };
    list.append(btn);
  }
  if (!matches.length)
    list.innerHTML =
      "<p>" +
      (savedOnly && !saved.size
        ? "Bookmark a card to see it here."
        : "No matching terms. Try another search or category.") +
      "</p>";
  list.scrollTop = 0;
}
query.oninput = topic.onchange = results;
$("#saved").onclick = () => {
  savedOnly = !savedOnly;
  $("#saved").setAttribute("aria-pressed", savedOnly);
  results();
};
$("#browse").onclick = () => {
  query.value = topic.value = "";
  savedOnly = false;
  $("#saved").setAttribute("aria-pressed", false);
  results();
  modal.showModal();
  query.focus();
  list.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
};
$("#close").onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target !== modal) return;
  const b = modal.getBoundingClientRect();
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) modal.close();
};
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (modal.open) {
    if (e.target === query && e.key === "Enter") {
      e.preventDefault();
      list.querySelector("button")?.click();
    }
    return;
  }
  switch (e.key) {
    case " ":
    case "ArrowRight":
    case "ArrowDown":
      move(1);
      break;
    case "ArrowLeft":
    case "ArrowUp":
      move(-1);
      break;
    case "Home":
      render(order[0]);
      break;
    case "End":
      render(order.at(-1));
      break;
    case "/":
      $("#browse").click();
      break;
    default:
      return;
  }
  e.preventDefault();
});
let start;
$("article").ontouchstart = (e) => {
  start = e.touches.length === 1 ? e.touches[0] : null;
};
$("article").ontouchend = (e) => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX,
    dy = e.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx > 0 ? -1 : 1);
  start = null;
};
render(selected());
imagesReady.then(() => draw(current));
