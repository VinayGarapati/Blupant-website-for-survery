# Connect BlüPant Survey Responses to Google Sheets (`hr.blupant@gmail.com`)

This static website has **no backend server** required. It supports two ways to collect survey responses directly under **`hr.blupant@gmail.com`**:

---

## Option 1 (Recommended): Google Sheets + Instant Email Alerts

Every response submitted on the site is automatically saved to separate tabs in your Google Sheet (`Customers`, `Nurses`, `Physicians`, `Personal Assistants`, and `All Responses`) **and** emailed to `hr.blupant@gmail.com`.

### Setup Steps (takes ~2 minutes)

1. Sign in to Google using **`hr.blupant@gmail.com`**.
2. Create a new Google Sheet: open [https://sheets.new](https://sheets.new) and rename it to **`BLUPANT Survey Responses`**.
3. From the top menu, click **Extensions → Apps Script**.
4. Delete any existing code in `Code.gs` and paste the full contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
5. Click **Save** (`Ctrl+S`).
6. Click **Deploy → New deployment**:
   - Select type (gear icon): **Web app**
   - Description: `BLUPANT Survey Endpoint`
   - **Execute as**: `Me (hr.blupant@gmail.com)`
   - **Who has access**: `Anyone`
7. Click **Deploy**, authorize permissions for your Google account (`Advanced → Go to ...` if Google shows the unverified personal script notice), and copy the **Web app URL** (it ends in `/exec`).
8. Connect the URL to the website in either way:
   - **Option A (Recommended for hosting on Vercel / Netlify / Cloudflare Pages):** Add environment variable `VITE_GOOGLE_SCRIPT_URL` with the copied `/exec` URL.
   - **Option B (Local `.env` or direct edit):** Create a `.env` file from `.env.example` and paste your URL after `VITE_GOOGLE_SCRIPT_URL=`, then rebuild (`npm run build`).

> **Tip:** You can also test your Web App URL right in a browser tab — visiting it should display `{"status":"ok","service":"BLUPANT Survey Receiver","notifyEmail":"hr.blupant@gmail.com"}`.

---

## Option 2 (Built-in Fallback): Direct Email via FormSubmit

If `VITE_GOOGLE_SCRIPT_URL` is left blank, the survey automatically submits through **FormSubmit.co** directly to **`hr.blupant@gmail.com`**.

- On the **very first test submission**, check `hr.blupant@gmail.com` (including Spam/Promotions) and click the one-time **Activate Form** link from FormSubmit.
- After that, every submission arrives as a formatted table email in `hr.blupant@gmail.com`.

---

## Replacing Your Logos Anytime

The logos you uploaded are stored cleanly inside `public/images/`:
- `public/images/blupant-logo.png` — Horizontal wordmark (`BlüPant – NEVER GO IT ALONE`) used in the header & footer.
- `public/images/blu-mark-badge.png` — Compact circular `Blü` badge used for the browser favicon, hero floating emblem, and mission section.

Simply overwrite those files with updated versions of the same filename to swap logos site-wide.

---

## Run & Deploy Commands

```bash
npm install
npm run dev      # Local development server
npm run build    # Production static build in dist/
npm run preview  # Preview the production build locally
```

Deploy the `dist/` folder for free to **Netlify**, **Vercel**, **GitHub Pages**, or **Cloudflare Pages**.
