// HTML for the board: the deal cards on the list page and the full page for one
// deal. Every value from the data is escaped before it goes into the page, and
// every price shown comes from the deal itself, so the discount a card shows
// always matches its two prices.

import { checkedLabel, escape, percentOff, saved, usd, verdict } from "./verdict.js";

function card(d) {
  const v = verdict(d);
  const also =
    d.alsoAt && d.alsoAt.length > 0
      ? `<p class="also">Also at ${d.alsoAt.map((a) => `${escape(a.store)} ${usd(a.price)}`).join(" · ")}</p>`
      : "";
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="prices"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p><span class="verdict ${v.tier}">${escape(v.label)}</span></p>
  <p class="why">${escape(d.why)}</p>
  ${also}
  <p class="meta">Checked ${checkedLabel(d.checked)}</p>
  <p class="actions"><a class="store-link" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} ↗</a>
  <a href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

export function listView(deals) {
  if (deals.length === 0) {
    return `<p class="empty">No deal matches those filters. Loosen the search or pick “All” for a filter.</p>`;
  }
  return deals.map(card).join("");
}

export function statsBar(stats) {
  return `<p><strong>${stats.count} deals</strong> · <strong>${stats.top} top deals</strong> · average cut <strong>${stats.avgOff}%</strong> · total savings if you bought one of each: <strong>${usd(stats.totalSaved)}</strong></p>`;
}

export function dealView(d) {
  const v = verdict(d);
  const also =
    d.alsoAt && d.alsoAt.length > 0
      ? `<dt>Same product elsewhere</dt><dd>${d.alsoAt.map((a) => `${escape(a.store)} — ${usd(a.price)}`).join("; ")}</dd>`
      : "";
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p><span class="verdict ${v.tier}">${escape(v.label)}</span> <span class="off big">${percentOff(d)}% off</span></p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Sale price</dt><dd><strong>${usd(d.price)}</strong></dd>
  <dt>Usual price</dt><dd><s>${usd(d.was)}</s></dd>
  <dt>You save</dt><dd>${usd(saved(d))} (${percentOff(d)}% off)</dd>
  <dt>Our read</dt><dd>${escape(d.why)}</dd>
  ${also}
  <dt>Price checked</dt><dd>${checkedLabel(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
</dl>
<p><a class="store-link" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} ↗</a></p>
<p class="fineprint">Verdict scale: Top deal is 50% or more off, Solid deal is 25–49% off, Small cut is under 25% — computed from the two prices above. Prices were read in the source named; the store's own page may show a different price now if the deal ended or sold out.</p>`;
}

export function missingView() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
