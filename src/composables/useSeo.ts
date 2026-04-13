import { watchEffect, onUnmounted } from 'vue'
import type { SeoOptions } from '@/types/seo'

export function useSeo(options: SeoOptions) {
  const originalTitle = document.title

  watchEffect(() => {
    document.title = `${options.title} — ASBAD`

    setMeta('description', options.description)
    setMeta('og:title', options.title, true)
    setMeta('og:description', options.description, true)
    setMeta('og:type', options.type ?? 'website', true)
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', options.title)
    setMeta('twitter:description', options.description)

    if (options.image) {
      setMeta('og:image', options.image, true)
      setMeta('twitter:image', options.image)
    }

    if (options.canonicalPath) {
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        document.head.appendChild(link)
      }
      link.setAttribute('href', `${window.location.origin}${options.canonicalPath}`)
    }
  })

  onUnmounted(() => {
    document.title = originalTitle
  })
}

function setMeta(name: string, content: string, isProperty = false) {
  const attr = isProperty ? 'property' : 'name'
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}
