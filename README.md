# Phuket, Your Way

A discovery-first travel guide and lightweight itinerary builder for Phuket.

**[Explore Phuket, Your Way](https://fahadisheikh.github.io/phuket-holiday-planner/)**

## How it works

1. **Explore:** Browse beaches, islands, family activities, culture, viewpoints, night markets, food to try and things to buy. Search and filter by category, area or sunny/rainy suitability.
2. **Save ideas:** Pick the things that actually appeal to you. Nothing is scheduled automatically.
3. **Plan a day:** Choose your stay area and optionally a start date. Add your picks to any day, see indoor/outdoor alternatives and check market opening days.
4. **Build a trip:** Use saved ideas to assemble a flexible 3-, 5- or 7-day itinerary. Edit individual days, reorder stops, copy a plan or share it with a link.

## Privacy and technology

The public website is hosted on GitHub Pages with no login, analytics service, database or paid Maps API. It uses local browser storage for plans and favourites. The optional **Use my location** button only requests browser location permission after being clicked, then estimates the nearest Phuket area locally. Precise coordinates are not stored or transmitted by the app. Hotel names are optional reference text, not an automated hotel geocoding search.

Maps links open Google Maps searches. Weather switches show possible sunny/rainy scenarios, **not live forecasts**. Check business hours, market schedules and sea conditions before travelling.

## Project files

- `index.html`: public web app entry point
- `style.css`: responsive visual design
- `catalog.js`: curated public attraction, food and shopping suggestions
- `app.js`: search, favourites, day planner, trip builder and sharing
- `docs/guide-decisions.md`: product decisions and guardrails

An earlier version of this project is retained in Git history and the `backup-before-explore-first-2026-11-28` branch for recovery. It is not part of the public site's current user experience.
