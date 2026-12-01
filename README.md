# kashikoi.github.io

Root GitHub Pages site for the kashikoi apps.

- `index.html` — a TV/remote-friendly directory of every app.
- `404.html` — GitHub Pages paths are case-sensitive (`/Uncinus/` works, `/uncinus/` doesn't). Any unknown path whose
  first segment matches an app name in any case is redirected to the correctly-cased app, keeping the rest of the
  path, the query and the hash. Handy for browsers (e.g. some smart TVs) that lowercase every URL.
- `apps.js` — the app list used by both. **Add new apps here.**
- Moved apps: an `apps.js` entry with `moved: "<url>"` sends every path under that app (any case) to the URL, and
  the directory links there. **ArmyQuest** (now a private repo, Pages turned off) moved to Wafflecade;
  `ArmyQuest/index.html` redirects and `ArmyQuest/sw.js` replaces the game's old offline service worker so earlier
  visitors stop getting the cached game. Those files only show because the ArmyQuest project site no longer exists.
- **Rain Makers** (formerly Volutus; now a private repo, Pages turned off) is played at `https://www.wafflecade.com/rainmakers/`.
  `Volutus/index.html` redirects; `preservePath: true` keeps old QR links (`/Volutus/play.html?room=ABCD`) working.
- Cumulus, Nimbus, Arcus, Cirrus, Velum, Virga, Pileus, Stratus and Anvil now have private repositories and separate
  Cloudflare Pages projects, served under lowercase paths at `https://www.wafflemade.com/<app>/`.
  Their `<App>/index.html` pages redirect old landing links; `preservePath: true` in `apps.js` also carries old
  tutorial/asset paths, queries and hashes to the new app. No app data is transferred by a redirect: users restore
  an export or cloud backup at the new origin. These apps have no service worker to retire.
- After changing `apps.js`, bump its `?v=` in `index.html` and `404.html` to avoid stale redirect targets.

Run redirect regression tests with `node --test apps.test.cjs`.
