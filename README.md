# Avtaar: Wear your avatar

A static prototype of a custom clothing designer. Tabs: Intro, Collection, Design studio, FAQ.
Features: single pieces and matching sets, 6 cloth textures, 16-colour palette plus custom colour,
front and back print, live 2D preview, drag-to-rotate 3D preview (three.js), price calculator with bulk and set discounts.

## Files
- `index.html` page structure and four tabs
- `css/style.css` styles
- `js/app.js` designer logic, 3D preview, pricing

## Publish on GitHub Pages
1. Create a new repository on GitHub and upload all files, keeping the folder layout.
2. Go to Settings > Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`, then Save.
3. Your site appears at `https://<your-username>.github.io/<repo-name>/` in about a minute.

No build step is needed. Three.js and fonts load from CDNs, so the page needs an internet connection.

## Next steps
Image upload, saved designs, real checkout and an admin page need a backend (for example Supabase). Use the Lovable prompt for the full app.
