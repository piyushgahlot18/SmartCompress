# SmartCompress – Deployment Guide (Vercel)

## Prerequisites

- Node.js 18+
- A [Vercel](https://vercel.com) account (free)
- Git installed

---

## 1. Build Locally First (Optional Validation)

```bash
cd smartcompress
npm install
npm run build
```

This creates a `dist/` folder. Open `dist/index.html` in a browser to verify.

---

## 2. Deploy to Vercel via CLI

```bash
npm install -g vercel      # install Vercel CLI (once)
vercel login               # authenticate
vercel                     # follow the prompts → deploys to preview URL
vercel --prod              # promote to production
```

### Vercel will auto-detect Vite:
- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

---

## 3. Deploy via GitHub (Recommended)

1. Push this repo to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USER/smartcompress.git
   git push -u origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new) → **Import Git Repository**

3. Select your `smartcompress` repo → Vercel auto-detects Vite → click **Deploy**

4. Your site goes live at `https://smartcompress.vercel.app` (or custom domain)

---

## 4. Custom Domain

In Vercel Dashboard → Project → **Settings → Domains** → add your domain.

---

## Environment Variables

This project has **no environment variables** — all processing is browser-side.

---

## Project Structure

```
smartcompress/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx              # Entry point
│   ├── App.jsx               # Root component
│   ├── index.css             # Global styles + Tailwind
│   ├── components/
│   │   ├── Navbar.jsx        # Fixed navigation bar
│   │   ├── HeroSection.jsx   # Landing hero with CTA
│   │   ├── CompressionTool.jsx  # Main tool (upload → compress → download)
│   │   ├── UploadZone.jsx    # Drag-and-drop file uploader
│   │   ├── SizeSelector.jsx  # Preset + custom KB selector
│   │   ├── ProgressBar.jsx   # Animated progress indicator
│   │   ├── ResultsPanel.jsx  # Stats + before/after + download
│   │   ├── FeaturesSection.jsx  # Feature cards
│   │   └── Footer.jsx        # Footer with contact + "Built for Digital Heroes"
│   └── utils/
│       └── compression.js    # Binary-search compression algorithm
└── public/
```
