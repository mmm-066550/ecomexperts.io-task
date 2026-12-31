# Bundle Builder: Plan and Progress

- **Brief:** https://ecomexperts-io.notion.site/Frontend-Take-Home-Bundle-Builder-3809ca8db0d78021b013da55f3f99acc
- **Design:** https://www.figma.com/design/JYf61etQVqeseX7oY5alGz/Frontend-Test-Figma?node-id=68-8088

**Status:** ready to submit. We work in small steps and review after each one.
**Next step:** push to a public GitHub repo. The backend bonus is optional.

Legend: `[ ]` to do, `[x]` done, `[!]` blocked

## Decisions

| Topic | Decision |
|---|---|
| Stack | Vite, React, TypeScript |
| Styling | Tailwind, with design colors, fonts and radii as theme tokens |
| State | Zustand, without auto-persist |
| Data | Local JSON file; backend may come later |
| Steps 2-4 | Fully working, with realistic products |
| Live demo | Skipped for now |
| Git | Commits, GitHub repo and pushing are handled by the repo owner |

## Architecture

```
src/
  data/            bundle.json
  features/bundle/
    domain/        types, pricing, selectors (pure functions, tested)
    services/      catalog loading, localStorage save/restore
    store/         Zustand store
    components/    builder/ and review/
  components/ui/   QuantityStepper, Price, Badge, Button
```

- The UI reads from the store; the store uses the domain logic.
- Domain code never imports React.
- Quantities are stored per variant, e.g. `{ "cam-v4:red": 2 }`.
- Counters, review lines and totals are calculated from quantities, never stored.
- Prices are stored in cents.

## Behavior rules

From the brief:

- Step 1 is open on load. "Next" opens the following step.
- Each variant has its own quantity. The card stepper edits the selected variant.
- Every variant with a quantity above 0 gets its own review line.
- "N selected" counts distinct products, so Red and Blue of one camera count as 1.
- Card and review steppers stay in sync.
- "Save my system for later" saves on click and restores on return.

Our defaults (can change):

- One step is open at a time. Clicking the open header closes it.
- Only one plan can be active. Plans use a Select button instead of a stepper.
- A color is highlighted once it is picked or added. Until then, plus adds the first color.
- The Sense Hub (Required) is fixed at 1. The design shows both of its buttons disabled.
- Setting a review line to 0 removes it.
- Changes made after the last save are lost on reload.
- Invalid or outdated saved data falls back to the default setup.
- Checkout shows a simple confirmation.

## Design findings

### Cameras (step 1)

| Product | Variants | Compare-at | Price | Badge | Starting quantity |
|---|---|---|---|---|---|
| Wyze Cam v4 | White, Grey, Black | $35.98 | $27.98 | Save 22% | 1 (White) |
| Wyze Cam Pan v3 | White, Black | $39.98 | $34.98 | Save 12% | 2 (White) |
| Wyze Cam Floodlight v2 | White, Black | $89.98 | $69.98 | Save 22% | 0 |
| Wyze Duo Cam Doorbell | none | none | $69.98 | none | 0 |
| Wyze Battery Cam Pro | White, Black | none | $89.98 | none | 0 |

### Review panel on load

| Line | Quantity | Compare-at | Price |
|---|---|---|---|
| Wyze Cam v4 | 1 | $35.98 | $27.98 |
| Wyze Cam Pan v3 | 2 | $57.98 | $47.98 |
| Wyze Sense Motion Sensor | 2 | $59.98 | $59.98 |
| Wyze Sense Hub (Required) | 1 | $29.92 | FREE |
| Wyze MicroSD Card (256GB) | 2 | $41.96 | $41.96 |
| Cam Unlimited plan | 1 | $12.99/mo | $9.99/mo |
| **Total** | | **$238.81** | **$187.89** |

- These lines add up exactly to the design's total and its $50.92 savings.
- The total includes the first month of the plan. The $5.99 shipping compare-at price is not counted.

### Layouts

- **Two-column, 1440px:** main desktop target, as the brief describes.
- **Stacked, 1440px:** review panel below the builder. We use it as the guide for tablet widths (768-1279px), but keep our two-per-row cards.
- **Phone, 390px:** adds a "Let's get started!" heading and shows counts on collapsed steps.

### Styles

