// render.js — turns one deal into a card, and formats money.
// No network, no framework: plain DOM building so the page stays tiny.

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function discountPct(deal) {
  return Math.round((100 * (deal.was - deal.sale)) / deal.was);
}

export function savedAmount(deal) {
  return deal.was - deal.sale;
}

const SIGNAL_LABEL = {
  "NEW LOW": "New low",
  STRONG: "Strong deal",
  ROUTINE: "Routine sale",
};

export function dealCard(deal, checkedOn) {
  const pct = discountPct(deal);
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.id = deal.id;

  const signal = document.createElement("span");
  signal.className = "badge signal-" + deal.signal.toLowerCase().replace(" ", "-");
  signal.textContent = SIGNAL_LABEL[deal.signal] || deal.signal;
  card.appendChild(signal);

  const cat = document.createElement("span");
  cat.className = "badge cat";
  cat.textContent = deal.category;
  card.appendChild(cat);

  const name = document.createElement("h3");
  name.textContent = deal.name;
  card.appendChild(name);

  const store = document.createElement("p");
  store.className = "store";
  store.textContent = deal.store;
  card.appendChild(store);

  const prices = document.createElement("p");
  prices.className = "prices";
  const sale = document.createElement("span");
  sale.className = "sale";
  sale.textContent = money(deal.sale);
  const was = document.createElement("span");
  was.className = "was";
  was.textContent = money(deal.was);
  const off = document.createElement("span");
  off.className = "off";
  off.textContent = "−" + pct + "%";
  prices.append(sale, was, off);
  card.appendChild(prices);

  const save = document.createElement("p");
  save.className = "save";
  save.textContent = "You save " + money(savedAmount(deal));
  card.appendChild(save);

  const why = document.createElement("p");
  why.className = "why";
  why.textContent = deal.evidence;
  card.appendChild(why);

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = "Checked " + checkedOn + " · " + deal.source;
  card.appendChild(meta);

  const link = document.createElement("a");
  link.className = "buy";
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener sponsored";
  link.textContent = "View at " + deal.store + " →";
  card.appendChild(link);

  return card;
}
