import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { weddingMetadata } from './src/data/weddingConfig'

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, '.', 'VITE_')
  const site = VITE_SITE_URL ? new URL(VITE_SITE_URL) : undefined

  return {
    plugins: [
      react(),
      tailwind(),
      {
        name: 'wedding-share-metadata',
        transformIndexHtml() {
          if (site && site.protocol !== 'https:' && site.protocol !== 'http:') {
            throw new Error('VITE_SITE_URL must be an HTTP or HTTPS URL.')
          }
          const { title, description, image, imageAlt } = weddingMetadata
          return [
            { tag: 'title', children: title },
            { tag: 'meta', attrs: { name: 'description', content: description } },
            { tag: 'meta', attrs: { property: 'og:title', content: title } },
            { tag: 'meta', attrs: { property: 'og:description', content: description } },
            { tag: 'meta', attrs: { property: 'og:image', content: site ? new URL(image, site).href : image } },
            { tag: 'meta', attrs: { property: 'og:image:alt', content: imageAlt } },
            ...(site ? [
              { tag: 'meta', attrs: { property: 'og:url', content: site.href } },
              { tag: 'link', attrs: { rel: 'canonical', href: site.href } },
            ] : []),
          ]
        },
      },
    ],
  }
})
