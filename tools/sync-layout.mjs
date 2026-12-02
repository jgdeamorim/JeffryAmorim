import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const PUBLIC_DIR = path.join(ROOT, 'public')
const INDEX_PATH = path.join(PUBLIC_DIR, 'index.html')

const indexHtml = readFileSync(INDEX_PATH, 'utf8')

const headerMatch = indexHtml.match(/<header class="site-header">[\s\S]*?<\/header>/)
const footerMatch = indexHtml.match(/<footer class="footer-redesign">[\s\S]*?<\/footer>/)

if (!headerMatch || !footerMatch) {
  console.error('Could not locate canonical <header class="site-header"> or <footer class="footer-redesign"> in public/index.html')
  process.exit(1)
}

const canonicalHeader = headerMatch[0]
const canonicalFooter = footerMatch[0]

// Extract canonical shared sections by data-section attribute
const sharedSectionNames = ['expertise', 'stats', 'about', 'contact-cta', 'testimonials']
const canonicalSections = {}
for (const name of sharedSectionNames) {
  const re = new RegExp(`<section[^>]*data-section="${name}"[^>]*>[\\s\\S]*?<\\/section>`)
  const m = indexHtml.match(re)
  if (m) canonicalSections[name] = m[0]
}

const htmlFiles = readdirSync(PUBLIC_DIR)
  .filter((f) => f.endsWith('.html') && f !== 'index.html' && f !== '404.html' && f !== 'em-breve.html')
  .sort()

let updated = 0
for (const file of htmlFiles) {
  const fullPath = path.join(PUBLIC_DIR, file)
  const content = readFileSync(fullPath, 'utf8')
  let next = content
    .replace(/<header class="site-header">[\s\S]*?<\/header>/, canonicalHeader)
    .replace(/<footer[\s\S]*?<\/footer>/, canonicalFooter)

  for (const [name, block] of Object.entries(canonicalSections)) {
    const targetRe = new RegExp(`<section[^>]*data-section="${name}"[^>]*>[\\s\\S]*?<\\/section>`)
    if (targetRe.test(next)) {
      next = next.replace(targetRe, block)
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
