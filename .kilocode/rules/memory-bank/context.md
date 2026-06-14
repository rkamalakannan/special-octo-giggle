# Active Context: Train vs Flight Cost Calculator

## Current State

**Status**: ✅ Basic implementation complete

The app compares travel costs between night trains (Nightjet), day trains + hotel, and flights.

## Recently Completed

- [x] Main comparison page with travel form
- [x] Traveler management (add/remove/age)
- [x] Nightjet manual price entry
- [x] Quick estimate for common routes
- [x] Cost breakdown calculation
- [x] API route for pricing data

## Current Structure

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Main calculator UI |
| `src/app/api/pricing/route.ts` | Pricing API (mock/estimulate) |

## Integration Notes

- **Nightjet**: No official API - manual entry required (oebb.at, nightjet.com)
- **Flights**: Integrate Skyscanner/Amadeus APIs via `/api/pricing`
- **Trains**: Integrate Trainline/Eurostar APIs via `/api/pricing`

## Session History

| Date | Changes |
|------|---------|
| 2026-06-14 | Initial train/flight cost calculator
