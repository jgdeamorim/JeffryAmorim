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

  function renderFeatured(post, container) {
    if (!container) return
    if (!post) {
      container.innerHTML = ''
      container.style.display = 'none'
      return
    }
    container.style.display = ''
    container.innerHTML = `
      <a href="./artigo.html?slug=${encodeURIComponent(post.slug)}" class="blog-featured-card">
        <div class="blog-featured-card__media">
          <img src="${post.cover_image}" alt="${post.title}">
        </div>
        <div class="blog-featured-card__body">
          <span class="blog-pill-badge">${post.category} · ${post.published_at}</span>
          <h2 class="blog-featured-card__title">${post.title}</h2>
          <p class="blog-featured-card__excerpt">${post.excerpt}</p>
          <span class="blog-featured-card__cta">Ler Artigo <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
        </div>
      </a>
    `
  }

  function renderArchive(posts, container) {
    if (!posts.length) {
      container.innerHTML = '<p style="color:#9e9e9e; grid-column: 1 / -1;">Nenhum artigo encontrado para essa busca.</p>'
      return
    }
    container.innerHTML = posts
      .map(
        (p) => `
      <a href="./artigo.html?slug=${encodeURIComponent(p.slug)}" class="artigo-ig-card">
        <img src="${p.cover_image}" alt="${p.title}" class="artigo-ig-card__img" loading="lazy">
        <div class="artigo-ig-card__overlay">
          <div class="artigo-ig-card__top">
            <span class="blog-pill-badge">${p.category}</span>
            <span class="artigo-ig-card__date">${p.published_at}</span>
          </div>
          <div class="artigo-ig-card__bottom">
            <h3 class="artigo-ig-card__title">${p.title}</h3>
            <p class="artigo-ig-card__excerpt">${p.excerpt}</p>
            <span class="artigo-ig-card__more">Ler artigo <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
          </div>
        </div>
      </a>`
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
    const featuredRoot = document.getElementById('blog-featured-post')
    const pillsRoot = document.getElementById('blog-category-pills')
    const searchInput = document.getElementById('blog-search-input')
    const articleRoot = document.getElementById('article-dynamic-root')

    if (!archiveGrid && !articleRoot) return

    try {
      const posts = await loadPosts()

      if (archiveGrid) {
        let activeCategory = 'Todos'
        const categories = ['Todos', ...Array.from(new Set(posts.map((p) => p.category)))]

        const updateView = () => {
          const q = searchInput ? searchInput.value : ''
          const filtered = posts
            .filter((p) => activeCategory === 'Todos' || p.category === activeCategory)
            .map((p) => ({ p, s: scorePost(p, q) }))
            .filter((x) => x.s > 0)
            .sort((a, b) => b.s - a.s)
            .map((x) => x.p)

          if (featuredRoot) {
            if (!q.trim() && activeCategory === 'Todos' && filtered.length > 1) {
              renderFeatured(filtered[0], featuredRoot)
              renderArchive(filtered.slice(1), archiveGrid)
            } else {
              renderFeatured(null, featuredRoot)
              renderArchive(filtered, archiveGrid)
            }
          } else {
            renderArchive(filtered, archiveGrid)
          }
        }

        if (pillsRoot) {
          pillsRoot.innerHTML = categories
            .map(
              (cat) =>
                `<button type="button" class="blog-filter-pill${cat === activeCategory ? ' is-active' : ''}" data-cat="${cat}">${cat}</button>`
            )
            .join('')
          pillsRoot.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-cat]')
            if (!btn) return
            activeCategory = btn.getAttribute('data-cat')
            pillsRoot.querySelectorAll('.blog-filter-pill').forEach((b) => b.classList.toggle('is-active', b === btn))
            updateView()
          })
        }

        if (searchInput) {
          searchInput.addEventListener('input', updateView)
        }

        updateView()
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
