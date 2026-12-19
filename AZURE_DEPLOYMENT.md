# Deploying BlüPant to Azure (Zero Issues Checklist)

This project is a pure static Vite + React site with [`public/staticwebapp.config.json`](public/staticwebapp.config.json) pre-configured for **Azure Static Web Apps**. Your Google Apps Script Web App URL is already baked in as the default in [`src/config/submission.js`](src/config/submission.js), so submissions work immediately even if you set no environment variables in Azure.

---

## Option 1 (Recommended): Azure Static Web Apps (via GitHub)

1. Push this project folder to a GitHub repository.
2. Open the **Azure Portal** → **Create a resource** → **Static Web App**.
3. Choose your Subscription, Resource Group, Name (e.g., `blupant-survey`), Region, and Plan (**Free** works great).
4. Connect your GitHub repository and branch (`main`), then enter **Build Details**:
   - **Build Presets:** `React` (or `Custom`)
   - **App location:** `/`
   - **Api location:** *(leave blank — there is no backend)*
   - **Output location:** `dist`
5. Click **Review + Create** → **Create**.

Azure automatically runs `npm run build` and deploys `dist/` including `staticwebapp.config.json` (SPA fallback routing, caching headers, MIME types, and security headers).

> **Optional Environment Variable:** If you ever redeploy a new Google Apps Script URL later, set `VITE_GOOGLE_SCRIPT_URL` in your GitHub Actions workflow build `env:` (Vite reads it at build time).

---

## Option 2: Azure Static Web Apps CLI (Direct Upload from Local Machine)

```bash
npm ci
npm run build
npx @azure/static-web-apps-cli deploy ./dist --env production
```

---

## Option 3: Azure Storage Static Website

1. Run `npm run build`.
2. In your Azure Storage Account → **Static website** → Enable.
   - **Index document name:** `index.html`
   - **Error document path:** `index.html`
3. Upload everything **inside** the `dist/` folder into the `$web` container.

---

## Pre-Flight Checks Verified
- [x] `public/staticwebapp.config.json` included and copied to `dist/staticwebapp.config.json`
- [x] SPA fallback routing configured (`navigationFallback` + `404 → index.html`)
- [x] Strict Linux case-sensitivity verified for all imports & `/images/*` paths
- [x] `package-lock.json` present for deterministic `npm ci` builds on Azure
- [x] `"engines": { "node": ">=18.0.0" }` declared in `package.json`
- [x] Production `npm run build` succeeds cleanly with zero errors
