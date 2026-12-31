// Temporary preview of the design tokens. Replaced once the real UI starts.
const swatches = [
  ['brand', 'bg-brand'],
  ['panel', 'bg-panel'],
  ['success', 'bg-success'],
  ['link', 'bg-link'],
  ['heading', 'bg-heading'],
  ['body', 'bg-body'],
  ['label', 'bg-label'],
  ['price', 'bg-price'],
  ['compare', 'bg-compare'],
  ['sale', 'bg-sale'],
  ['category', 'bg-category'],
  ['divider', 'bg-divider'],
  ['chip-border', 'bg-chip-border'],
  ['control', 'bg-control'],
  ['control-border', 'bg-control-border'],
  ['control-disabled', 'bg-control-disabled'],
]

export default function App() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-8">
      <h1 className="text-[22px] font-semibold tracking-[0.6px] text-heading">Bundle Builder</h1>

      <section className="rounded-card bg-panel p-5">
        <h2 className="text-[22px] font-semibold tracking-[0.6px] text-heading">
          Your security system
        </h2>
        <p className="text-sm font-medium tracking-[0.6px] text-heading/75">
          Review your personalized protection system.
        </p>
        <p className="mt-3 flex items-baseline gap-2">
          <s className="text-lg font-medium text-compare">$238.81</s>
          <strong className="text-2xl font-bold text-brand">$187.89</strong>
        </p>
        <p className="text-sm text-label italic underline">Save my system for later</p>
      </section>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {swatches.map(([name, background]) => (
          <li key={name} className="text-xs font-medium">
            <div className={`h-14 rounded-card border border-divider ${background}`} />
            {name}
          </li>
        ))}
      </ul>
    </main>
  )
}
