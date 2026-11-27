// The kashikoi apps hosted as project sites. Paths on GitHub Pages are case-sensitive, so this list is how
// lowercase (or any-case) addresses like /uncinus/ get routed to /Uncinus/. Apps with `moved` now live elsewhere:
// every path under them (any case) goes to that URL, and the directory links straight there.
window.KASHIKOI_APPS = [
  { name: "Uncinus", blurb: "Sky soccer — every phone is a blocky player" },
  { name: "Volutus", blurb: "Co-op weather game — every phone is a cloud" },
  { name: "Cumulus", blurb: "Personal finance dashboard" },
  { name: "Nimbus", blurb: "To-do & agenda" },
  { name: "Arcus", blurb: "Goal execution planner" },
  { name: "Virga", blurb: "Inventory & side-hustle planner" },
  { name: "Velum", blurb: "Recipes, weekly menu & groceries" },
  { name: "Pileus", blurb: "Forecast journal & calibration" },
  { name: "Cirrus", blurb: "Movie tracker" },
  { name: "Stratus", blurb: "Passport stamps" },
  { name: "Anvil", blurb: "" },
  { name: "ArmyQuest", blurb: "Army Quest I: In Pursuit of the Eagle — coming soon to Wafflecade", moved: "https://www.wafflecade.com/armyquest/" },
];

// Returns where a path whose first segment matches an app (in any case) should go, or null.
window.kashikoiResolve = function (pathname, search, hash) {
  const m = /^\/([^/?#]+)(\/.*)?$/.exec(pathname);
  if (!m) return null;
  const seg = decodeURIComponent(m[1]).toLowerCase();
  const app = window.KASHIKOI_APPS.find((a) => a.name.toLowerCase() === seg);
  if (!app) return null;
  if (app.moved) return app.moved;
  if (app.name === m[1]) return null;
  return `/${app.name}${m[2] || "/"}${search || ""}${hash || ""}`;
};
