# BlüPant — Making Hospital Visits Easier

Static React + Tailwind CSS + Framer Motion survey website for **BLUPANT**, a non-clinical healthcare assistance platform designed to make hospital visits more convenient, accessible, and stress-free for patients and their families.

## Features
- Branded responsive landing page featuring the **BlüPant** identity and 7 core planned services
- Multi-role 3-step guided surveys for:
  - **Customers** (patients, caregivers & families)
  - **Nurses**
  - **Physicians**
  - **Personal Assistants**
- Scroll-driven depth zoom animations and a pinned telescopic zoom showcase (respects `prefers-reduced-motion`)
- Zero-backend submission connected directly to Google Sheets + email notifications at `hr.blupant@gmail.com` via Google Apps Script (`google-apps-script/Code.gs`)
- Ready for **Azure Static Web Apps** deployment (`public/staticwebapp.config.json`)

## Local Development

```bash
npm install
npm run dev      # Start dev server
npm run build    # Production build in dist/
npm run preview  # Preview dist/ locally
```

## Guides
- [GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md) — Connect survey responses to Google Sheets & email
- [AZURE_DEPLOYMENT.md](AZURE_DEPLOYMENT.md) — Deploy cleanly to Azure Static Web Apps
