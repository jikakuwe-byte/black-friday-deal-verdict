// The verdict: this board's own read of each cut, computed from the two prices
// the deal shows — never from a price history we did not check. The tiers are
// stated on the site itself so a shopper can see exactly what they mean.

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saved(deal) {
  return deal.was - deal.price;
}

// 50% or more off is a top deal, 25-49% a solid deal, under 25% a small cut.
export function verdict(deal) {
  const pct = percentOff(deal);
  if (pct >= 50) return { tier: "top", label: "Top deal" };
  if (pct >= 25) return { tier: "solid", label: "Solid deal" };
  return { tier: "small", label: "Small cut" };
}

export const usd = (n) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export function checkedLabel(iso) {
  return (
    new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC"
  );
}

export const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
