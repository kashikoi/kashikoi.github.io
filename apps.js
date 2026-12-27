// The kashikoi apps hosted as project sites. Paths on GitHub Pages are case-sensitive, so this list is how
// lowercase (or any-case) addresses like /uncinus/ get routed to /Uncinus/. Apps with `moved` now live elsewhere:
// every path under them (any case) goes to that URL, and the directory links straight there.
// `preservePath` keeps an app's tutorials, query and hash at its new home.
window.KASHIKOI_APPS = [
  { name: "Uncinus", blurb: "Sky soccer — every phone is a blocky player" },
  { name: "Volutus", label: "Rain Makers", blurb: "Co-op weather game — every phone is a cloud — Wafflecade", moved: "https://www.wafflecade.com/rainmakers/", preservePath: true },
  { name: "Cumulus", blurb: "Allclear: get paid, pay it down, all clear — Wafflemade", moved: "https://www.wafflemade.com/allclear/", preservePath: true },
  { name: "Nimbus", blurb: "Daymark: chart your course, one day at a time — Wafflemade", moved: "https://www.wafflemade.com/daymark/", preservePath: true },
  { name: "Arcus", blurb: "Homestretch: break it down, keep moving, bring it home — Wafflemade", moved: "https://www.wafflemade.com/homestretch/", preservePath: true },
  { name: "Virga", blurb: "Outpost: build to order, never run dry — Wafflemade", moved: "https://www.wafflemade.com/outpost/", preservePath: true },
  { name: "Velum", blurb: "Flatiron: plan the week, shop once, eat well — Wafflemade", moved: "https://www.wafflemade.com/flatiron/", preservePath: true },
  { name: "Pileus", blurb: "Groundtruth: make the call, see what happens, know your gut — Wafflemade", moved: "https://www.wafflemade.com/groundtruth/", preservePath: true },
  { name: "Cirrus", blurb: "Nightwatch: keep watch on every film — Wafflemade", moved: "https://www.wafflemade.com/nightwatch/", preservePath: true },
  { name: "Stratus", blurb: "Landfall: you were there, get the stamp — Wafflemade", moved: "https://www.wafflemade.com/landfall/", preservePath: true },
  { name: "Anvil", blurb: "Pegboard: figure it out once, hang it where you'll find it — Wafflemade", moved: "https://www.wafflemade.com/pegboard/", preservePath: true },
  { name: "ArmyQuest", blurb: "Army Quest I: In Pursuit of the Eagle — coming soon to Wafflecade", moved: "https://www.wafflecade.com/armyquest/" },
];

// Returns where a path whose first segment matches an app (in any case) should go, or null.
window.kashikoiResolve = function (pathname, search, hash) {
  const m = /^\/([^/?#]+)(\/.*)?$/.exec(pathname);
  if (!m) return null;
  const seg = decodeURIComponent(m[1]).toLowerCase();
  const app = window.KASHIKOI_APPS.find((a) => a.name.toLowerCase() === seg);
  if (!app) return null;
  if (app.moved) {
    return app.preservePath
      ? app.moved.replace(/\/$/, "") + (m[2] || "/") + (search || "") + (hash || "")
      : app.moved;
  }
  if (app.name === m[1]) return null;
  return `/${app.name}${m[2] || "/"}${search || ""}${hash || ""}`;
};
