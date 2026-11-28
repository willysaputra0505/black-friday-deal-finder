// app.js — state, search, filters and sorting for Deal Beacon.
// Reads the deal list from deals.js, builds cards with render.js, and
// re-renders the grid whenever a control changes. All data is local.

import { DEALS, CHECKED_ON } from "./deals.js";
import { dealCard, discountPct, savedAmount } from "./render.js";

const grid = document.getElementById("grid");
const countLine = document.getElementById("count-line");
const searchBox = document.getElementById("search");
const categorySel = document.getElementById("category");
const storeSel = document.getElementById("store");
const discountSel = document.getElementById("min-discount");
const sortSel = document.getElementById("sort");
const newLowOnly = document.getElementById("new-low-only");

function fillSelect(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

fillSelect(categorySel, [...new Set(DEALS.map((d) => d.category))].sort());
fillSelect(storeSel, [...new Set(DEALS.map((d) => d.store))].sort());

const SORTS = {
  discount: (a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a),
  saving: (a, b) => savedAmount(b) - savedAmount(a),
  priceAsc: (a, b) => a.sale - b.sale,
  priceDesc: (a, b) => b.sale - a.sale,
};

function visibleDeals() {
  const query = searchBox.value.trim().toLowerCase();
  const category = categorySel.value;
  const store = storeSel.value;
  const minDiscount = Number(discountSel.value);
  const onlyNewLow = newLowOnly.checked;

  const kept = DEALS.filter((deal) => {
    if (query && !deal.name.toLowerCase().includes(query) && !deal.store.toLowerCase().includes(query)) return false;
    if (category !== "all" && deal.category !== category) return false;
    if (store !== "all" && deal.store !== store) return false;
    if (discountPct(deal) < minDiscount) return false;
    if (onlyNewLow && deal.signal !== "NEW LOW") return false;
    return true;
  });
  kept.sort(SORTS[sortSel.value] || SORTS.discount);
  return kept;
}

function render() {
  const deals = visibleDeals();
  grid.replaceChildren();
  for (const deal of deals) grid.appendChild(dealCard(deal, CHECKED_ON));

  if (deals.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No deals match those filters. Try clearing the search or lowering the discount.";
    grid.appendChild(empty);
  }

  const totalSaved = deals.reduce((sum, d) => sum + savedAmount(d), 0);
  countLine.textContent =
    deals.length + " of " + DEALS.length + " deals · $" + Math.round(totalSaved).toLocaleString("en-US") + " total savings on screen";
}

for (const control of [searchBox, categorySel, storeSel, discountSel, sortSel, newLowOnly]) {
  control.addEventListener("input", render);
  control.addEventListener("change", render);
}

document.getElementById("checked-note").textContent =
  "Every price on this page was checked on " + CHECKED_ON + " — at the store, or in a deals roundup that names the store. Prices can move or sell out; confirm at the store before you buy.";

render();
