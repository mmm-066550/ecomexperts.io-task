# Bundle Builder

A four-step bundle builder for a home security system, with a live review panel. Built with React, TypeScript, Tailwind CSS and Zustand.

## Run it

You need Node 22.12+ or 24+.

```
npm install
npm run dev
```

Then open the URL it prints. Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Type-checks and builds for production |
| `npm run preview` | Serves the production build |
| `npm test` | Runs the unit and component tests |
| `npm run test:e2e` | Runs the browser tests, on desktop and phone sizes. Needs Google Chrome |
| `npm run lint` | Runs the linter |

**Windows:** if the tests fail with "failed to find the current suite", your terminal path starts with a lowercase `c:`. Run `cd` to the project folder with a capital `C:` and try again. This is a Vitest issue.

## How it works

```
src/
  data/            bundle.json: every step, product, price and starting quantity
  features/bundle/
    domain/        business rules as plain functions, no React
    services/      loads the catalog, saves and restores the system
    store/         Zustand store
    components/    builder/ and review/
  components/ui/   shared stepper, price, badge, button and dialog
  lib/             money helpers
e2e/               browser tests
```

- **Quantities are the only source of truth.** They are stored per color, for example `{ "cam-v4:white": 1 }`. The cards, counts, review lines and totals are all calculated from them, so they can't get out of sync.
- **Prices are in cents**, to avoid rounding errors.
- **Saving happens only when "Save my system for later" is clicked.** It uses `localStorage`. Saved data is versioned and checked on load, and unusable data falls back to the default system.

## Please note: products we added

The design shows steps 2-4 closed, so it doesn't say what is inside them. To make every step work, we added products that are **not in the design**. Their names, prices, descriptions and icons are placeholders.

| Step | From the design | Added |
|---|---|---|
| 2. Plan | Cam Unlimited | Cam Plus, Cam Unlimited Pro |
| 3. Sensors | Motion Sensor, Sense Hub | Entry Sensor, Leak Sensor, Climate Sensor |
| 4. Protection | MicroSD Card | Sense Keypad, Outdoor Siren, Solar Panel |

The descriptions of the products from the design in these steps are ours too. To remove an added product, delete it from `src/data/bundle.json`.

## Decisions where the design or brief was unclear

- **Wyze Cam Pan v3 price.** Its card says $34.98 each, but the review panel charges $47.98 for two. We follow both, because the app should load looking exactly like the design. The review price is a separate `bundlePrice` field in the JSON. With the card price, the starting total would be $209.87 instead of $187.89.
- **Total.** As in the design, it includes the first month of the plan, and the $5.99 shipping price is not counted in the savings.
- **Monthly payment.** The design shows "$19.19/mo" for the starting total without a formula, so we scale it with the total.
- **Plans** use a Select button, because only one can be active.
- **The Sense Hub** is required, so its quantity is locked.
- **Color names in the review** appear only when two or more colors of a product are selected. The design shows no color for a single one.
- **Tablet (768-1279px).** The review panel goes below the steps, based on the stacked frame in the design. We kept two cards per row instead of five, to fit real tablets.

## Extras we added

These are not in the brief or the design. None of them changes how the app first loads, apart from the small dark mode button in the corner.

- **Dark mode**, off by default and remembered. Our own colors.
- **Animations** when steps open, review lines appear and the total changes. They are turned off for people who ask their device for reduced motion.
- **Start over**, which brings back the default system and deletes the saved one. It appears once something changes.
- **GitHub Actions**, which runs the linter, tests and build on every push to `main`.

## Differences from the design

- **Font.** Gilroy needs a license, so we bundled Urbanist, the closest free match we found. Gilroy is used if it is installed. Text widths differ slightly.
- **Minus button on Cam v4.** The design shows it disabled at 1. We keep it enabled, so the camera can be removed from its card.
- **Card spacing** is the same on every card. In the design it varies by a few pixels.
- **Phone.** Step 1 is open on load, as the brief asks. The phone design shows it closed.

## Known limits

- **Contrast.** Three text colors from the design are hard to read on light blue (contrast of 1.9 to 4.1, where the guideline is 4.5). We kept them to match the design. Dark mode doesn't have this problem.
- **Photos.** The card photo doesn't change with the color, because the design has no large photo for every color.
- **Checkout** shows a confirmation only, and all "Learn More" links go to the Wyze home page.
- **No backend.** The data is a local JSON file, loaded in `services/catalog.ts`.
