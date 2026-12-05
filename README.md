# Cammino Celeste · What the Road Remembers

A bilingual, map-led preview of a seven-day walk through Friuli Venezia Giulia. Follow the recorded route, read the field notes, and try short fictional encounters tied to places along the way.

## Run locally

```sh
python3 -m http.server --directory docs 8000
```

Open http://localhost:8000/. The preview is static and uses relative paths so it can run at a GitHub Pages project URL. Publish `main` from `/docs` under repository Settings → Pages.

## Edit content

- `docs/assets/content.js` holds bilingual chapter summaries, photo captions, site links and fictional encounters.
- `docs/assets/route.json` holds seven simplified day traces and elevation samples. Run `python3 scripts/prepare_route.py /path/to/original.gpx docs/assets/route.json` to regenerate it.
- The photographs are credited to Erxi Yu. The travelogue and official route resources are linked from the preview. The supplied guidebook translation informed the place selection and comes from an earlier edition.

The traces come from the author's personal recording, including detours and shortcuts. The source GPX, including point timestamps, stays out of the published site. Refer to the official itinerary for route planning. The text encounters are original preview scenes inspired by the three existing SillyTavern cards. Future character-card adaptations can draw on the same places and encounter choices.
