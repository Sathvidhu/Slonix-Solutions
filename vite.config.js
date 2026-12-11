import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import { routes, siteOrigin } from './src/routes.js'

function seoPages() {
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  function metadata(html, route) {
    const url = new URL(route.path, siteOrigin).href
    const title = escape(`Slonix Solutions | ${route.title}`)
    const description = escape(route.description)
    const image = new URL(route.image ?? '/images/generated/studio.webp', siteOrigin).href
    return html.replace('<!-- route-metadata -->', `<title>${title}</title>
    <meta name="description" content="${description}">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Slonix Solutions">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${image}">`)
  }

  return {
    name: 'slonix-seo-pages',
    transformIndexHtml(html, context) {
      if (context.bundle) return html
      const path = new URL(context.originalUrl ?? '/', siteOrigin).pathname
      return metadata(html, routes.find(route => route.path === path || route.path === `${path}/`) ?? routes[0])
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html']
        if (index?.type !== 'asset') return
        const template = String(index.source)
        index.source = metadata(template, routes[0])
        for (const route of routes.slice(1)) {
          this.emitFile({ type: 'asset', fileName: `${route.path.slice(1)}index.html`, source: metadata(template, route) })
        }
        const urls = routes.map(route => `  <url><loc>${siteOrigin}${route.path}</loc></url>`).join('\n')
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` })
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n` })
      },
    },
  }
}

export default defineConfig(({ mode }) => {
  const { WEB3FORMS_ACCESS_KEY } = loadEnv(mode, process.cwd(), 'WEB3FORMS_ACCESS_KEY')
  return {
    plugins: [react(), tailwindcss(), seoPages()],
    define: {
      'import.meta.env.WEB3FORMS_ACCESS_KEY': JSON.stringify(WEB3FORMS_ACCESS_KEY?.trim() ?? ''),
    },
  }
})
