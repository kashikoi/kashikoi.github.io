const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "apps.js"), "utf8"), context);
const resolve = context.window.kashikoiResolve;

test("old personal-app paths keep tutorials, queries and fragments at Wafflemade", () => {
  for (const app of ["Cumulus", "Nimbus", "Arcus", "Cirrus", "Velum", "Virga", "Pileus", "Stratus", "Anvil"]) {
    assert.equal(resolve("/" + app + "/", "", ""), "https://www.wafflemade.com/" + app.toLowerCase() + "/");
    assert.equal(resolve("/" + app.toLowerCase() + "/tutorial.html", "?view=help", "#backup"),
      "https://www.wafflemade.com/" + app.toLowerCase() + "/tutorial.html?view=help#backup");
  }
});

test("bare app names gain a slash and arbitrary suffixes cannot change the destination host", () => {
  assert.equal(resolve("/NIMBUS", "?view=agenda", "#today"), "https://www.wafflemade.com/nimbus/?view=agenda#today");
  assert.equal(resolve("/Cumulus/https://example.com", "", ""), "https://www.wafflemade.com/cumulus/https://example.com");
});

test("old Volutus links, including QR room codes, land on Wafflecade", () => {
  assert.equal(resolve("/Volutus/", "", ""), "https://www.wafflecade.com/volutus/");
  assert.equal(resolve("/volutus/play.html", "?room=ABCD", ""), "https://www.wafflecade.com/volutus/play.html?room=ABCD");
});

test("Army Quest and still-public apps retain their existing redirect behavior", () => {
  assert.equal(resolve("/armyquest/old-file.js", "?x=1", "#old"), "https://www.wafflecade.com/armyquest/");
  assert.equal(resolve("/uncinus/play.html", "?room=ABCD", ""), "/Uncinus/play.html?room=ABCD");
  assert.equal(resolve("/Uncinus/", "", ""), null);
  assert.equal(resolve("/unknown/", "", ""), null);
});
