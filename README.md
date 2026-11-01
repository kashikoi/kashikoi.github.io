# kashikoi.github.io

Root GitHub Pages site for the kashikoi apps.

- `index.html` — a TV/remote-friendly directory of every app.
- `404.html` — GitHub Pages paths are case-sensitive (`/Uncinus/` works, `/uncinus/` doesn't). Any unknown path whose
  first segment matches an app name in any case is redirected to the correctly-cased app, keeping the rest of the
  path, the query and the hash. Handy for browsers (e.g. some smart TVs) that lowercase every URL.
- `apps.js` — the app list used by both. **Add new apps here.**
