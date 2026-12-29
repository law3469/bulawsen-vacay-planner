# A BuLawSen Kinda Vacay Planner

A mobile-friendly, multi-round family vacation planning website built for **GitHub Pages** with an optional **Google Sheets / Apps Script** backend.

## Features
- **4 Full-Bleed Atmospheric Themes** (switchable globally or per-round in Admin):
  - **Warm Coastal Postcard** (`assets/theme_coastal.jpg`)
  - **Modern Editorial** (`assets/theme_editorial.jpg`)
  - **Cozy National Park** (`assets/theme_camp.jpg`)
  - **Playful Scrapbook** (`assets/theme_scrapbook.jpg`)
- **Multi-Trip Support:** Switch between active and archived trips, and create new trips from Admin.
- **Round 1 — Brainstorm & 2027 Availability:**
  - Dream vibe text + **Ideal Trip Length slider (3–15 days)**
  - Lodging split into **Housing Styles** (multi-select), **Preferred Features** (multi-select), and optional write-in paragraph *(no budget fields)*
  - **Kid Idea Board (ages 3+)** tagged per kid under their parents' household
  - **Traditional single-month 2027 calendar** with `← / →` navigation, Good (green) / Conflict (red) / Clear brushes, and attached notes
- **Round 2 — Narrow Locations & Season Dates (Household Voting):**
  - Locked season + date window checkboxes
  - **2 votes per household** (each adult in a couple gets **1 private vote**, solo brother gets **2 votes**)
  - Supports **For (`+1`)**, **Double (`+2`)**, **Soft Veto (`−1`)**, and **Double Veto (`−2`)**
  - Blind voting while open, anonymous aggregate totals once revealed
- **Round 3 — Top 3 × 3 (Kids 8+ Equal 1:1 Vote):**
  - Individual location vote + multi-select checkboxes for preferred experiences
- **Round 4 — Final 2 Itineraries (Adults-Only):**
  - Side-by-side day-by-day itineraries with private adult voting + read-only view for kids 8+
- **Admin Control Center (PIN protected):**
  - Full **Families, Adults & Kids CRUD** (households, roles, avatars, nicknames)
  - Anyone can also click **Edit** in the top bar to change their own **avatar & nickname**
  - Per-round theme switcher, round open/reveal toggles, and a single-month `← / →` **2027 Availability Heatmap**

## Local Demo Mode
Open `index.html` over any static server (or GitHub Pages). Out of the box it saves to `localStorage`:
- **Family passcode:** `family2027`
- **Admin PIN:** `2027`

## 5-Minute Setup: GitHub Pages + Google Sheet Backend
1. **Create a GitHub repository** and push everything in this folder (`index.html`, `styles.css`, `app.js`, `config.js`, `assets/`, `apps-script/`).
2. In GitHub: **Settings → Pages → Deploy from a branch (`main` / root)**.
3. **Create a Google Sheet**, open **Extensions → Apps Script**, paste `apps-script/Code.gs`, and update `FAMILY_PASSCODE` / `ADMIN_PIN`.
4. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`).
5. Copy the Web App URL into `config.js` (`APPS_SCRIPT_URL`) — or paste it inside the site's **Admin → Google Apps Script Backend** panel.
