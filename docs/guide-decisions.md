# Phuket, Your Way — product decisions

## Purpose

Help travellers **discover what Phuket offers first**, choose experiences that appeal to them, and optionally turn those choices into a practical day plan or an overall 3-, 5- or 7-day itinerary. The app is not a reconstruction of any single person's holiday.

## Agreed experience

1. **Explore comes first.** A rich catalogue is the default landing page. Visitors browse freely before having to decide trip dates or enter a hotel.
2. **Explore is organised three ways:** Things to Do, Food to Try and Things to Buy. Activities have useful categories, areas and weather suitability.
3. **Visitor chooses.** Saving an item does not schedule it. Adding an item to a day is a separate choice. No automatic pre-filled itinerary is shown.
4. **Two planning scales.** Visitors may plan a specific day or view and build their entire 3-, 5- or 7-day trip. Trip generation uses only their saved ideas and does not overwrite manual plans.
5. **Area optional.** A visitor may select their Phuket stay area. Hotel name is an optional reference. An explicit browser location action can estimate the nearest area **only when physically in Phuket**, without sending coordinates to a server. No Google Maps API key is required.
6. **Weather options, not a forecast.** Each day can display sunny or rainy suggestions. Outdoor excursions and boat trips require separate safety checks.
7. **Optional little joys matter.** Night markets, massages, snacks, cafés and shopping can be added without overloading a full-day tour.
8. **Opening days matter.** Night markets with known day-of-week patterns are checked against the selected trip dates and labelled as provisional.
9. **Lightweight sharing.** Visitors may print, copy or generate a shareable URL encoding their selected itinerary. This transmits no private diary, cash balance or exact location. There is no backend or analytics in this initial release.
10. **Old site stays recoverable, not linked.** The current public site has no reference to the previous family planner. Previous source is preserved in Git history and a dedicated backup branch.

## Technical guardrails

- Keep the public travel catalogue free of personal notes, old budgets, fixed payments, private expenses, diaries and photos.
- Use a new local storage key (`phuket-explore-first-v1`); never load or migrate private data from prior apps.
- Maps links are searches, not asserted route distances or journey times.
- Licensed Wikimedia Commons images may be suggested for cards and are labelled as references, not confirmed venue photos.
- Favour edits that simplify everyday use on mobile. Record future product changes here.

## Possible future improvements

- Optional hotel autocomplete via a properly restricted map provider
- Live weather from a weather API, explicitly marked as forecast
- Private, privacy-conscious analytics
- More precise area clustering and travel estimates
- Better editorial descriptions, verified photos and availability data
