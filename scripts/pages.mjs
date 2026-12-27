import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const { site, posts } = JSON.parse(readFileSync('content.json', 'utf8'))
const home = new URL((process.env.SITE_URL || 'https://fhuu0014.github.io/').replace(/\/?$/, '/'))
if (!['http:', 'https:'].includes(home.protocol)) throw new Error('Invalid SITE_URL')
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const name = escape(site.name || '随便写点')
const write = (path, content) => writeFileSync('dist/' + path, content)
const html = readFileSync('dist/index.html', 'utf8')
const canonical = url => '<link rel="canonical" href="' + url + '" />'
write('index.html', html.replace('</head>', () => canonical(escape(home.href)) + '</head>'))
const template = html
  .replace(/((?:src|href)=["'])\.\//g, '$1../../')
const root = '<div id="root"></div>'
if (!template.includes(root)) throw new Error('Missing React mount point')

const urls = [escape(home.href)]
const items = posts.map(post => {
  const { slug, sections, date } = post
  if (!/^[a-z0-9_-]+$/.test(slug)) throw new Error('Invalid slug: ' + slug)
  const path = `notes/${slug}/`
  const url = escape(new URL(path, home).href)
  if (urls.includes(url)) throw new Error('Duplicate slug: ' + slug)
  urls.push(url)
  const title = escape(post.title)
  const body = sections.map(section => `
    <section id="${escape(section.id)}"><h2>${escape(section.title)}</h2>
    ${section.paragraphs.map(p => `<p>${escape(p)}</p>`).join('')}</section>`).join('')
  const article = `<div id="root"><article style="max-width:42rem;margin:4em auto;padding:1rem;line-height:1.8">
    <a href="../../">${name}</a><h1>${title}</h1><time>${escape(date)}</time>
    <p>${escape(post.lead)}</p>${body}</article></div>`
  mkdirSync('dist/' + path, { recursive: true })
  write(path + 'index.html', template
    .replace(/<title>.*?<\/title>/s, () => `<title>${title} | ${name}</title>`)
    .replace('</head>', () => canonical(url) + '</head>')
    .replace(root, () => article))
  return `<item><title>${title}</title><link>${url}</link><guid>${url}</guid>
    <pubDate>${new Date(date).toUTCString()}</pubDate>
    <description>${escape(post.excerpt)}</description></item>`
})

const xml = '<?xml version="1.0" encoding="UTF-8"?>'
write('feed.xml', `${xml}
<rss version="2.0"><channel><title>${name}</title><link>${urls[0]}</link>
<description>${escape(site.description || '胡枫林的个人博客')}</description>
${items.join('\n')}</channel></rss>`)
write('sitemap.xml', `${xml}
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `<url><loc>${url}</loc></url>`).join('\n')}</urlset>`)
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${home.href}sitemap.xml\n`)
// Keep shared links and existing feed subscriptions working after the Pages move.
if (home.pathname === '/') {
  const legacy = 'hufenglin385-sketch.github.io/'
  for (const path of ['', ...posts.map(post => 'notes/' + post.slug + '/')]) {
    const target = '/' + path
    mkdirSync('dist/' + legacy + path, {recursive:true})
    write(legacy + path + 'index.html', `<!doctype html><html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name}</title>${canonical(escape(new URL(path, home).href))}
<script>location.replace('${target}' + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>
</head><body><a href="${target}">前往新地址</a></body></html>`)
  }
  write(legacy + 'feed.xml', readFileSync('dist/feed.xml'))
}
write('.nojekyll', '')
write('404.html', `<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>找不到页面 | ${name}</title>
<style>body{margin:0;background:#68d5d4;color:#101918;padding:14vh 9vw;font:18px Arial,"Microsoft YaHei",sans-serif}h1{font-size:clamp(96px,19vw,240px);letter-spacing:-.07em;margin:0}a{color:inherit;text-underline-offset:5px}</style></head>
<body><h1>404</h1><p>这个地址下没有页面。</p><a href="${escape(home.pathname)}">← 返回首页</a></body></html>`)
