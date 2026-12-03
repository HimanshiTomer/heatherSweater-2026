# Sweater gift

React + Vite app. A scroll story, a camera "try it on" above a misty blue heather sweater, and a photobooth carousel.

## Run
    npm install
    npm run dev        # local dev server
    npm run build      # static site in dist/ (host anywhere over HTTPS)

## Make it yours
- Story, letter and names: `src/data/content.js`
- Photos: drop jpg/png/webp files into `src/assets/photos/` (filename order, 4 per strip)

## Browser APIs used
MediaDevices (camera), Canvas (snapshots, PNG exports), Blob + object URLs (downloads),
IntersectionObserver (reveal), SVG filters (heather texture). The camera needs HTTPS or localhost.
