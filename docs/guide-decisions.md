# Phuket guide: agreed product decisions

This document records the current direction from the `grill-with-docs` discussion. It is not a record of the original holiday as it happened.

## Purpose

Publish a simple, helpful Phuket itinerary example rather than ask visitors to learn a complex personal holiday planner. Visitors should be able to get a realistic suggestion quickly and flex it to their needs.

## Decisions

1. **Starting location:** the visitor selects a Phuket stay area. Hotel name is optional and may be used in a Google Maps search link, but does **not** automatically determine coordinates or travel times. An area is sufficient to build a guide.
2. **Trip duration:** offer 3, 5 or 7 days.
3. **Interests:** balanced is the default. Visitors may optionally choose family, food/markets, beaches, spa, culture or adventure.
4. **Daily structure:** one main experience, occasionally a full-day tour, with room for meals, rest and unplanned activities. Avoid rigid hour-by-hour scheduling and overloaded checklists.
5. **Weather:** always make sunny and rainy alternatives available. They are scenarios, **not** a real forecast. For boat excursions, wind, waves and the operator's safety decision are more important than rain alone.
6. **Optional extras:** night markets, massages and outdoor ideas may be added to any day, not imposed as mandatory stops. Market suggestions consider both approximate stay area and day of the week when the visitor supplies a start date. Show opening-day references, with a reminder to recheck.
7. **Maps:** use key-free Google Maps search URLs for places and massage searches in the initial version. Don't imply verified hotel geocoding or accurate journey-time estimates.
8. **Privacy:** the public guide is separate from the family's original planner and uses a different local browser storage key. No personal original holiday data, cash balance, diary or photos are exposed. No analytics or personal information collection in this first version.
9. **Sharing:** allow the visitor to copy or print the suggested itinerary. The guide should work as a static GitHub Pages site without accounts, keys or a backend.

## Future opportunities, not part of the initial version

- Optional hotel autocomplete/coordinate lookup with usage limits and safe key handling
- Actual route optimisation or time estimates using a mapping provider
- Curated photographs and more detailed place information
- Explicit opt-in analytics with a privacy notice and anonymous events
- Better personalised recommendations informed by user testing

## Important caveat

Market schedules, venue availability, prices and weather all change. Treat this guide as a starting point, not a guaranteed schedule.