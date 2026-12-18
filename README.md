> **WARNING: SYNTHETIC DEMO / TEST FIXTURE**
>
> This repository is a synthetic, intentionally messy demo/test fixture created to test `git-bucket` / `gh-bucket` branch folding, conflict attribution, and bisection.
> **It is NOT for real production use.**
>
> Licensed under either of **MIT** or **Apache-2.0** at your option (see `LICENSE`).

# Copper Kettle Bistro Menu API

Quick-and-dirty TypeScript/JSON API for managing the fictional Copper Kettle Bistro menu, pricing, kitchen tickets, and daily specials.

## Structure
- `src/router.ts` - HTTP route dispatch (hand-rolled, TODO: replace with real framework)
- `src/pricing.ts` - Price & tax math
- `src/kitchen.ts` - Kitchen ticket queue helpers
- `src/prep_notes.ts` - Kitchen prep notes lookup
- `src/specials.ts` - Daily specials rotation
- `config/menu.json` - Static menu items & API config

## Notes
- No build step required for fixture testing; files are standalone TypeScript/JSON modules.
