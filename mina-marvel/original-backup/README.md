# MARVOLTI — Your Little Universe

A responsive, Arabic-first romantic website starter made with plain HTML, CSS and JavaScript.

## Run it
1. Extract the ZIP.
2. Open the `MARVOLTI-WORLD` folder in VS Code.
3. Install/use the **Live Server** extension.
4. Right-click `index.html` → **Open with Live Server**.

No build step or npm install is required.

## Page-to-page scrolling
The experience is one long journey divided into full-screen chapters. Scrolling naturally moves to the next chapter using CSS scroll snapping. Each chapter also has a clear “continue” link at the bottom. On mobile, swipe up to continue.

## Add your photos
Copy your photos into `assets/photos/` and name them:
- `photo-01.jpg`
- `photo-02.jpg`
- `photo-03.jpg`
- `photo-04.jpg`

To add more, update `photoFiles` in `app.js` and add matching placeholder cards in `index.html`.

## Add your voice recording
Record your message and save/export it as MP3 named:
`marvolti-message.mp3`

Place it in `assets/audio/`. The audio player is in the voice chapter. Browsers require a user action before audio can play.

## Personalize the content
Edit:
- Story dates and memory text in `index.html`
- Letter messages in the `letters` object in `app.js`
- Final message in `index.html`
- Colors and visual style in `style.css`

## Before sharing
- Replace all example text with your own words.
- Use only photos and audio you have permission to share.
- Test on a phone and laptop.
- If you publish it, use HTTPS hosting.
