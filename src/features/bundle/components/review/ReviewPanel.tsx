import { Price } from '@/components/ui/Price'
import { getReviewGroups, getTotals } from '../../domain/selectors'
import { useBundleStore } from '../../store/useBundleStore'
import { ReviewLineItem } from './ReviewLineItem'
import { REVIEW_TITLE_ID } from './reviewIds'
import { ReviewRow } from './ReviewRow'
import { ReviewSummary } from './ReviewSummary'

export function ReviewPanel() {
  const catalog = useBundleStore((state) => state.catalog)
  const quantities = useBundleStore((state) => state.quantities)
  const groups = getReviewGroups(catalog, quantities)
  const { shipping } = catalog

  return (
    <aside aria-labelledby={REVIEW_TITLE_ID} className="bg-panel pt-[15px] md:rounded-card">
      <p className="px-[15px] text-[10px] leading-none font-medium tracking-[1.6px] text-label uppercase md:text-xs">
        Review
      </p>

      {/* Between the phone and desktop layouts, the summary sits beside the lines. */}
      <div className="grid items-start gap-2.5 px-5 pt-[25px] pb-[31px] md:max-xl:grid-cols-2 md:max-xl:gap-8 lg:max-xl:gap-[52px] lg:max-xl:px-10 xl:pr-[29px]">
        <div className="min-w-0 space-y-2.5">
          <header className="space-y-[5px] tracking-[0.6px]">
            <h2
              id={REVIEW_TITLE_ID}
              tabIndex={-1}
              className="text-[22px] leading-none font-semibold text-heading"
            >
              Your security system
            </h2>
            <p className="text-xs leading-[1.3] font-medium text-heading/75 md:text-sm">
              Review your personalized protection system designed to keep what matters most safe.
            </p>
          </header>

          {groups.map((group) => (
            <section key={group.id} className="space-y-2 border-t border-divider pt-3.5">
              <h3 className="text-xs leading-4 tracking-[0.03em] text-category uppercase">
                {group.label}
              </h3>
              {/* The design spaces sensors a little closer than cameras. */}
              <ul className={group.id === 'sensors' ? 'space-y-2' : 'space-y-3'}>
                {group.lines.map((line) => (
                  <li key={line.key} className="animate-reveal">
                    <ReviewLineItem line={line} />
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <div className="border-t border-divider pt-3.5">
            <ReviewRow
              image={shipping.icon}
              imageClassName="p-1.5"
              name={shipping.label}
              price={
                <Price
                  look="review"
                  price={shipping.price}
                  compareAtPrice={shipping.compareAtPrice}
                />
              }
            />
          </div>

        </div>

        <ReviewSummary {...getTotals(groups)} />
      </div>
    </aside>
  )
}
