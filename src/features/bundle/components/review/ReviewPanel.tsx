import { Price } from '@/components/ui/Price'
import { getReviewGroups, getTotals } from '../../domain/selectors'
import { useBundleStore } from '../../store/useBundleStore'
import { ReviewLineItem } from './ReviewLineItem'
import { ReviewRow } from './ReviewRow'
import { ReviewSummary } from './ReviewSummary'

export function ReviewPanel() {
  const catalog = useBundleStore((state) => state.catalog)
  const quantities = useBundleStore((state) => state.quantities)
  const groups = getReviewGroups(catalog, quantities)
  const { shipping } = catalog

  return (
    <aside aria-labelledby="review-title" className="bg-panel pt-[15px] md:rounded-card">
      <p className="px-[15px] text-xs leading-none font-medium tracking-[1.6px] text-label uppercase">
        Review
      </p>

      <div className="space-y-2.5 px-5 pt-[25px] pb-[31px] xl:pr-[29px]">
        <header className="space-y-[5px] tracking-[0.6px]">
          <h2 id="review-title" className="text-[22px] leading-none font-semibold text-heading">
            Your security system
          </h2>
          <p className="text-sm leading-[1.3] font-medium text-heading/75">
            Review your personalized protection system designed to keep what matters most safe.
          </p>
        </header>

        {groups.map((group) => (
          <section key={group.id} className="space-y-2 border-t border-divider pt-[15px]">
            <h3 className="text-xs leading-4 tracking-[0.03em] text-category uppercase">
              {group.label}
            </h3>
            <ul className="space-y-3">
              {group.lines.map((line) => (
                <li key={line.key}>
                  <ReviewLineItem line={line} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="border-t border-divider pt-[15px]">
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

        <ReviewSummary {...getTotals(groups)} />
      </div>
    </aside>
  )
}
