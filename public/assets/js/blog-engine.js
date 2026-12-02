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
          const allText = [
            ...(post.content || []),
            ...(post.section_paragraphs || []),
            ...(post.subheading_paragraphs || []),
            post.quote || '',
            post.closing_paragraph || ''
          ].join(' ')
          const readMins = Math.max(2, Math.round(allText.split(/\s+/).filter(Boolean).length / 160))
          const leadParagraphs = post.content || []
          const relatedPosts = posts.filter((p) => p.slug !== post.slug).slice(0, 3)
          const allCategories = Array.from(new Set(posts.map((p) => p.category)))
          const allTags = Array.from(new Set(posts.flatMap((p) => p.tags || [])))
          articleRoot.innerHTML = `
            <section class="section banner-inner-page">
              <div class="hero-container">
                <div class="banner-inner__page-layout">
                  <div class="banner-inner__page-title">
                    <div class="sub-heading-container">
                      <i class="fa-solid fa-circle-dot sub-heading-icon"></i>
                      <span class="sub-heading">${post.category}</span>
                    </div>
                    <h1>${post.title}</h1>
                  </div>
                  <div class="banner-inner__page-breadcrumb">
                    <nav class="breadcrumb">
                      <a href="./index.html" class="home-link">Início</a>
                      <span class="separator">/</span>
                      <a href="./artigos.html">Artigos</a>
                      <span class="separator">/</span>
                      <span>${post.category}</span>
                    </nav>
                  </div>
                </div>
              </div>
            </section>

            <section class="section pt-0">
              <div class="hero-container">
                <div class="single-post__page-layout">
                  <div class="image-container single-post__hero-image">
                    <img src="${post.cover_image}" alt="${post.title}">
                  </div>

                  <div class="single-post__content">
                    <div class="single-post__main-content">
                      <div class="single-post__header">
                        <div class="single-post__header-left">
                          <h2 class="single-post__heading heading-md">${post.title}</h2>
                          <ul class="single-post__meta-list">
                            <li class="single-post__meta-item">
                              <span class="single-post__meta-label">Data:</span>
                              <span class="single-post__meta-value">${post.published_at}</span>
                            </li>
                            <li class="single-post__meta-item">
                              <span class="single-post__meta-label">Autor:</span>
                              <span class="single-post__meta-value">${post.author || 'Jeferson Amorim'}</span>
                            </li>
                            <li class="single-post__meta-item">
                              <span class="single-post__meta-label">Tempo de leitura:</span>
                              <span class="single-post__meta-value">${readMins} min de leitura</span>
                            </li>
                            <li class="single-post__meta-item">
                              <span class="single-post__meta-label">Categoria:</span>
                              <span class="single-post__meta-value">${post.category}</span>
                            </li>
                          </ul>
                        </div>
                        <div class="single-post__header-right">
                          ${leadParagraphs.map((para) => `<p>${para}</p>`).join('')}
                        </div>
                      </div>

                      ${post.secondary_image ? `
                        <div class="image-container single-post__block-image">
                          <img src="${post.secondary_image}" alt="${post.section_heading || post.title}">
                        </div>
                      ` : ''}

                      <div class="single-post__block">
                        ${post.section_heading ? `<h3 class="single-post__block-heading">${post.section_heading}</h3>` : ''}
                        <div class="single-post__block-description">
                          ${(post.section_paragraphs || []).map((para) => `<p>${para}</p>`).join('')}
                          ${post.subheading ? `<h4 class="single-post__subheading-sm">${post.subheading}</h4>` : ''}
                          ${(post.subheading_paragraphs || []).map((para) => `<p>${para}</p>`).join('')}
                        </div>
                      </div>

                      ${post.quote ? `
                        <div class="single-post__quote">
                          <div class="single-post__quote-icon">
                            <i class="fa-solid fa-quote-left"></i>
                          </div>
                          <p class="single-post__quote-text">“ ${post.quote} ”</p>
                        </div>
                      ` : ''}

                      ${post.closing_paragraph ? `
                        <div class="single-post__block">
                          <div class="single-post__block-description">
                            <p>${post.closing_paragraph}</p>
                          </div>
                        </div>
                      ` : ''}

                      <div class="single-post__tags">
                        ${(post.tags || []).map((t) => `<div class="single-post__tag-item">${t}</div>`).join('')}
                      </div>
                    </div>

                    <aside class="single-post__sidebar">
                      <div class="single-post__sidebar-block">
                        <h4 class="single-post__sidebar-heading">Artigos Relacionados</h4>
                        <div class="divider"></div>
                        <div class="single-post__other-list">
                          ${relatedPosts.map((rp) => `
                            <div class="other-post__layout">
                              <div class="image-container other-post__image">
                                <img src="${rp.cover_image}" alt="${rp.title}">
                              </div>
                              <div class="other-post__body">
                                <span class="other-post__category">${rp.category}</span>
                                <a href="./artigo.html?slug=${rp.slug}" class="other-post__title">${rp.title}</a>
                              </div>
                            </div>
                          `).join('')}
                        </div>
                      </div>

                      <div class="single-post__sidebar-block">
                        <h4 class="single-post__sidebar-heading">Categorias</h4>
                        <div class="divider"></div>
                        <ul class="single-post__category-list">
                          ${allCategories.map((cat) => `
                            <li class="single-post__category-item">
                              <i class="fa-solid fa-circle-chevron-right"></i>
                              <a href="./artigos.html">${cat}</a>
                            </li>
                          `).join('')}
                        </ul>
                      </div>

                      <div class="single-post__sidebar-block w-100">
                        <h4 class="single-post__sidebar-heading">Tags</h4>
                        <div class="divider"></div>
                        <div class="single-post__tag-cloud">
                          ${allTags.map((t) => `<span class="single-post__tag-item">${t}</span>`).join('')}
                        </div>
                      </div>
                    </aside>
                  </div>
                </div>
              </div>
            </section>
          `
        }
      }
    } catch (err) {
      console.error(err)
    }
  })
})()
