# MehndiKit — Designs, Cones & Stain Timing, Planned Beautifully

A free, single-file web app for anyone planning mehndi (henna) for a wedding, festival or party. Pick a design, work out exactly how many cones and how much paste you need, time the application so the stain peaks on the day, and keep aftercare on track.

**Live:** https://abhiramunni.github.io/mehndikit/

## What it does

- **Design finder** — answer two questions (occasion + sitting time) and get a coverage recommendation: fingertips & dots, palm mandala + wrist, Arabic trail, or full bridal to the elbow.
- **Cone & paste calculator** — people, coverage, optional feet designs, artist count and cone price become: cones to buy/roll (20% spare included), cone cost, time per artist, and a homemade-paste shopping list (henna powder, lemon juice, sugar, eucalyptus oil, strong tea). A hand-zone diagram lights up for the chosen coverage, and a plain-language verdict warns when a sitting runs too long.
- **Motif library** — 12 motifs (paisley, mandala, lotus, peacock, dulhan figure, doli, kalash, Arabic trail, Arabic bracelet, jaali lattice, elephant, crescent) with style, difficulty, time and meaning. Filter by style and save favourites.
- **Stain timing planner** — enter the event date and get mix, apply, remove and darkest-colour dates, working backwards from the 24–48 hour peak.
- **Aftercare checklist** — 8 steps with progress, persisted on-device.
- **Mehndi log** — record each design and stain darkness (1–5), with count, average and darkest-yet stats.
- **Quiz** — 6 questions on henna facts and safety, best score saved.
- **Guides** — black-henna (PPD) warning, patch testing, paste mixing, warmth, storage and longevity.

## Hand-checked example

8 people, palm mandala (1 cone, 30 min each), 2 artists, ₹40 per cone:

- Cones: ceil(8 × 1 × 1.2) = **10**
- Cost: 10 × ₹40 = **₹400**
- Time: 8 × 30 ÷ 2 = **2 hours per artist**
- Homemade paste: **200 g** henna powder, **60 ml** lemon juice (about 2 lemons), **4 tsp** sugar, **20 ml** eucalyptus oil, about **480 ml** strong tea

## Tech

- One self-contained `index.html` — no backend, no signup, no build step.
- State (saved motifs, checklist, log, quiz best) lives in `localStorage` under `mehndikit_v1`. Nothing is uploaded.
- Warm editorial design: ivory paper, espresso ink, henna/terracotta/gold, Fraunces + Inter, cinematic mandala intro (tap to skip, quick on return), Ken Burns photography, scroll reveals.
- Two AI-generated photographs (`mehndikit-hero.webp`, `mehndikit-flatlay.webp`) with graceful fallbacks.

## Run locally

Open `index.html` in any modern browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Tests

`qa-test.js` is a headless jsdom suite (67 assertions) covering the calculator maths above, finder, motif filters/saving, timeline dates, aftercare, log CRUD + HTML escaping, quiz scoring, erase flow and zero uncaught errors:

```bash
node qa-test.js
```

## Safety note

Natural henna stains orange-brown to deep maroon and takes 24–48 hours to darken. Products promising instant jet-black colour may contain PPD, which can cause serious skin reactions. Always patch test.

## Licence

MIT — see `LICENSE`.
