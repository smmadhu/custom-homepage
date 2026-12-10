# Today — a quieter start page

A calm start page for your browser. Most new-tab pages open straight into a feed. This one shows the handful of things you actually planned to do today:

**Workout · Learn · Build · Tasks · Meditate · Diet**, plus a small security news rail on the side.

![Today start page: daily areas, reminders and the security news rail](docs/screenshot.png)

No accounts, no server, no analytics and no build step. The only network call is the security headlines rail. Everything else stays in your browser.

## Why?

Opening a new tab shouldn't mean scrolling through recommendations. The aim is simple: open the browser, see your plan for the day, check things off and get on with it.

## Features

- **Starter areas.** Workout, Learn, Build, Tasks, Meditate and Diet come with a few sample items. Add your own areas or delete the ones you don't need.
- **Daily checklist or task list.** For each area, choose whether checks reset every morning or stay until you clear them.
- **Reminders strip.** Short rules like "No sugar" or "Drink water" stay visible at the top. You can check them off, and they reset daily.
- **Items with links.** Each item can have a kind (video, read, tool, practice, meal, task or link), a multi-line description and up to 8 links with optional labels. Clicking the item's title opens its first link.
- **Fully editable.** Rename areas, and change their icons, colours and behaviour. Add, edit and delete items.
- **Intention for the day.** A one-line note under the greeting.
- **Deep links.** Opening `index.html#workout` jumps straight to that area.
- **Local-first.** Everything is saved in `localStorage`. You can export or import a JSON backup from Settings.

## Security news rail

The right-hand rail lists [BleepingComputer](https://www.bleepingcomputer.com/) headlines from the last 3 days, up to 80 items, newest first.

- **When it refreshes:** there are no timers and no background polling. It fetches only when the page opens or the tab comes back into focus, and at most once an hour. The ↻ button forces a refresh.
- **Offline:** the last successful fetch is cached in `localStorage` (`today.feed.v1`), so the rail still shows headlines if a fetch fails.
- **Why a proxy?** Browsers block pages from reading another site's RSS feed directly (CORS). The request goes through the public [rss2json](https://rss2json.com/) service, with [allorigins](https://allorigins.win/) as a fallback. Only the feed URL is sent, but like any web request, these services can see your IP address.
- **Safe rendering:** headlines are shown as plain text, and only `http(s)` links are accepted from the feed.
- **Change or remove it:** the `FEED` object near the bottom of `app.js` holds the feed URL, the 3-day window, the refresh interval and the item cap. To drop the rail completely, delete the `loadFeed(false)` call in `app.js` and the `<aside class="rail">` block in `index.html`.

## Run

Clone the repo and open `index.html` in a browser. There's nothing to install and no server needed.

```bash
git clone git@github.com:smmadhu/custom-homepage.git
cd custom-homepage
open index.html        # macOS; on other systems, open the file in a browser
```

## Set it as your homepage

Click the **?** button on the page to get this page's address and steps for your browser.

- **Chrome / Edge:** Settings → On startup → Open a specific page → add the address. For the Home button, turn it on under Appearance.
- **Firefox:** Settings → Home → Homepage → Custom URLs, then set New tabs → Homepage.
- **Safari:** Settings → General → Homepage, then set "New tabs open with" → Homepage.

Chrome doesn't let you replace the New Tab page from settings alone. For that, you need a new-tab redirect extension with access to file URLs turned on.

## Your data

- Data lives in the browser profile that opens the page. A different browser or profile starts fresh.
- Use **Settings → Export backup** before switching machines or clearing site data, and **Import** to restore it.
- The headline cache is stored separately and isn't included in the backup.
- Backups contain your own items and links. Keep `today-backup-*.json` files out of the repo.
- **Settings → Reset** brings back the starter areas and items.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page layout |
| `styles.css` | All styling |
| `app.js` | App logic, starter content and the news rail |
