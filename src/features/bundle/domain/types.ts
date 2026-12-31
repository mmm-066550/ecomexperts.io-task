/** All prices are whole cents, to avoid floating point rounding. */
export type Cents = number

export type StepId = 'cameras' | 'plan' | 'sensors' | 'protection'

/** Group headings in the review panel. They differ from steps: "protection" items are "accessories". */
export type CategoryId = 'cameras' | 'sensors' | 'accessories' | 'plan'

export interface Variant {
  id: string
  label: string
  /** Small image on the color chip. */
  swatch: string
  /** Image on the review line. */
  thumbnail: string
}

export interface Product {
  id: string
  category: CategoryId
  name: string
  description: string
  image: string
  badge?: string
  price: Cents
  compareAtPrice?: Cents
  /** Unit price inside the bundle, when it differs from the price on the card. */
  bundlePrice?: Cents
  bundleCompareAtPrice?: Cents
  billing?: 'monthly'
  /** Required products are always included and their quantity can't change. */
  required?: boolean
  variants?: Variant[]
}

export interface Step {
  id: StepId
  title: string
  icon: string
  /** "single" allows one product at a time (plans). "quantity" uses steppers. */
  selection: 'single' | 'quantity'
  products: Product[]
}

/** Quantities by line key: "productId", or "productId:variantId" when the product has variants. */
export type Quantities = Record<string, number>

export interface BundleCatalog {
  steps: Step[]
  categories: { id: CategoryId; label: string }[]
  shipping: { label: string; icon: string; price: Cents; compareAtPrice: Cents }
  /** Example payment from the design. Other totals are scaled from it. */
  financing: { exampleTotal: Cents; exampleMonthly: Cents }
  guarantee: { image: string; imageAlt: string; title: string; description: string }
  learnMoreUrl: string
  initialState: { openStepId: StepId; quantities: Quantities }
}
