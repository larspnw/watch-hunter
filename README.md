# Watch Hunter Dashboard

Live dashboard for tracking luxury watches across multiple marketplaces.

🔗 **Live Site:** https://larspnw.github.io/watch-hunter/

## Tracked Watches

- Tudor Black Bay Chrono Panda
- Marathon GSAR Arctic 41mm

## Sites Monitored

- eBay
- Chrono24
- Reddit r/WatchExchange
- Watchfinder.com

## Features

- 📊 Real-time dashboard of active listings
- 💰 Price tracking and history
- 🔍 Filter by site, watch, or price
- 📱 Responsive design (mobile-friendly)
- ⏱️ Auto-refresh every 5 minutes

## How It Works

1. **Scanner** runs 4x daily (6am/12pm/6pm/12am PST)
2. Searches all sites for target watches
3. Stores findings in SQLite database
4. Generates `data.json` with latest listings
5. GitHub Pages serves static dashboard
6. Dashboard loads data.json and displays listings

## Data Updates

The dashboard updates automatically when:
- New scan completes (every 6 hours)
- `data.json` is pushed to this repo
- GitHub Pages rebuilds (1-2 minutes after push)

## Local Development

```bash
# Serve locally
python3 -m http.server 8000

# Open browser
open http://localhost:8000
```

## Tech Stack

- Pure HTML/CSS/JavaScript (no frameworks)
- GitHub Pages (hosting)
- JSON data file (no backend needed)

---

**Powered by:** OpenClaw Watch Hunter Skill
**Updated:** Every 6 hours
