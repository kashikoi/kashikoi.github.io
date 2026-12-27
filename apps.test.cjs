const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "apps.js"), "utf8"), context);
const resolve = context.window.kashikoiResolve;

test("old personal-app paths keep tutorials, queries and fragments at Wafflemade", () => {
  const renamed = { Cumulus: "allclear", Nimbus: "daymark", Arcus: "homestretch", Cirrus: "nightwatch", Velum: "flatiron", Stratus: "landfall", Pileus: "groundtruth", Virga: "outpost", Anvil: "pegboard" };
  for (const app of ["Cumulus", "Nimbus", "Arcus", "Cirrus", "Velum", "Virga", "Pileus", "Stratus", "Anvil"]) {
    const path = renamed[app] || app.toLowerCase();
    assert.equal(resolve("/" + app + "/", "", ""), "https://www.wafflemade.com/" + path + "/");
    assert.equal(resolve("/" + app.toLowerCase() + "/tutorial.html", "?view=help", "#backup"),
      "https://www.wafflemade.com/" + path + "/tutorial.html?view=help#backup");
  }
});

test("bare app names gain a slash and arbitrary suffixes cannot change the destination host", () => {
  assert.equal(resolve("/NIMBUS", "?view=agenda", "#today"), "https://www.wafflemade.com/daymark/?view=agenda#today");
  assert.equal(resolve("/Cumulus/https://example.com", "", ""), "https://www.wafflemade.com/allclear/https://example.com");
});

test("old Volutus links, including QR room codes, land on Rain Makers", () => {
  assert.equal(resolve("/Volutus/", "", ""), "https://www.wafflecade.com/rainmakers/");
  assert.equal(resolve("/volutus/play.html", "?room=ABCD", ""), "https://www.wafflecade.com/rainmakers/play.html?room=ABCD");
  assert.equal(resolve("/VoLuTuS/play.html", "?room=ABCD", "#join"), "https://www.wafflecade.com/rainmakers/play.html?room=ABCD#join");
});

test("the old Volutus landing page preserves its query and fragment", () => {
  const html = fs.readFileSync(path.join(__dirname, "Volutus", "index.html"), "utf8");
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  let destination;
  const location = { search: "?room=ABCD", hash: "#join", replace: (url) => { destination = url; } };
  vm.runInNewContext(script, { location });
  assert.equal(destination, "https://www.wafflecade.com/rainmakers/?room=ABCD#join");
});

test("Army Quest and still-public apps retain their existing redirect behavior", () => {
  assert.equal(resolve("/armyquest/old-file.js", "?x=1", "#old"), "https://www.wafflecade.com/armyquest/");
  assert.equal(resolve("/uncinus/play.html", "?room=ABCD", ""), "/Uncinus/play.html?room=ABCD");
  assert.equal(resolve("/Uncinus/", "", ""), null);
  assert.equal(resolve("/unknown/", "", ""), null);
});
