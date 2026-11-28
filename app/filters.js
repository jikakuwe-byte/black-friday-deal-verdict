// Filtering and sorting for the deal board. Pure functions over the deals list:
// the page state (search text, category, store, minimum discount, verdict tier,
// sort order) comes in, the deals to show come out. Nothing here touches the DOM.

import { percentOff, saved, verdict } from "./verdict.js";

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (q !== "" && `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q) === false) return false;
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (percentOff(d) < state.minDiscount) return false;
    if (state.tier !== "All" && verdict(d).tier !== state.tier) return false;
    return true;
  });

  switch (state.sort) {
    case "discount":
      shown = [...shown].sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a));
      break;
    case "saved":
      shown = [...shown].sort((a, b) => saved(b) - saved(a));
      break;
    case "price-low":
      shown = [...shown].sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      shown = [...shown].sort((a, b) => b.price - a.price);
      break;
    case "verdict":
    default:
      // Best verdict first, then the deepest cut inside each tier.
      shown = [...shown].sort(
        (a, b) =>
          ["top", "solid", "small"].indexOf(verdict(a).tier) - ["top", "solid", "small"].indexOf(verdict(b).tier) ||
          percentOff(b) - percentOff(a),
      );
      break;
  }
  return shown;
}

export function boardStats(deals) {
  const totalSaved = deals.reduce((sum, d) => sum + saved(d), 0);
  const avgOff = deals.length === 0 ? 0 : Math.round(deals.reduce((sum, d) => sum + percentOff(d), 0) / deals.length);
  const top = deals.filter((d) => verdict(d).tier === "top").length;
  return { count: deals.length, totalSaved, avgOff, top };
}
