# One Goal — Sports News & Analysis Platform
One Goal — Sports News & Analysis Platform · Category: Content website
> Project overview and scope; this repository contains documentation only, not implementation source code.

## Project summary
An Arabic sports content website that provides match summaries, club news, and analyses, hosted under the anasnet.com subdomain.

## Key highlights
- 30-50 original articles at minimum before launch, with daily content updates
- Page load time under 3 seconds, fully responsive, and secured with SSL on Cloudflare
- Compliant with AdSense, Adsterra, Monetag, and Zeydoo policies

## Role
Develop the Arabic sports news and content site and prepare the responsive publishing and performance experience.

## Technologies used
HTML/CSS/JS, Cloudflare Pages, SSL/HTTPS, SEO, AdSense

Details in [TECHSTACK.md](./TECHSTACK.md).

## Implementation (added)
The Astro site lives in `websites/` and is published at https://anas379110.github.io/One-Goal-Website/ .
- 30 evergreen articles (club histories, tournament finals, rules and tactics explainers). Each cites its Wikipedia source. Text was drafted by free AI models (Gemini family) from the fetched source text only, followed by an automated check that every number in the article appears in the source; sentences with unmatched numbers were removed. No live news or recent results.
- Category pages, client-side search, sitemap, privacy, terms, about and contact pages.
- Docker (nginx) with compose, and a CI workflow that runs tests, the build and a smoke test, then deploys to GitHub Pages.

## Roadmap (future development, not started)
- Daily news and match reports from verified sources.
- English edition and RSS feed.
- Ad slots after approval of the ad networks.
