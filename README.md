# Tony El-Asar UGC Portfolio

Static one-page portfolio site. No build step: Netlify serves the repo root.

- `index.html` page content
- `styles.css` layout and the color palette (see `Generated color palette layout.png`)
- `script.js` click-to-play video cards
- `thanks.html` page shown after the contact form is sent
- `assets/video` web-compressed 720p cuts (one version per ad concept)
- `assets/posters` video thumbnails
- `assets/img` photos

## Contact form
The form uses Netlify Forms. Submissions show up in Netlify under Site > Forms. Turn on email notifications there so messages reach Tony.

## Adding a new video
1. Compress it: `ffmpeg -i input.mp4 -vf scale=720:-2 -c:v libx264 -preset veryfast -crf 27 -maxrate 1300k -bufsize 2600k -c:a aac -b:a 96k -movflags +faststart assets/video/name.mp4`
2. Grab a poster: `ffmpeg -ss 2 -i input.mp4 -frames:v 1 -vf scale=540:-2 assets/posters/name.jpg`
3. Copy one of the `<article class="card">` blocks in `index.html` and update the paths and text.
