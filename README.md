# WEB Homework 3 — Shahar Matalon

## Website
https://shahar7199.github.io/web-hw3-jungle/

## Project files
- index.html — page structure
- styles.css — responsive styling
- script.js — animal cards, mouse/keyboard events, audio playback, IntersectionObserver
- images/ — eight SVG illustrations
- sounds/jungle_ambience.wav — locally packaged background audio
- AUDIO_SOURCES.md — animal sound sources and rights

## Important before final submission
The eight animal calls in this version use approved external Wikimedia Commons recordings. They are NOT packaged in this ZIP yet. The course assignment requires them to be downloaded into the project. Run `python3 download_real_sounds.py` from this folder while online. The script downloads the eight files into `sounds/real/` and switches script.js to local paths. Confirm that all eight clips play, then re-zip the CONTENTS of this folder and upload them to your GitHub repository (including subfolders).

The SVG illustrations were created for this project rather than downloaded from the internet. To meet the instructor's image-source instruction literally, replace them with legitimately sourced downloaded images and update image paths in script.js.

## Autoplay limitation
Browsers may prevent automatic sound until user interaction. Click Music to enable the ambience.
