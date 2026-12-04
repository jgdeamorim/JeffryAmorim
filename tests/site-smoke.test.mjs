import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'public');
const html = await readFile(path.join(site, 'index.html'), 'utf8');
const mainCss = await readFile(path.join(site, 'assets/css/main.css'), 'utf8');
const responsiveCss = await readFile(path.join(site, 'assets/css/responsive.css'), 'utf8');
const navScript = await readFile(path.join(site, 'assets/js/script.js'), 'utf8');
const publicEntries = await readdir(site);

test('the root page uses Jeferson’s identity and intended Pages domain', () => {
  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /<title>Jeferson Amorim — Web Design &amp; Desenvolvimento<\/title>/);
  assert.match(html, /jeffryamorim\.pages\.dev\//);
  assert.match(html, /hero-name">Jeferson Amorim/);
  assert.match(html, /src="\.\/assets\/brand\/jeferson-amorim\.svg"/);
  assert.match(html, /href="\.\/assets\/brand\/jeferson-mark\.svg"/);
  assert.doesNotMatch(html, /Maxel-Logo|Maxel-Favicon/);
});

test('the reference site was copied into the Pages output as the user requested', async () => {
  for (const page of ['sobre.html', 'servicos.html', 'servico-detalhe.html', 'cases.html', 'case-detalhe.html', 'contato.html', 'perguntas-frequentes.html']) {
    await access(path.join(site, page));
  }
  await access(path.join(site, 'assets/css/main.css'));
  await access(path.join(site, 'assets/css/responsive.css'));
  await access(path.join(site, 'assets/js/script.js'));
  assert.ok(publicEntries.includes('index.html'));
});

test('personal portrait is the hero image and the accent matches the reference', async () => {
  assert.match(mainCss, /url\('\.\.\/images\/hero-jeferson\.webp'\)/);
  assert.match(html, /hero-jeferson\.webp/);
  assert.match(mainCss, /--accent-color\s*:\s*#00FFC2/i);
  await access(path.join(site, 'assets/images/hero-jeferson.webp'));
  await access(path.join(site, 'assets/images/hero-jeferson.png'));
  await access(path.join(site, 'assets/brand/jeferson-amorim.svg'));
});

test('local resources used by the copied HTML pages resolve from the Pages output', async () => {
  const pages = (await readdir(site)).filter((name) => name.endsWith('.html'));
  assert.ok(pages.length >= 15, `expected the complete reference page set; found ${pages.length}`);
  for (const name of pages) {
    const pagePath = path.join(site, name);
    const source = await readFile(pagePath, 'utf8');
    for (const [, reference] of source.matchAll(/\b(?:src|href)="((?:\.\/|\.\.\/)?assets\/[^"#?]+)"/g)) {
      const resource = path.resolve(path.dirname(pagePath), reference);
      assert.doesNotReject(access(resource), `missing ${reference} referenced by ${name}`);
    }
  }
});

test('desktop and mobile navigation use the requested Portuguese labels and destinations', async () => {
  const pages = (await readdir(site)).filter((name) => name.endsWith('.html') && !['404.html', 'em-breve.html', 'bio.html'].includes(name));
  const servicePage = await readFile(path.join(site, 'servicos.html'), 'utf8');
  const serviceIds = new Set([...servicePage.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const requiredServicePages = [
    'servico-sites-landing-pages.html',
    'servico-lojas-virtuais.html',
    'servico-ui-ux-design-systems.html',
    'servico-seo-aeo-geo-gmb.html',
    'servico-sistemas-full-stack-saas.html',
    'servico-automacao-erp-crm-nfe.html',
    'servico-apis-cloud-edge.html',
    'servico-busca-dados-inteligentes.html',
    'servico-agentes-ia.html',
    'servico-hiper-automacao.html',
    'servico-conteudo-redes-sociais.html',
    'servico-trafego-pago-ads-marketplaces.html',
  ];

  for (const name of pages) {
    const source = await readFile(path.join(site, name), 'utf8');
    const header = source.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
    const mobileMenu = source.match(/id="mobile-services-menu"[\s\S]*?<\/ul>/)?.[0] ?? '';
    assert.ok(header, `missing header in ${name}`);
    assert.ok(mobileMenu, `missing mobile-services-menu in ${name}`);
    assert.match(header, /aria-label="Navegação principal"/);
    assert.match(header, />Sobre mim<\/a>/);
    assert.match(header, />Cases<\/a>/);
    assert.doesNotMatch(header.replace(/<!--[\s\S]*?-->/g, ''), />Artigos<\/a>/);
    assert.match(header, />Lançar Projeto<\/span>/);
    assert.match(header, /Testar Agentes[\s\S]*?agents-sparkles/);
    assert.match(source, /aria-label="Navegação móvel" aria-hidden="true" inert/);
    assert.match(source, /aria-controls="mobile-navigation" aria-expanded="false"/);
    assert.doesNotMatch(header, />Home<\/a>/);
    assert.doesNotMatch(header, />\s*Pages\s*</);
    assert.doesNotMatch(header, />Start a Project/);
    for (const slug of requiredServicePages) {
      assert.match(header, new RegExp(slug), `missing desktop service ${slug} in ${name}`);
      assert.match(mobileMenu, new RegExp(slug), `missing mobile service ${slug} in ${name}`);
    }
  }
  for (const id of ['desenvolvimento-web', 'lojas-virtuais', 'automacao-erp', 'agentes-ia', 'hiper-automacao']) {
    assert.ok(serviceIds.has(id), `missing target #${id} in service.html`);
  }
  assert.match(mainCss, /\.agents-sparkles/);
  assert.match(mainCss, /\.site-header \.navbar-nav \.nav-link[\s\S]*?min-height:\s*48px/);
  assert.match(responsiveCss, /max-width:\s*991\.98px[\s\S]*?\.mobile-menu-layer \.sidebar/);
  assert.match(navScript, /aria-expanded/);
  assert.match(navScript, /event\.key === "Escape"/);
  assert.match(navScript, /sidebar\.inert = true/);
});

test('home hero uses the approved rotating headline, copy, and social row', () => {
  assert.match(html, /aria-label="Build Digital Futures — inteligência, adaptação, evolução e agora\."/);
  assert.match(html, /data-hero-word aria-hidden="true">Digital</);
  assert.match(html, /data-hero-finale aria-hidden="true">Futures</);
  assert.match(html, /Inove\. Desenvolva\. Tenha sucesso\. Rapidamente\./);
  assert.match(html, /Transforme suas ideias em soluções web de ponta\. Desenvolvimento Web e Automações de alto desempenho, personalizados para o seu negócio\./);
  assert.match(html, /href="https:\/\/wa\.me\/5527999652302"[\s\S]*?>Agendar Call/);
  for (const profile of ['Instagram', 'LinkedIn', 'Behance']) {
    assert.match(html, new RegExp(`home-cta-social-item[\\s\\S]*?${profile}`));
  }
  assert.match(navScript, /word: "Intelligence", finale: "Futures", hold: 2000[\s\S]*?word: "Adaptive", finale: "Futures", hold: 2000[\s\S]*?word: "Evolution", finale: "Futures", hold: 2000[\s\S]*?word: "Digital", finale: "Futures", hold: 2000[\s\S]*?word: "Digital", finale: "Now\.", hold: 5000/);
  assert.match(navScript, /window\.setTimeout\(advance, sequence\[index\]\.hold\)/);
  assert.match(navScript, /prefers-reduced-motion: reduce/);
  assert.match(responsiveCss, /max-width: 767\.98px[\s\S]*?\.home-cta-social-container[\s\S]*?(?:flex-direction: row|grid-template-columns: repeat\(3)/);
  assert.match(mainCss, /background-size: 80\.3% auto/);
  assert.match(mainCss, /background-position: center 0px/);
  assert.match(mainCss, /background-attachment: fixed/);
  assert.match(responsiveCss, /\.banner-home::after\s*\{\s*background-attachment: scroll, scroll/);
  assert.match(mainCss, /width: min\(100%, 1440px\)/);
  assert.match(mainCss, /min-height: 100svh/);
  assert.match(responsiveCss, /min-height: calc\(100svh - 100px\)/);
});

test('the transparent header sticks and gains a readable translucent surface after scrolling', () => {
  assert.match(mainCss, /\.site-header\s*\{[\s\S]*?position:\s*fixed;[\s\S]*?top:\s*0;[\s\S]*?background-color:\s*transparent/);
  assert.match(mainCss, /\.site-header\.is-scrolled\s*\{[\s\S]*?background-color:\s*rgba\(12, 12, 12, 0\.72\)[\s\S]*?backdrop-filter:\s*blur\(14px\)/);
  assert.match(navScript, /header\.classList\.toggle\("is-scrolled", window\.scrollY > 8\)/);
  assert.match(navScript, /window\.addEventListener\("scroll"[\s\S]*?\{ passive: true \}/);
});

test('all 12 service detail pages exist, have Service JSON-LD, and are linked in mega-menu', async () => {
  const serviceSlugs = [
    'servico-sites-landing-pages.html',
    'servico-lojas-virtuais.html',
    'servico-ui-ux-design-systems.html',
    'servico-seo-aeo-geo-gmb.html',
    'servico-sistemas-full-stack-saas.html',
    'servico-automacao-erp-crm-nfe.html',
    'servico-apis-cloud-edge.html',
    'servico-busca-dados-inteligentes.html',
    'servico-agentes-ia.html',
    'servico-hiper-automacao.html',
    'servico-conteudo-redes-sociais.html',
    'servico-trafego-pago-ads-marketplaces.html',
  ];
  const servicosHtml = await readFile(path.join(site, 'servicos.html'), 'utf8');
  for (const slug of serviceSlugs) {
    const content = await readFile(path.join(site, slug), 'utf8');
    assert.match(content, /"@type":\s*"Service"/, `missing Service JSON-LD in ${slug}`);
    assert.match(html, new RegExp(slug.replace('.', '\\.')), `missing mega-menu link to ${slug} in index.html`);
    assert.match(servicosHtml, new RegExp(slug.replace('.', '\\.')), `missing service card ${slug} in servicos.html`);
  }
});

test('the imported template remains marked as a local draft pending review', async () => {
  const readme = await readFile(path.join(root, 'README.md'), 'utf8');
  assert.match(readme, /não uma versão pronta para publicação/i);
  assert.match(readme, /licença.*não foi confirmada/i);
});

test('shared sections across public pages stay manifested from index.html without drift', async () => {
  const pages = (await readdir(site)).filter(
    (name) => name.endsWith('.html') && !['index.html', '404.html', 'em-breve.html', 'bio.html'].includes(name)
  );
  const canonicalHeader = html.match(/<header class="site-header">[\s\S]*?<\/header>/)?.[0];
  const canonicalMobileMenu = html.match(/<aside class="mobile-menu-layer">[\s\S]*?<\/aside>/)?.[0];
  const canonicalFooter = html.match(/<footer class="footer-redesign">[\s\S]*?<\/footer>/)?.[0];
  assert.ok(canonicalHeader && canonicalMobileMenu && canonicalFooter, 'missing canonical shell in index.html');

  const sharedNames = ['expertise', 'stats', 'portfolio', 'about', 'contact-cta', 'testimonials'];
  const canonicalSections = new Map();
  for (const name of sharedNames) {
    const match = html.match(new RegExp(`<section[^>]*data-section="${name}"[^>]*>[\\s\\S]*?<\\/section>`));
    if (match) canonicalSections.set(name, match[0]);
  }

  for (const page of pages) {
    const content = await readFile(path.join(site, page), 'utf8');
    assert.equal(content.match(/<header class="site-header">[\s\S]*?<\/header>/)?.[0], canonicalHeader, `header drift in ${page}`);
    assert.equal(content.match(/<aside class="mobile-menu-layer">[\s\S]*?<\/aside>/)?.[0], canonicalMobileMenu, `mobile-menu drift in ${page}`);
    assert.equal(content.match(/<footer[\s\S]*?<\/footer>/)?.[0], canonicalFooter, `footer drift in ${page}`);

    if (content.includes('testimonial-banner')) {
      assert.equal(
        content.match(/<section[^>]*class="[^"]*\btestimonial-banner\b[^"]*"[^>]*>[\s\S]*?<\/section>/)?.[0],
        canonicalSections.get('testimonials'),
        `testimonial-banner drift in ${page}`
      );
    }
    if (content.includes('contact-cta-banner')) {
      assert.equal(
        content.match(/<section[^>]*class="[^"]*\bcontact-cta-banner\b[^"]*"[^>]*>[\s\S]*?<\/section>/)?.[0],
        canonicalSections.get('contact-cta'),
        `contact-cta-banner drift in ${page}`
      );
    }
    if (page === 'cases.html') {
      assert.equal(
        content.match(/<section[^>]*data-section="portfolio"[^>]*>[\s\S]*?<\/section>/)?.[0],
        canonicalSections.get('portfolio'),
        `portfolio drift in ${page}`
      );
    }
  }
});

test('Testar Agentes split-to-rail modal, RAG ontology, and Workers AI endpoint are wired', async () => {
  assert.doesNotMatch(html, /class="agents-test-link"[^>]*\bdisabled\b/);
  assert.match(html, /agents-modal\.css/);
  assert.match(html, /agents-demo\.js/);

  const ragRaw = await readFile(path.join(root, 'functions/data/services-rag.json'), 'utf8');
  const rag = JSON.parse(ragRaw);
  assert.equal(rag.services.length, 12);

  const workerTs = await readFile(path.join(root, 'functions/api/agents/chat.ts'), 'utf8');
  assert.match(workerTs, /MAX_TURNS\s*=\s*6/);
  assert.match(workerTs, /JAILBREAK_PATTERNS/);
  assert.match(workerTs, /@cf\/meta\/llama-3\.3-70b-instruct-fp8-fast/);
  assert.match(workerTs, /sanitizeSourcePage/);

  const headersFile = await readFile(path.join(root, 'public/_headers'), 'utf8');
  assert.match(headersFile, /max-age=0,\s*must-revalidate/);
  assert.match(headersFile, /max-age=31536000,\s*immutable/);

  const demoJs = await readFile(path.join(root, 'public/assets/js/agents-demo.js'), 'utf8');
  assert.match(demoJs, /dock_falar_com_agente/);
  assert.match(html, /data-cta-tag="header_testar_agentes"/);
  assert.doesNotMatch(html, /href="\.\/contato\.html"/);

  assert.match(html, /viewport-fit=cover/);
  assert.doesNotMatch(mainCss, /100vh\b/);
  const modalCss = await readFile(path.join(root, 'public/assets/css/agents-modal.css'), 'utf8');
  assert.match(modalCss, /grid-template-rows:\s*1fr 1fr/);
  assert.match(modalCss, /font-size:\s*16px/);
  assert.match(modalCss, /env\(safe-area-inset-bottom/);
});
