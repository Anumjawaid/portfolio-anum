# Anum Jawaid — Site (Google Sheets–driven)

Your case studies live in a Google Sheet. This site reads that sheet on every deploy and
every 5 minutes after that (via Next.js ISR), so adding a project means editing a
spreadsheet row — nothing else.

## 1. Set up the Google Sheet

1. Create a new Google Sheet.
2. Import `sample-case-studies.csv` (included in this project) to start with your real,
   already-written case studies: File → Import → Upload → select the CSV →
   "Replace current sheet."
3. Keep the header row exactly as-is. Column reference:

   | Column     | Format                                   | Example                          |
   |------------|-------------------------------------------|-----------------------------------|
   | `id`       | unique slug, used in the URL              | `oikla-saas`                      |
   | `industry` | groups rows into tabs                     | `SaaS & Subscription`             |
   | `client`   | client/company name                       | `OIKLA`                           |
   | `title`    | case study headline                       | —                                  |
   | `platform` | e.g. Wix Velo, MERN                       | —                                  |
   | `challenge`| short label                               | `Split payments`                  |
   | `backend`  | short label                               | `Node + Firebase`                 |
   | `problem`  | one paragraph                             | —                                  |
   | `build`    | bullet points, separated by `\|`          | `Point one\|Point two\|Point three`|
   | `flow`     | flow-diagram steps, separated by `\|`     | `Step 1\|Step 2\|Step 3`          |
   | `stack`    | technologies, separated by `,`            | `Wix Velo,Firebase,Stripe`        |
   | `tags`     | comma-separated: `payment-gateway`, `rbac`, `firebase`, `api-integration`, `mern` — controls which hero chip links here | `firebase,payment-gateway` |
   | `images`   | public image URLs, separated by `\|`. Leave blank for a "screenshot coming soon" placeholder. | see step 4 below |
   | `order`    | number, lower shows first (optional)      | `1`                                |

4. **To add screenshots:** upload the image to Google Drive, right-click → Share →
   "Anyone with the link" → Viewer → Copy link. Convert the link to a direct-image URL:

   Drive share link looks like:
   `https://drive.google.com/file/d/FILE_ID/view?usp=sharing`

   Direct image URL (paste this into the `images` column):
   `https://drive.google.com/uc?export=view&id=FILE_ID`

   For more than one screenshot on a project, separate the URLs with `|` — they'll show
   as a swipeable carousel automatically.

5. **Make the sheet readable by the site:** top-right "Share" button → General access →
   change to "Anyone with the link" → Viewer. (This only exposes the case-study content
   you're already putting on a public website — nothing private.)

6. Copy the sheet's CSV export URL. From the sheet's address bar, take the ID between
   `/d/` and `/edit`, and the `gid` of the tab you're using (visible in the URL when
   that tab is open), then build:

   ```
   https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=csv&gid=YOUR_GID
   ```

## 2. Local setup

```bash
npm install
cp .env.local.example .env.local
# paste your real CSV URL into .env.local as SHEET_CSV_URL
npm run dev
```

Visit `http://localhost:3000`.

## 3. Deploy to your existing Vercel project

1. Push this project into your Vercel-connected GitHub repo (replace or merge as needed).
2. In Vercel: Project → Settings → Environment Variables → add
   `SHEET_CSV_URL` with your real CSV export URL (Production, Preview, and
   Development environments).
3. Redeploy. Your custom domain keeps working exactly as it does now — nothing about
   your domain setup changes.

## 4. Day-to-day use

- **Add a project:** add a row to the sheet with a new unique `id`. It gets its own
  page automatically at `/case-studies/your-id` — no redeploy needed, it appears within
  about 5 minutes (or instantly on first visit, then cached).
- **Edit a project:** edit the row. Same 5-minute propagation.
- **Reorder:** change the `order` numbers.
- **Add a new industry:** just type a new value in the `industry` column — a new tab
  appears automatically.

## 5. One-time things still in code (by design, not oversight)

A few things are intentionally kept as code, not spreadsheet rows, because they change
rarely and editing code for them is not a burden:

- `styles/theme.js` — your Calendly link, email address, and color palette.
- `components/Hero.jsx`, `StaticSections.jsx`, `StaticSections2.jsx` — hero copy,
  services list, testimonials, process steps. These are static brand content, not
  "projects," so they don't need spreadsheet management. Say the word if you'd rather
  move testimonials into a second sheet tab too — it's the same pattern, just more
  moving parts to maintain.

## Notes

- No API keys, no Google Cloud project, no OAuth — this deliberately avoids that
  complexity. The tradeoff: the sheet is publicly viewable by anyone with the exact
  link (not searchable/indexed, just link-accessible), which is fine for public
  case-study marketing content.
- If you ever want the sheet to be fully private, that requires the Google Sheets API
  with a service account key stored as a Vercel environment variable — a real but
  moderate complexity increase. Only worth it if the content itself becomes sensitive.
