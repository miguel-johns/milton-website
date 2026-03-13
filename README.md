# Milton AI Website

## Local Development

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Deploy to GitHub Pages

### Option A: Automatic (GitHub Actions) — Recommended

1. Create a new GitHub repo (e.g. `milton-site`)
2. Update `base` in `vite.config.js` to match your repo name:
   ```js
   base: '/milton-site/'   // ← your repo name here
   ```
3. Push the code to `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/milton-site.git
   git push -u origin main
   ```
4. In your GitHub repo, go to **Settings → Pages → Source** and select **GitHub Actions**
5. The workflow will build and deploy automatically on every push to `main`
6. Your site will be live at `https://YOUR_USERNAME.github.io/milton-site/`

### Option B: Manual (gh-pages branch)

```bash
npm install
npm run deploy
```

Then in GitHub repo **Settings → Pages → Source**, select `gh-pages` branch.
