# Deploy to a cPanel test server (dgstest.dj)

For testing on a real website. Production on the Djibouti Telecom server will use the deploy script (ADR-0005).

## Requirements

- cPanel with **Setup Node.js App**, Node.js **20.9 or newer** (24 preferred).
- On your computer: Linux x86_64, Node.js 24, `zip`.

## 1. Build the package (on your computer)

```bash
npm run package:cpanel
```

This installs dependencies, builds the site and creates **`dist/nicdj-cpanel.zip`** (about 15 MB). The zip holds a single `app/` folder with everything needed: no `npm install` on the server.

## 2. Upload (cPanel → File Manager)

1. Create the application root, e.g. `/home/<user>/nicdj` (**not** inside `public_html`).
2. Upload `nicdj-cpanel.zip` into it, then **Extract**. You should see `nicdj/app/server.js`.
3. Delete the zip.

## 3. Create the application (cPanel → Setup Node.js App → Create Application)

| Field | Value |
|---|---|
| Node.js version | 24, or the newest available (≥ 20.9) |
| Application mode | Production |
| Application root | `nicdj` |
| Application URL | `dgstest.dj` |
| Application startup file | `app/server.js` |
| Environment variables | `NODE_ENV` = `production`, `REGISTRY_PROVIDER` = `mock` |

Click **Create**, then **Start** / **Restart**. Do **not** click "Run NPM Install": the packages are already in `app/node_modules`.

Why `app/`: on CloudLinux servers the application root may not contain a `node_modules` folder, because cPanel manages that name itself.

## 4. Check

Open `https://dgstest.dj` → it redirects to `/fr`. Test a domain search, a WHOIS lookup (`example.dj`) and the registrar filter.

## Updating

1. `npm run package:cpanel` again.
2. File Manager: delete the old `nicdj/app` folder, upload and extract the new zip.
3. Setup Node.js App → **Restart**.

## Troubleshooting

| Problem | What to check |
|---|---|
| "Incomplete response" / 503 | The startup file must be `app/server.js`. Look at the app's log (`stderr.log` in the application root). |
| "node_modules … not allowed in application root" | The zip was extracted one level too high: `server.js` must be in `nicdj/app/`, not in `nicdj/`. |
| Pages work but no images | `app/public/` and `app/.next/static/` must exist: rebuild with the script. |
| Error about Node.js version | Choose Node.js 20.9 or newer in Setup Node.js App. |
