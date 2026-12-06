# Shahar Matalon — Jungle Sound Safari (WEB Homework 3)

An interactive HTML/CSS/JavaScript animal soundboard with eight animal cards, keyboard controls (1–8), background ambience, sound stop button, mobile layout and IntersectionObserver entrance animation.

## Run
Open `index.html` in a browser. All site assets are local in `images/` and `sounds/`. To publish, upload the *contents* of this folder to the repository root and enable Settings → Pages → Deploy from a branch → main / (root).

## Browser audio note
Browsers frequently block autoplay with sound until a user clicks/taps a page. The JavaScript attempts to start the background ambience on page load, and the **Music** button starts it after a user gesture if autoplay was blocked.

## Asset note
The eight vector animal illustrations and the audio effects/ambient loop were generated locally for this project. The audio files are stylized synthesized animal sound effects rather than field recordings. The assignment requests downloaded imagery and animal recordings from the web; replace these files with downloaded, properly licensed recordings/images before submission if that exact sourcing requirement is graded. All filenames and website references are already prepared for drop-in replacement.

## Files
- `index.html`: semantic markup
- `styles.css`: desktop/tablet/mobile responsive styling
- `script.js`: dynamic card rendering, event handlers, audio, keyboard shortcuts, IntersectionObserver
- `images/`: eight animal SVG illustrations
- `sounds/`: eight sound effects plus one background ambience WAV
