/**
 * Lightweight client-side deterrence against casual right-click & DevTools shortcuts.
 * Note: browsers do not allow websites to completely lock DevTools from determined users,
 * so no sensitive keys or private data are ever stored in client code.
 */
export function initSiteProtection() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return

  // Disable right-click context menu
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault()
  })

  // Block common DevTools & view-source keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const key = (e.key || '').toLowerCase()
    const ctrlOrMeta = e.ctrlKey || e.metaKey

    if (
      key === 'f12' ||
      (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c', 'k'].includes(key)) ||
      (ctrlOrMeta && e.altKey && ['i', 'j', 'c', 'u'].includes(key)) ||
      (ctrlOrMeta && key === 'u')
    ) {
      e.preventDefault()
      e.stopPropagation()
      return false
    }
    return true
  })

  // Silence console methods in production builds and display a notice
  if (import.meta.env.PROD) {
    const noop = () => {}
    try {
      console.clear?.()
      console.log(
        '%cBlüPant — Protected Website',
        'color:#172B34;font-size:18px;font-weight:800;padding:4px 0;',
      )
      console.log(
        '%cUnauthorized inspection or scraping is not permitted.',
        'color:#5C6D75;font-size:12px;',
      )
      console.log = noop
      console.info = noop
      console.debug = noop
      console.warn = noop
    } catch {
      // Ignore environments where console properties are read-only
    }
  }
}
