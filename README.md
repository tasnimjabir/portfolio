# Tasnim Jabir — Portfolio

React + Vite + Three.js. No UI framework, two fonts (self-hosted), one accent colour.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build      # production build -> dist/
```

Deploy the `dist/` folder anywhere (Vercel, Netlify, GitHub Pages, cPanel). Paths are relative, so it also works from a sub-folder.

## Where to edit

| What | File |
|---|---|
| Name, links, email, Fiverr stats, photo path | `src/data/site.js` |
| Projects (Drive videos, covers, images) | `src/data/projects.js` |
| Fiverr reviews | `src/data/reviews.js` |
| Process steps, About text, Toolkit list | `src/components/Sections.jsx` |
| Colours, spacing, type | top of `src/styles.css` |

### Your photo
Put `tasnimjabir.jpg` in the `public/` folder. To use another name/path, change `photo` in `src/data/site.js`.
Until the file exists, a monogram placeholder is shown.

### Adding a Google Drive video to a project
1. In Drive, right-click the video → Share → **Anyone with the link · Viewer**.
2. Copy the link: `https://drive.google.com/file/d/1AbCdEf.../view` — the part between `/d/` and `/view` is the ID.
3. Paste it as `driveId: '1AbCdEf...'` in `src/data/projects.js`.

The card then uses the Drive thumbnail as its cover and the popup plays the video.
Optional: add a short muted clip to `public/work/` and set `preview: 'work/clip.mp4'` — it plays on hover.
Images can be paths (`'work/shot.jpg'`), URLs, or `{ drive: 'FILE_ID' }`.

## Performance notes
- Three.js is a separate chunk, loaded after the page has painted (idle callback).
- The 3D scene stops rendering when the hero is off-screen or the tab is hidden; pixel ratio capped at 1.75.
- Videos load only when a project is opened. Images are lazy.
- Custom cursor only on mouse/trackpad devices; `prefers-reduced-motion` is respected.
