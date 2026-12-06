#!/usr/bin/env python3
"""Download the Commons audio into the project and replace streaming URLs with local files.

Run: python download_real_sounds.py
Requires a connection to Wikimedia Commons. No third-party libraries needed.
"""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import quote

FILES = {
    'lion': 'Lion_raring-sound1TamilNadu178.ogg',
    'elephant': 'Elephant_voice_-_trumpeting.ogg',
    'monkey': 'Pant-hoot_call_made_by_a_male_chimpanzee.ogg',
    'toucan': 'Keel-billed_toucan.ogg',
    'frog': 'Single_Frog_Croak.oga',
    'tiger': 'Tiger_sound_effect.wav',
    'snake': 'Rattlesnake.ogg',
    'owl': 'Strix_aluco_male.oga',
}
root = Path(__file__).resolve().parent
folder = root / "sounds" / "real"
folder.mkdir(parents=True, exist_ok=True)
for animal, filename in FILES.items():
    out = folder / filename
    if not out.exists():
        url = "https://commons.wikimedia.org/wiki/Special:Redirect/file/" + quote(filename)
        print("Downloading", animal, "...")
        req = Request(url, headers={"User-Agent": "StudentEducationalWebsite/1.0"})
        with urlopen(req, timeout=90) as response:
            data = response.read()
        if len(data) < 1000 or data[:1] == b"<":
            raise RuntimeError(f"Invalid download for {animal}")
        out.write_bytes(data)
    print("Saved", out)
source = root / "script.js"
text = source.read_text(encoding="utf-8")

# Replace the remote URL resolver with a local resolver for all eight animals.
start = text.index('const realSoundURL = (filename) =>')
end = text.index('\n\nconst grid = ', start)
text = text[:start] + "const realSoundURL = (filename) => `sounds/real/${encodeURIComponent(filename)}`;" + text[end:]
source.write_text(text, encoding="utf-8")
print("Finished. The site now uses local real animal audio files (including a real rattlesnake recording).")
