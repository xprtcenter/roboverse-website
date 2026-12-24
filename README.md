# ROBOVERSE – Robotics & AI Workshop Website

A responsive React + Vite + Tailwind CSS website for the ROBOVERSE workshop. It includes a registration form and a Google Apps Script endpoint that saves submissions to Google Sheets.

## Run locally

Install Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Publish directly from GitHub (GitHub Pages)

This repository includes `.github/workflows/deploy.yml`. Every push to `main` automatically builds and publishes the website.

1. Create a new **public** GitHub repository, for example `roboverse-website`.
2. Upload all files and folders from this project to the repository root. Do not upload the outer ZIP folder itself.
3. Commit the files to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment → Source**, select **GitHub Actions**.
6. Open the **Actions** tab and wait for **Deploy ROBOVERSE website to GitHub Pages** to finish successfully.
7. Your website will be available at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

The Vite configuration automatically detects the GitHub repository name during the GitHub Actions build, so asset paths work on a project Pages URL. For local development it uses `/`.

## Connect Google Sheets registration

The frontend is already wired to the Apps Script endpoint. Complete this one-time setup to start collecting registrations:

1. Create a Google Sheet named `ROBOVERSE Workshop Registrations`.
2. Copy the spreadsheet ID from its URL (the text between `/d/` and `/edit`).
3. Open [Google Apps Script](https://script.google.com/) and create a project.
4. Copy `google-apps-script/Code.gs` into the Apps Script editor.
5. Replace `PASTE_YOUR_GOOGLE_SHEET_ID_HERE` with your spreadsheet ID.
6. Save, then select **Deploy → New deployment → Web app**.
7. Set **Execute as: Me** and **Who has access: Anyone**. Deploy and authorize it.
8. Copy the Web App URL ending in `/exec`.
9. In `src/App.jsx`, replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` in `CONFIG.googleScriptUrl` with the URL.
10. Commit and push the change to GitHub. GitHub Actions will redeploy the website.
11. Submit one test registration and confirm that it appears in the `Registrations` tab of your Google Sheet.

**Important:** The browser sends the form using `no-cors` because Apps Script web apps do not provide the CORS response headers needed for a normal browser fetch. The browser therefore cannot read the server response. The website can show that the request was dispatched, but this is not proof that the sheet write succeeded. Always test a sample registration and verify it in Google Sheets before sharing the live website. Do not put private credentials or the spreadsheet ID in frontend code; only the Apps Script Web App URL belongs in the frontend.

## Update workshop details

At the top of `src/App.jsx`, edit the `CONFIG` object:

- `date`: currently `To be announced`
- `venue`: currently `To be announced`
- `fees`: currently `To be announced`
- `phone`: currently `9999999999`
- `email`: currently `sampleemail@test.com`
- `googleScriptUrl`: your deployed Apps Script `/exec` URL

The current page is designed for students in Classes 6–12 and shows a 10 AM–4 PM workshop schedule. Update the schedule content in the `schedule` array if the final agenda changes.

## Registration fields

Student name, class, school, parent/guardian name, parent mobile, optional WhatsApp number and optional email. Apps Script creates a registration ID and timestamp and appends each registration to the `Registrations` sheet.

## Deploy to Hostinger instead

Run `npm install` and `npm run build`, then upload the **contents** of the `dist` folder to `public_html`. GitHub Pages deployment is already configured separately and does not require this manual step.
