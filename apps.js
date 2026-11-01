// The kashikoi apps hosted as project sites. Paths on GitHub Pages are case-sensitive, so this list is how
// lowercase (or any-case) addresses like /uncinus/ get routed to /Uncinus/.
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
  { name: "ArmyQuest", blurb: "Army Quest I: In Pursuit of the Eagle" },
];

// Returns the correctly-cased URL for a path whose first segment matches an app in any case, or null.
window.kashikoiResolve = function (pathname, search, hash) {
  const m = /^\/([^/?#]+)(\/.*)?$/.exec(pathname);
  if (!m) return null;
  const seg = decodeURIComponent(m[1]).toLowerCase();
  const app = window.KASHIKOI_APPS.find((a) => a.name.toLowerCase() === seg);
  if (!app || app.name === m[1]) return null;
  return `/${app.name}${m[2] || "/"}${search || ""}${hash || ""}`;
};
