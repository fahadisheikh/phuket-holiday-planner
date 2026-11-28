# Phuket, Your Way

A discovery-first travel guide and lightweight itinerary builder for Phuket.

**[Explore Phuket, Your Way](https://fahadisheikh.github.io/phuket-holiday-planner/)**

## How it works

1. **Explore:** Browse beaches, islands, family activities, culture, viewpoints, night markets, food to try and things to buy. Search and filter by category, area or sunny/rainy suitability.
2. **Save ideas:** Pick the things that actually appeal to you. Nothing is scheduled automatically.
3. **Plan a day:** Choose your stay area and optionally a start date. Add your picks to any day, see indoor/outdoor alternatives and check market opening days.
4. **Build a trip:** Use saved ideas to assemble a flexible 3-, 5- or 7-day itinerary. Edit individual days, reorder stops, copy a plan or share it with a link.

## Save and share a trip (without accounts)

- The app **autosaves locally in your browser**. Clearing browser data can remove this draft.
- On **My trip**, choose **Copy snapshot link** to generate a compact URL containing selected catalogue IDs, trip dates, stay area, day order and sunny/rainy choices. Bookmark or message this URL to view the itinerary on another device.
- The link is a **snapshot**, not a live shared document. After changing the itinerary, copy a **new** link.
- Shared links open in **preview mode**. Your existing browser-saved itinerary stays untouched unless you explicitly choose **Use as my trip**. You can also **Return to my saved trip**. Replacing an existing draft requires confirmation.
- Only stable numeric activity codes are transmitted in the URL's fragment (`#p=...`). The codebook is append-only so existing links do not change meaning when new ideas are added.
- No server, database, accounts, encryption or paid API is involved. These links are **not secret**: anyone with the link can view and edit their own copy. Avoid putting private information into trip choices.

The fragment is not sent in the HTTP request for the page. Sharing URLs between people still discloses the selected activities and travel dates to the recipients and to software that accesses the URL.

## Privacy and technology

The public website is hosted on GitHub Pages with no login, analytics service, database or paid Maps API. It uses local browser storage for plans and favourites. The optional **Use my location** button only requests browser location permission after being clicked, then estimates the nearest Phuket area locally. Precise coordinates are not stored or transmitted by the app. Hotel names are optional reference text, not an automated hotel geocoding search.

Maps links open Google Maps searches. Weather switches show possible sunny/rainy scenarios, **not live forecasts**. Check business hours, market schedules and sea conditions before travelling.

## Project files

- `index.html`: public web app entry point
- `style.css`: responsive visual design
- `catalog.js`: curated public attraction, food and shopping suggestions
- `share-codebook.js`: stable numeric codes for compact share URLs
- `app.js`: search, favourites, day planner, trip builder and sharing
- `docs/guide-decisions.md`: product decisions and guardrails

