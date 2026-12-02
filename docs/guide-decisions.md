# Phuket, Your Way — product decisions

## Purpose

Help travellers **discover what Phuket offers first**, choose experiences that appeal to them, and optionally turn those choices into a practical day plan or an overall 3-, 5- or 7-day itinerary. The app is not a reconstruction of any single person's holiday.

## Agreed experience

1. **Explore comes first.** A rich catalogue is the default landing page. Visitors browse freely before having to decide trip dates or enter a hotel.
2. **Explore is organised five ways:** Things to Do, Food & Drinks, 7-Eleven Must-Tries, Souvenirs and Holiday Essentials. Activities have useful categories, areas and weather suitability.
3. **Visitor chooses.** Saving an item does not schedule it. Adding an item to a day is a separate choice. No automatic pre-filled itinerary is shown.
4. **Two planning scales.** Visitors may plan a specific day or view and build their entire 3-, 5- or 7-day trip. Trip generation uses only their saved ideas and does not overwrite manual plans.
5. **Area optional.** A visitor may select their Phuket stay area. Hotel name is an optional reference. An explicit browser location action can estimate the nearest area **only when physically in Phuket**, without sending coordinates to a server. No Google Maps API key is required.
6. **Weather options, not a forecast.** Each day can display sunny or rainy suggestions. Outdoor excursions and boat trips require separate safety checks.
7. **Optional little joys matter.** Night markets, massages, snacks, cafés and shopping can be added without overloading a full-day tour.
8. **Opening days matter.** Night markets with known day-of-week patterns are checked against the selected trip dates and labelled as provisional.
9. **Stateless snapshot sharing.** Visitors may print, copy or generate a compact Base64url fragment (`#p=...`) containing only stable activity codes, stay area, trip dates, day order and weather preferences. No central storage, backend, authentication or editing tokens. Updates are separate snapshots, not live edits. Browser autosave remains local.
10. **Safe import.** Opening a shared itinerary uses an in-memory preview. The visitor's browser-saved trip is untouched until they deliberately adopt the shared trip, with confirmation if an existing draft would be overwritten.
11. **One public experience.** Visitors see only the discovery-first Phuket site, with no old itinerary links or irrelevant historical travel data.

## Technical guardrails

- Keep the public travel catalogue free of personal notes, old budgets, fixed payments, private expenses, diaries and photos.
- Use a standalone browser storage key (`phuket-explore-first-v1`); do not load historical private travel data.
- Keep `share-codebook.js` append-only. Never change existing numeric ID assignments. If a future incompatible format is required, use a new version byte and preserve previous decoders.
- Maps links are searches, not asserted route distances or journey times.
- Licensed Wikimedia Commons images may be suggested for cards and are labelled as references, not confirmed venue photos.
- Favour edits that simplify everyday use on mobile. Record future product changes here.

## Possible future improvements

- Optional hotel autocomplete via a properly restricted map provider
- Live weather from a weather API, explicitly marked as forecast
- Private, privacy-conscious analytics
- More precise area clustering and travel estimates
- Better editorial descriptions, verified photos and availability data

## Discovery and affiliate expansion
- guide-content.js supplies editorial descriptions, curated Commons image references, 7-Eleven discoveries and opt-in day templates. Unverified photos show placeholders. Product photos still need individual clearance.
- The 7-Eleven checklist is local and not shared. Existing IDs are preserved; new IDs append to the codebook.
- Templates add rather than replace a day; incompatible market days are omitted with a notice.
- affiliate.js is the configuration for public booking URLs. Add any provider with name, enabled:true, links:{"sheet-19":"https://...approved affiliate deep link..."} or a provider-approved urlTemplate with {query} and/or {id}. Exact links override templates. Do not store API secrets. HTTPS links are disclosed; providers are disabled until configured.
- Photos are lazy-loaded from Commons, no live search API or copied travel-provider photographs. Offline images are not guaranteed.

## Photo library workflow
Use the development-only `tools/photo-library.cjs` CLI or GitHub Actions Photo discovery. It reads the complete catalog, searches Commons and optionally Openverse, and creates an HTML review and JSON candidates list. No candidate can be published without an explicit review of source rights, attribution, relevance, caption and exact/illustrative status. Approved files are compressed to locally hosted WebP, with attribution and transformation notices in `photo-library.js`. No automated image search is performed by the public site. Existing remote photo references remain until audited or replaced. See `docs/photo-library.md`.
