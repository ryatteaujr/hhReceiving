# Receiving Department Dashboard

Static prototype for a production receiving department wallboard.

Open `index.html` in a browser, or run a local static server from this folder.

The visual direction comes from `assets/receiving-interface-reference.png`.

## Build And Run

```powershell
npm test
npm run build
python -m http.server 8087 --directory dist
```

## Production Direction

This prototype should follow the same production path as the picker dashboard:

- Validate receiving workflow, scope, and metrics with the receiving/warehouse owners.
- Compare the dashboard data needs against the production system's available receiving data.
- Define Laravel portal endpoints that return dashboard-ready JSON.
- Keep production credentials and upstream system calls server-side.
- Show loading, stale, empty, and error states before rollout.
