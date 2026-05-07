# Krabi Trip Planner 🌊

A personal trip planner for Jun 20–23, 2026 in Krabi, Thailand.

## Quick start (local dev)

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This generates a `dist/` folder you can deploy anywhere.

---

## Deploy to Vercel (recommended — 2 minutes, free)

**Option A — Drag & drop (easiest):**

1. Run `npm install && npm run build` to create the `dist/` folder
2. Go to https://vercel.com → sign up with GitHub/Google
3. On your dashboard, drag the entire `dist/` folder into the upload area
4. Done — Vercel gives you a URL like `krabi-trip-abc123.vercel.app`
5. Share that URL with your partner

**Option B — Connect a Git repo:**

1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import the repo — Vercel auto-detects Vite and deploys
4. Every push to `main` automatically redeploys

---

## Deploy to Netlify (alternative)

1. Run `npm install && npm run build`
2. Go to https://app.netlify.com/drop
3. Drag the `dist/` folder into the page
4. Done — get an instant URL

---

## Add to your phone home screen

Once deployed:

**iPhone (Safari):**
1. Open the URL in Safari
2. Tap the Share button (square with up-arrow)
3. Scroll down → "Add to Home Screen"
4. The app icon now lives on your home screen — opens fullscreen, behaves like a native app

**Android (Chrome):**
1. Open the URL in Chrome
2. Tap the three-dot menu → "Add to Home screen" or "Install app"
3. Confirm — icon appears on your home screen

---

## Persistence

Your check-offs (itinerary items, packed items) are saved in `localStorage`, so they persist across sessions and survive browser closes. They are scoped per-device — Jun's progress on his phone won't show on his partner's phone (or you can both share one device for the trip).

---

## Tech

- React 18
- Vite
- lucide-react icons
- Sora typeface (Google Fonts)
- No backend — everything is client-side
- Uses browser SpeechSynthesis API for Thai pronunciation (works best on iOS Safari and Android Chrome)
