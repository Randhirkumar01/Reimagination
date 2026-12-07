# InteractUp, Reimagined

A concept redesign of interactup.in built for the InteractUp Nexus National Hackathon (Round 1).
Plain HTML, CSS and JavaScript. No build step, no dependencies, no backend.

## Files

- `index.html`: page structure and content
- `style.css`: design tokens, light/dark themes, layout, components
- `script.js`: hero ripples, rotating headline, path builder, track tabs, network map, gallery and lightbox, join message builder, footer prompt timer, scroll progress

## Run locally

Open `index.html` in a browser, or run `npx serve .` in this folder.

## Deploy (GitHub Pages)

1. Create a public GitHub repository and upload these files to the root.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Your live link will be `https://<username>.github.io/<repo>/`.

Netlify Drop (app.netlify.com/drop) and Vercel also work by dragging in this folder.

## Notes

- Gallery tiles are generated SVG scene art. Swap in real event photos by replacing the `scene(...)` call in `script.js` with `<img>` tags.
- Community figures come from InteractUp's public materials; verify before launch.
- Built with AI assistance (Claude). Disclose this in your submission document.
