(function () {
  function norm(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
  }

  function scorePost(post, query) {
    if (!query) return 1
    const q = norm(query).trim()
    if (!q) return 1
    const terms = q.split(/\s+/)
    const title = norm(post.title)
    const cat = norm(post.category)
    const tags = norm((post.tags || []).join(' '))
    const excerpt = norm(post.excerpt)
    let score = 0
    for (const t of terms) {
      if (title.includes(t)) score += 3
      if (tags.includes(t)) score += 2
      if (cat.includes(t)) score += 2
      if (excerpt.includes(t)) score += 1
    }
    return score
  }

  async function loadPosts() {
    const res = await fetch('./data/artigos.json')
    if (!res.ok) throw new Error('Falha ao carregar artigos.json')
    const all = await res.json()
    return all.filter((p) => p.status === 'published')
  }

  function renderArchive(posts, container) {
    if (!posts.length) {
      container.innerHTML = '<p style="color:#9e9e9e;">Nenhum artigo encontrado para essa busca.</p>'
      return
    }
    container.innerHTML = posts
      .map(
        (p) => `
      <div class="col">
        <div class="card card-blog">
          <div class="image-container blog-image">
            <img src="${p.cover_image}" alt="${p.title}">
          </div>
          <div class="blog-content">
            <div class="blog-meta-content-container">
              <div class="blog-meta-content">
                <i class="fa-solid fa-user blog-meta-icon"></i>
                <span class="blog-meta-title">Jeferson Amorim</span>
              </div>
              <div class="blog-meta-content">
                <i class="fa-solid fa-folder blog-meta-icon"></i>
                <span class="blog-meta-title">${p.category}</span>
              </div>
            </div>
            <a href="./artigo.html?slug=${encodeURIComponent(p.slug)}" class="blog-link">${p.title}</a>
            <p>${p.excerpt}</p>
          </div>
        </div>
      </div>`
      )
      .join('')
  }

  function injectJsonLd(post) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.published_at,
      author: { '@type': 'Person', name: 'Jeferson Amorim' },
    })
    document.head.appendChild(script)
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const archiveGrid = document.getElementById('blog-archive-grid')
    const searchInput = document.getElementById('blog-search-input')
    const articleRoot = document.getElementById('article-dynamic-root')

    if (!archiveGrid && !articleRoot) return

    try {
      const posts = await loadPosts()

      if (archiveGrid) {
        renderArchive(posts, archiveGrid)
        if (searchInput) {
          searchInput.addEventListener('input', () => {
            const q = searchInput.value
            const ranked = posts
              .map((p) => ({ p, s: scorePost(p, q) }))
              .filter((x) => x.s > 0)
              .sort((a, b) => b.s - a.s)
              .map((x) => x.p)
            renderArchive(ranked, archiveGrid)
          })
        }
      }

      if (articleRoot) {
        const params = new URLSearchParams(window.location.search)
        const slug = params.get('slug')
        const post = posts.find((p) => p.slug === slug) || posts[0]
        if (post) {
          document.title = `${post.title} — Jeferson Amorim`
          injectJsonLd(post)
          articleRoot.innerHTML = `
            <div class="sub-heading-container" style="margin-bottom: 14px;">
              <i class="fa-solid fa-circle-dot sub-heading-icon"></i>
              <span class="sub-heading">${post.category} · ${post.published_at}</span>
            </div>
            <h1 style="margin-bottom: 20px;">${post.title}</h1>
            <p style="font-size: 18px; color: #cfcfcf; margin-bottom: 24px;">${post.excerpt}</p>
            <div class="image-container" style="border-radius: 14px; overflow: hidden; margin-bottom: 28px;">
              <img src="${post.cover_image}" alt="${post.title}" style="width:100%; height:auto;">
            </div>
            <div style="display:flex; flex-direction:column; gap:16px;">
              ${post.content.map((para) => `<p>${para}</p>`).join('')}
            </div>
            <div style="margin-top: 32px; display:flex; flex-wrap:wrap; gap:10px;">
              ${(post.tags || []).map((t) => `<span class="portfolio-tag-title" style="padding:6px 12px; border:1px solid rgba(255,255,255,0.14); border-radius:999px; font-size:12px;">${t}</span>`).join('')}
            </div>
          `
        }
      }
    } catch (err) {
      console.error(err)
    }
  })
})()