- Font: Gilroy (Regular, Medium, SemiBold and possibly more)
- Purple `#4E2FD2`, text `#1F1F1F` and `#0B0D10`, muted `#575757`, card compare-at red `#D8392B`
- Active chip: border `#0AA288`. Cards: 10px radius, 2px purple border when selected.

### Images

- Files are in `public/images`: product photos, color chips, icons and the guarantee badge.
- Cam v4 and Pan v3 only have small 48px images for each color. The card keeps its main photo when the color changes, and the review line shows the color's own image.
- There are no images for products outside the design, so those use icons we drew in the style of the step icons.

### Products we added (steps 2-4)

The design only shows these steps closed. Their descriptions, and everything about the added products, are ours. Mention this in the README.

| Step | From the design | Added |
|---|---|---|
| 2. Plan | Cam Unlimited | Cam Plus, Cam Unlimited Pro |
| 3. Sensors | Motion Sensor, Sense Hub | Entry Sensor, Leak Sensor, Climate Sensor |
| 4. Protection | MicroSD Card | Sense Keypad, Outdoor Siren, Solar Panel |

### Where the design is inconsistent

| Issue | What we do |
|---|---|
| Pan v3 costs $34.98 on its card, but 2 cost $47.98 in the review | Follow the design (see Resolved questions) |
| Phone design has step 1 closed | Open it, as the brief requires |
| Stacked design's button says "Next: Choose your sensors" on step 1 | Use the real next step, "Choose your plan" |
| Cam v4 card shows minus disabled at quantity 1 | Keep it enabled, so the camera can be removed |
| Review lines don't show the color | Show it only when 2 or more colors of a product are selected |
| "$19.19/mo" has no formula | Scale it with the total, starting from $19.19 |

## Phases

### 0. Design review
- [x] Read the brief
- [x] Agree on stack and architecture
- [x] Get access to the Figma file
- [x] List exact products, variants, prices and starting quantities
- [x] Check that the design's prices add up to its displayed total
- [x] Note the layouts, fonts and main colors
- [x] Agree on the two open questions

### 1. Setup
- [x] Create the Vite project with TypeScript, Tailwind and Vitest
- [x] Add theme tokens and fonts
- [x] Export images and icons from Figma

### 2. Data and logic
- [x] Define types and `bundle.json`, with data tests
- [x] Write pricing and selectors, with tests
- [x] Build the Zustand store, with tests

### 3. Builder
- [x] Shared UI: stepper, price, badge, button
- [x] Accordion and step headers
- [x] Product card with variant selector
- [x] Steps 1-4 rendered from data

### 4. Review panel
- [x] Grouped lines with synced steppers
- [x] Shipping, guarantee, financing, total and savings
- [x] Checkout confirmation

### 5. Save and restore
- [x] Versioned localStorage save on click
- [x] Restore and validate on load, with tests

### 6. Responsive and polish
- [x] Match the desktop design (19 measured elements are within 1.2px vertically at 1440px)
- [x] Tablet and phone layouts (no overflow from 320px to 1280px, all steps)
- [x] Keyboard and screen reader support

### 7. Delivery
- [x] README: run instructions, decisions, tradeoffs, anything unfinished
  - Must mention: we added extra products to steps 2-4 that are not in the design, with made-up prices, descriptions and icons.
  - Mention: three text colors from the design have low contrast (1.9 to 4.1, the guideline is 4.5). We kept them to match the design.
  - Mention: on Windows, tests fail if the terminal path starts with a lowercase `c:`. Fix: `cd` to the folder with a capital `C:`.
- [x] Install, build and run from a clean copy (repeat with a real clone after pushing)
- [x] Final check against every requirement in the brief

### 8. Extras
- [x] Smaller images (2 MB to under 250 KB)
- [x] Shared money helpers, so UI components don't depend on the feature
- [x] Browser tests and GitHub Actions
- [x] Start over button
- [x] Dark mode and animations

### Bonus (later)
- [ ] Small API serving the bundle JSON

## Resolved questions

1. **Pan v3 price:** follow the design, because the brief says the app must load exactly like it. The JSON gets a separate bundle price for the review panel ($23.99 each, compare-at $28.99). Explain this in the README.
2. **Gilroy font:** no licensed files, so we use Urbanist, with Gilroy first in the font stack. Of six free fonts compared, it was the best overall match: text widths within 3% on average, similar weight, and a real italic. Explain this in the README.
