import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { trackMetaEvent, trackMetaPageView } from '../lib/metaPixel'

export default function MetaPixel() {
  const location = useLocation()

  useEffect(() => {
    trackMetaPageView(`${location.pathname}${location.search}`)
  }, [location.pathname, location.search])

  useEffect(() => {
    const handleContactClick = (event) => {
      const link = event.target.closest?.('a[href]')
      if (!link) return
      const href = link.getAttribute('href') || ''
      if (/^tel:/i.test(href) || /^https?:\/\/(?:www\.)?wa\.me\//i.test(href)) {
        trackMetaEvent('Contact')
      }
    }

    document.addEventListener('click', handleContactClick, true)
    return () => document.removeEventListener('click', handleContactClick, true)
  }, [])

  return null
}
