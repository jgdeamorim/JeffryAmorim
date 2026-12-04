import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const PUBLIC_DIR = path.join(ROOT, 'public')
const INDEX_PATH = path.join(PUBLIC_DIR, 'index.html')

const indexHtml = readFileSync(INDEX_PATH, 'utf8')

const headerMatch = indexHtml.match(/<header class="site-header">[\s\S]*?<\/header>/)
const mobileMenuMatch = indexHtml.match(/<aside class="mobile-menu-layer">[\s\S]*?<\/aside>/)
const footerMatch = indexHtml.match(/<footer class="footer-redesign">[\s\S]*?<\/footer>/)

if (!headerMatch || !mobileMenuMatch || !footerMatch) {
  console.error('Could not locate canonical header, mobile-menu-layer, or footer in public/index.html')
  process.exit(1)
}

const canonicalHeader = headerMatch[0]
const canonicalMobileMenu = mobileMenuMatch[0]
const canonicalFooter = footerMatch[0]

// Canonical shared sections extracted from public/index.html, with fallback matchers
// so pages missing data-section="..." still get manifested and receive the attribute.
const sharedSections = [
  {
    name: 'expertise',
    targetMatchers: [/<section[^>]*data-section="expertise"[^>]*>[\s\S]*?<\/section>/],
  },
  {
    name: 'stats',
    targetMatchers: [/<section[^>]*data-section="stats"[^>]*>[\s\S]*?<\/section>/],
  },
  {
    name: 'portfolio',
    targetMatchers: [
      /<section[^>]*data-section="portfolio"[^>]*>[\s\S]*?<\/section>/,
      /<section class="section pt-0"[^>]*>(?:(?!<\/section>)[\s\S])*?portfolio-content-list-grid[\s\S]*?<\/section>/,
    ],
  },
  {
    name: 'about',
    targetMatchers: [/<section[^>]*data-section="about"[^>]*>[\s\S]*?<\/section>/],
  },
  {
    name: 'contact-cta',
    targetMatchers: [
      /<section[^>]*data-section="contact-cta"[^>]*>[\s\S]*?<\/section>/,
      /<section[^>]*class="[^"]*\bcontact-cta-banner\b[^"]*"[^>]*>[\s\S]*?<\/section>/,
    ],
  },
  {
    name: 'testimonials',
    targetMatchers: [
      /<section[^>]*data-section="testimonials"[^>]*>[\s\S]*?<\/section>/,
      /<section[^>]*class="[^"]*\btestimonial-banner\b[^"]*"[^>]*>[\s\S]*?<\/section>/,
    ],
  },
]

const canonicalSections = {}
for (const { name } of sharedSections) {
  const re = new RegExp(`<section[^>]*data-section="${name}"[^>]*>[\\s\\S]*?<\\/section>`)
  const m = indexHtml.match(re)
  if (m) canonicalSections[name] = m[0]
}

const EXCLUDED_FILES = new Set(['index.html', '404.html', 'em-breve.html', 'bio.html'])
const htmlFiles = readdirSync(PUBLIC_DIR)
  .filter((f) => f.endsWith('.html') && !EXCLUDED_FILES.has(f))
  .sort()

let updated = 0
for (const file of htmlFiles) {
  const fullPath = path.join(PUBLIC_DIR, file)
  const content = readFileSync(fullPath, 'utf8')
  let next = content
    .replace(
      /<meta name="viewport" content="width=device-width,\s*initial-scale=1\.0">/i,
      '<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">'
    )
    .replace(/<header class="site-header">[\s\S]*?<\/header>/, canonicalHeader)
    .replace(/<aside class="mobile-menu-layer">[\s\S]*?<\/aside>/, canonicalMobileMenu)
    .replace(/<footer[\s\S]*?<\/footer>/, canonicalFooter)

  if (!next.includes('agents-modal.css')) {
    next = next.replace('</head>', '    <link rel="stylesheet" href="./assets/css/agents-modal.css">\n</head>')
  }
  if (!next.includes('agents-demo.js')) {
    next = next.replace('</body>', '    <script src="./assets/js/agents-demo.js" defer></script>\n</body>')
  }

  for (const { name, targetMatchers } of sharedSections) {
    const block = canonicalSections[name]
    if (!block) continue
    for (const targetRe of targetMatchers) {
      if (targetRe.test(next)) {
        next = next.replace(targetRe, block)
        break
      }
    }
  }

  if (next !== content) {
    writeFileSync(fullPath, next, 'utf8')
    updated++
    console.log(`synced: public/${file}`)
  } else {
    console.log(`unchanged: public/${file}`)
  }
}

console.log(`Total synced: ${updated}/${htmlFiles.length} | Shared sections registered: ${Object.keys(canonicalSections).join(', ')}`)
