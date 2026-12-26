# tomaszjezak.github.io

Jekyll, with its own layouts and one stylesheet. A push to `main` publishes it (`.github/workflows/deploy.yml`).

- Text: `_pages/about.md`, `_projects/`, `_news/` (the timeline).
- Preview: `bundle install && bundle exec jekyll serve`.
- First screen: source in `sim/`, built into `assets/sim/`, which is committed. After a change: `cd sim && npm install && npm run build`.
- The map of the opening and of the way between two places: `sim/tools/america.py`; the places and their texts stand in `_data/journey.yml`.
- The still pictures for reduced motion and for links: `sim/tools/stills.mjs`, after a change of the look.
- Licences of what the simulation uses: `sim/CREDITS.txt`.
