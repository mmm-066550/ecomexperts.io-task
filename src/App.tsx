import { ThemeToggle } from './components/ThemeToggle'
import { BundlePage } from './features/bundle/components/BundlePage'
import { getCatalog } from './features/bundle/services/catalog'
import { BundleStoreProvider } from './features/bundle/store/BundleStoreProvider'

export default function App() {
  return (
    <BundleStoreProvider catalog={getCatalog()}>
      <ThemeToggle />
      <BundlePage />
    </BundleStoreProvider>
  )
}
