import { useState } from 'react'

/** Also read by the script in index.html, which sets the theme before the first paint. */
const STORAGE_KEY = 'bundle-builder:theme'

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  function toggle() {
    const theme = isDark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setIsDark(!isDark)
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Storage is blocked. The theme still works until the page is closed.
    }
  }

  return (
    <button
      type="button"
      aria-label="Dark mode"
      aria-pressed={isDark}
      onClick={toggle}
      className="absolute top-2 right-1 grid size-8 cursor-pointer place-items-center rounded-full text-label transition hover:bg-accent/10 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent active:scale-90 md:right-3"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {isDark ? (
          <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" />
        ) : (
          <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z" />
        )}
      </svg>
    </button>
  )
}
