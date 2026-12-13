# Ember & Cardamom — restaurant website (React + Vite)

Fictional demo brand. Replace all details in `src/data/` before using for a real client.

## Run locally (VS Code)
```bash
npm install
npm run dev        # opens http://localhost:5173
npm run build      # production build in /dist
```
Requires Node 18+.

## Add real dish photos
See `public/images/README.md` for the exact file names. Save photos there; no code change needed.
Free licensed sources: Unsplash, Pexels, Pixabay (check each licence) — or the client's own photography.

## Edit content
- `src/data/settings.js` — name, phone, email, address, hours, WhatsApp number, booking times
- `src/data/menu.js` — dishes, prices, offers, reviews, gallery captions
- `src/styles.css` — colours are CSS variables at the top (`--gold` is the cardamom-green accent)
- `src/services/booking.js` — connect a real booking API here

## Push to GitHub
```bash
git init && git add . && git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<you>/ember-cardamom.git
git push -u origin main
```

## Deploy (pick one)
- **Vercel / Netlify (easiest):** import the GitHub repo. Build command `npm run build`, output directory `dist`.
- **GitHub Pages:** repo Settings → Pages → Source: **GitHub Actions**. The included workflow deploys on every push to `main`.
