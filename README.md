# Alexander Takele Mengesha · Portfolio

## Files

| File | What it is |
|---|---|
| `src/data.js` | All the content: profile, experience, projects, publications, teaching, awards, skills. Edit only this file to update the site. |
| `src/App.jsx` | The page sections (Nav, Hero, Experience, Projects, Research, Teaching, Education, Skills, Contact). |
| `src/styles.css` | Colours, layout, light and dark themes, phone layout. |
| `src/main.jsx` | Starts the app. |
| `index.html` | Page title and link-preview text. |
| `public/` | Photo, CV and project screenshots. |
| `.github/workflows/deploy.yml` | Publishes the site to GitHub Pages on every push to `main`. |

## Run on your computer

```
npm install
npm run dev
```

Open http://localhost:5173. Add `?view=academia` to the address to open the academic view.

## Publish (once)

1. Create a GitHub repository named exactly `alextakele.github.io`.
2. In this folder:
   ```
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/alextakele/alextakele.github.io.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source: GitHub Actions**.
4. After about 2 minutes the site is live at https://alextakele.github.io

## Update later

- New paper, project or job: add an entry in `src/data.js`.
- New CV: replace `public/Alexander_Takele_Mengesha_CV.pdf` (keep the same name).
- New screenshot: put it in `public/img/` and add it to the project's `images` list.
- Then `git add . && git commit -m "Update" && git push`. The site updates itself.
