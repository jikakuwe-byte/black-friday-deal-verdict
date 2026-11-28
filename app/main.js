// The board itself: it reads the controls (search, category, store, minimum
// discount, verdict, sort), filters the deals, and renders the list or one deal
// on hash routes. The controls live in index.html; this file only wires them up.
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CATEGORIES, STORES, deals } from "./data.js";
import { applyFilters, boardStats } from "./filters.js";
import { dealView, listView, missingView, statsBar } from "./views.js";

const grid = document.getElementById("grid");
const count = document.getElementById("count");
const stats = document.getElementById("stats");

const state = { query: "", category: "All", store: "All", minDiscount: 0, tier: "All", sort: "verdict" };

function fillSelect(el, options) {
  for (const value of options) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    el.appendChild(option);
  }
}

fillSelect(document.getElementById("category"), ["All", ...CATEGORIES]);
fillSelect(document.getElementById("store"), ["All", ...STORES]);

function renderBoard() {
  const shown = applyFilters(deals, state);
  grid.innerHTML = listView(shown);
  count.textContent = `${shown.length} of ${deals.length} deals`;
  stats.innerHTML = statsBar(boardStats(deals));
  document.title = "Deal Verdict — Black Friday 2026";
}

function applyHashFilters() {
  // A filtered board is addressable: #/?q=airpods&category=Audio&store=Amazon
  // &tier=top&min=50&sort=discount — so a filtered view can be linked to, and a
  // screenshot of one is reproducible from its URL alone.
  const query = location.hash.match(/^#\/\?(.*)$/);
  if (!query) return;
  const params = new URLSearchParams(query[1]);
  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== null) el.value = value;
  };
  if (params.has("q")) state.query = params.get("q");
  if (params.has("category")) state.category = params.get("category");
  if (params.has("store")) state.store = params.get("store");
  if (params.has("tier")) state.tier = params.get("tier");
  if (params.has("min")) state.minDiscount = Number(params.get("min"));
  if (params.has("sort")) state.sort = params.get("sort");
  set("search", state.query);
  set("category", state.category);
  set("store", state.store);
  set("min-discount", String(state.minDiscount));
  set("tier", state.tier);
  set("sort", state.sort);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.getElementById("controls").hidden = true;
    document.getElementById("board-head").hidden = true;
    // A deal page is one column of text, not the board's 3-column card grid.
    grid.classList.remove("grid");
    grid.innerHTML = found ? dealView(found) : missingView();
    count.textContent = "";
    stats.textContent = "";
    document.title = `${found ? found.title : "Not found"} | Deal Verdict`;
  } else {
    document.getElementById("controls").hidden = false;
    document.getElementById("board-head").hidden = false;
    grid.classList.add("grid");
    applyHashFilters();
    renderBoard();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

document.getElementById("search").addEventListener("input", (event) => {
  state.query = event.target.value;
  renderBoard();
});
document.getElementById("category").addEventListener("change", (event) => {
  state.category = event.target.value;
  renderBoard();
});
document.getElementById("store").addEventListener("change", (event) => {
  state.store = event.target.value;
  renderBoard();
});
document.getElementById("min-discount").addEventListener("change", (event) => {
  state.minDiscount = Number(event.target.value);
  renderBoard();
});
document.getElementById("tier").addEventListener("change", (event) => {
  state.tier = event.target.value;
  renderBoard();
});
document.getElementById("sort").addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderBoard();
});

window.addEventListener("hashchange", render);
render();
