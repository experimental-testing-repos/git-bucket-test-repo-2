> **Experimental Testing Repository — Not for Production Use**
>
> - **Purpose:** Built strictly for testing open-source developer tools against realistic, messy live Git/GitHub data. Use at your own risk.
> - **100% Fictional:** All names, modules, data, and scenarios in this repository are fictional. Any resemblance to real persons, companies, or projects is purely coincidental.
> - **AI-Generated:** This repository (including its git history, code, and pull requests) was generated with AI assistance with intentionally varying levels of complexity and slop.
> - **Community Welcome:** Others are welcome to use this repository for testing or open issues/PRs suggesting improvements to the test cases.
> - **License:** Dual-licensed under **MIT OR Apache-2.0** at your option.

> **WARNING: SYNTHETIC testing / TEST FIXTURE**
>
> This repository is a synthetic, intentionally messy testing/test fixture created to test `git-bucket` / `gh-bucket` branch folding, conflict attribution, and bisection.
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

