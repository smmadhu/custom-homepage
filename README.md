# Today — a quieter start page

A calm, local browser start page. Instead of opening a feed, it shows a small set of intentional areas and the things you actually meant to do:

**Workout · Learn · Build · Tasks · Meditate · Diet**

No accounts, no server, no analytics, no network calls.

## Features

- **Six areas**, each with its own items — links, notes, descriptions and a kind (video, read, tool, practice, meal, task, link)
- **Daily checklist vs. task list** — choose per area whether checks reset every morning or persist until cleared
- **Reminders strip** — always-visible rules such as “No sugar”, “Drink water”, “No fried food”; checkable and reset daily
- **Multiple links per item** — each with an optional label; the first opens when you click the item title
- **Descriptions** — multi-line notes shown in the area drawer
- **Fully editable** — add and remove areas; add, edit and delete items; rename areas, change icons, colours and behaviour
- **Local-first** — everything is stored in `localStorage`; export/import a JSON backup from Settings

## Run

Open `index.html` directly in a browser. There is no build step and no server required — the page loads `styles.css` and `app.js` from the same folder.

## Set as your homepage / start page

Use the **?** button in the page for the address and per-browser steps.

- **Chrome / Edge**: Settings → On startup → Open a specific page → add this address. For the Home button, enable it in Appearance.
- **Firefox**: Settings → Home → Homepage, and set New tabs → Homepage (native support).
- **Safari**: Settings → General → Homepage, and New tabs → Homepage.

Chrome cannot replace the New Tab page from settings alone; a new-tab redirect extension is required for that.

## Data

Data lives in the browser profile that opens the page. Use **Settings → Export backup** before switching machines or clearing site data. Import restores it.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Markup |
| `styles.css` | All styling |
| `app.js` | Application logic and defaults |

## Git

Repository: [smmadhu/custom-homepage](https://github.com/smmadhu/custom-homepage)

```bash
git clone git@github.com:smmadhu/custom-homepage.git
cd custom-homepage
open index.html
```
