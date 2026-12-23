const pixelId = (import.meta.env.VITE_META_PIXEL_ID || '').trim()
const initializedIds = new Set()
let lastPageView = ''

function getPixelId() {
  return /^\d+$/.test(pixelId) ? pixelId : ''
}

export function initializeMetaPixel() {
  const id = getPixelId()
  if (!id || typeof window === 'undefined') return false

  if (!window.fbq) {
    const fbq = function (...args) {
      if (fbq.callMethod) fbq.callMethod(...args)
      else fbq.queue.push(args)
    }
    fbq.queue = []
    fbq.loaded = true
    fbq.version = '2.0'
    window.fbq = fbq
    window._fbq = fbq

    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(script)
  }

  if (!initializedIds.has(id)) {
    window.fbq('init', id)
    initializedIds.add(id)
  }
  return true
}

export function trackMetaEvent(name) {
  if (initializeMetaPixel()) window.fbq('track', name)
}

export function trackMetaPageView(routeKey) {
  if (!getPixelId() || lastPageView === routeKey) return
  if (initializeMetaPixel()) {
    window.fbq('track', 'PageView')
    lastPageView = routeKey
  }
}
