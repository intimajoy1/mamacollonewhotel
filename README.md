# TUKO MAMA COLLO – Christmas gift page

Vite + React + Tailwind. Mobile-first, no autoplay, no third-party audio.

## Run
```
npm install
npm run dev      # local preview
npm run build    # outputs dist/ (deploy anywhere; paths are relative)
```

## Where your files go
| What | Path |
|---|---|
| The song | `public/music/tuko-mama-collo.mp3` (player activates automatically; downloads as `Tuko-Mama-Collo.mp3`) |
| Social preview (1200×630 JPG) | `public/images/mama-collo-og.jpg` |
| Food photos | `public/images/...` then swap the emoji blocks in `src/App.jsx` (see comment in the Food + Memory section) |

Until the MP3 exists, visitors see "The song is getting ready... 🎵".

## Before printing the QR code
In `index.html`, change the `og:image` and `twitter:image` values to absolute URLs (e.g. `https://your-domain/mama-collo/images/mama-collo-og.jpg`). WhatsApp previews need absolute URLs.
Keep MP3 under ~5 MB for fast loading on mobile data.
