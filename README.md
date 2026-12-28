# tomaszjezak.github.io

Jekyll, with its own layouts and one stylesheet. A push to `main` publishes it (`.github/workflows/deploy.yml`).

- Text: `_pages/about.md`, `_projects/`, `_news/` (announcements).
- Preview: `bundle install && bundle exec jekyll serve`.
- First screen: source in `sim/`, built into `assets/sim/`, which is committed. After a change: `cd sim && npm install && npm run build`.
- Timeline: `_data/journey.yml`. The page scrolls normally; choose Drive the robot for WASD, arrows or touch. R resets; Esc or scrolling exits.
- Interaction check: `cd sim && node tools/check.mjs /absolute/path/to/playwright-project/package.json [site-url]` (requires `@playwright/test` and Chrome for Testing; set `CHROME_FOR_TESTING` to its executable if outside the Playwright cache).
- The still pictures for reduced motion and for links: `sim/tools/stills.mjs`, after a change of the look.
- Licences of what the simulation uses: `sim/CREDITS.txt`.
