# Product Context: Train vs Flight Cost Calculator

## Why This Exists

Compare total travel costs between night trains (Nightjet) and flights, accounting for the hidden hotel cost of daytime travel.

## Problems It Solves

1. **Hidden Costs**: Shows that daytime train + hotel can be more expensive than overnight train
2. **Nightjet Pricing**: Manual entry for Nightjet prices (no official API/scraping)
3. **Group Pricing**: Handles multiple travelers with individual calculations
4. **Quick Estimates**: Fast comparison for common European routes

## User Flow

1. Enter origin, destination, and travel date
2. Input Nightjet price manually (from oebb.at/nightjet.com)
3. Or use Quick Estimate for common routes
4. Compare three options side-by-side:
   - Nightjet (overnight train + saves hotel)
   - Day train + hotel
   - Flight + hotel

## Key UX Goals

- Simple form-based input
- Clear cost breakdown visualization
- Side-by-side comparison
- Integration hints for real APIs
