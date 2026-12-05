# Wedding Gallery — Standalone Google Apps Script Setup

This standalone read-only Apps Script serves the `Gallery` tab (up to 8 photos) from your **Wedding Guest List** spreadsheet (`10ut37P9RY9JyoIdpRg2VLbSEottxHg2AusI9FSyTXXM`).

## Step 1 — Ensure the `Gallery` Tab Exists
In **Wedding Guest List**, create a tab named `Gallery` with headers in Row 1 (`display_order`, `description`, `image_file`) and up to 8 rows (`gallery-1.jpg` to `gallery-8.jpg`). You can import `gallery-template.csv` directly via **File → Import → Upload → Insert new sheet(s)** and rename the tab to `Gallery`.

## Step 2 — Create a New Apps Script Project
1. Open https://script.google.com signed into `eroncuartero@gmail.com` (spreadsheet owner) or an account with access to the sheet.
2. Click **New project** and rename it **Wedding Gallery API**.
3. Replace the contents of `Code.gs` with `Code.gs` from this folder and press **Save**.
4. *(Recommended)* Open **Project Settings** (gear icon) → enable **Show "appsscript.json" manifest file in editor** → return to **Editor**, open `appsscript.json`, and paste `appsscript.json` from this folder so OAuth is locked strictly to read-only spreadsheet access (`spreadsheets.readonly`).

## Step 3 — Authorize & Test
1. In the toolbar function dropdown, select **`authorizeAndTestGallery`**.
2. Click **Run**.
3. Click **Review permissions** → choose your Google account → **Advanced** → **Go to Wedding Gallery API (unsafe)** → **Allow**.
4. Confirm the **Execution log** prints: `Authorized! Loaded 8 gallery photo(s).`

## Step 4 — Deploy as a Web App
1. Click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** → choose **Web app**.
3. Set:
   - **Description**: `Wedding Gallery Read-Only API`
   - **Execute as**: **Me**
   - **Who has access**: **Anyone**
4. Click **Deploy** and copy the Web app URL ending in `/exec`.

## Step 5 — Connect to `index.html`
In `index.html`, find `GALLERY_API_URL` and paste your copied `/exec` URL:
```js
const GALLERY_API_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';
```
Upload your photos (`gallery-1.jpg` through `gallery-8.jpg`) into `assets/galleryphotos/`.
