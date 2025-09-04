# Prashanth • Portfolio

A modern, animated portfolio built with **React + Vite + Tailwind + Framer Motion**.

## 🚀 Quick start (local)

```bash
# 1) Extract this folder, open a terminal here
npm install

# 2) Start dev server
npm run dev
# Open the printed Local URL (usually http://localhost:5173)
```

## ✍️ Update your info

Edit `src/data.js` — everything (name, links, skills, projects, experience, education, certifications) is here.

## 🌐 Deploy options

### A) GitHub Pages (recommended)
1. Create a new GitHub repo, e.g., `prashanth-portfolio` and push this project.
2. In `vite.config.js`, set:
   ```js
   base: '/prashanth-portfolio/'
   ```
3. Install and run build+deploy:
   ```bash
   npm run build
   npm run deploy
   ```
   This publishes the `dist/` folder to the `gh-pages` branch.
4. On GitHub → Settings → Pages → set Source = `gh-pages` branch.
5. Your site appears at: `https://<your-username>.github.io/prashanth-portfolio/`

### B) Netlify
1. Login to https://app.netlify.com and click **New site from Git**.
2. Select your repo. Build command: `npm run build`, Publish directory: `dist`.
3. Deploy. (Optional) Add a custom domain under **Domain settings**.

### C) Vercel
1. Go to https://vercel.com → **New Project** → import repo.
2. Framework preset: **Vite**. Build command: `npm run build`, Output dir: `dist`.
3. Deploy.

---

## 🔧 Tech
- React 18, Vite 5
- Tailwind CSS 3
- Framer Motion for animations
- lucide-react icons

