# ADR-0004 — Serviço: Sites & Landing Pages

- **Status:** Proposto
- **Data:** 2026-12-02
- **Pilar:** Web & Conversão
- **Página destino:** `public/servico-sites-landing-pages.html`
- **Referência de layout:** [servico-detalhe.html](../../public/servico-detalhe.html)
- **Relacionados:** [ADR-0002](ADR-0002-stack-frontend-react-tailwind-shadcn-motion.md), [ADR-0003](ADR-0003-blog-estatico-json-busca-lexica-r2-supabase.md)

---

## 1. Contexto & Proposta de Valor

Páginas lentas e genéricas desperdiçam tráfego pago e orgânico. Este serviço entrega sites institucionais e landing pages de alta velocidade hospedados na Edge (Cloudflare Pages), com foco em Core Web Vitals, SEO técnico, GEO (indexação para motores de IA) e conversão direta via WhatsApp/formulários.

## 2. Público-Alvo ("Projetado para Crescer")

- Empresas locais e prestadores de serviço que dependem de captação de leads via Google e tráfego pago.
- Startups e lançamentos que precisam validar oferta rapidamente com página de alta conversão.
- Profissionais liberais e marcas pessoais que exigem autoridade visual e carregamento instantâneo.
- Negócios que buscam migrar de templates pesados (WordPress lento) para arquitetura Edge limpa.

## 3. Entregáveis do Serviço

1. Arquitetura estática ultrarrápida em Cloudflare Pages (TTFB mínimo, zero custo fixo de servidor).
2. Design responsivo mobile-first com foco em conversão e CTAs estratégicos.
3. SEO técnico completo (semântica HTML5, meta tags, Open Graph, `sitemap.xml`, `robots.txt`).
4. Dados estruturados JSON-LD (`Organization`, `LocalBusiness`, `Service`, `FAQPage`).
5. Otimização de mídia (WebP, dimensões explícitas, `preload` de hero, zero CLS).
6. Integração com WhatsApp, formulários anti-spam e eventos de conversão (GA4 / Pixel).

## 4. Como Funciona (4 Etapas)

1. **Diagnóstico e Estrutura de Oferta** — Mapeamento de público, palavras-chave e jornada de conversão.
2. **Design e Copywriting Técnico** — Wireframe, hierarquia visual e prototipação no padrão dark/emerald ou identidade do cliente.
3. **Implementação Edge e SEO/GEO** — Desenvolvimento enxuto, schemas JSON-LD e otimização de Core Web Vitals.
4. **Publicação e Monitoramento** — Deploy na Cloudflare Edge, validação Search Console e ajustes pós-lançamento.

## 5. Brief Visual das Imagens (`public/assets/images/servicos/`)

- **Banner (`sites-landing-banner.webp`):** Interface dark moderna exibindo landing page de alta conversão com métricas Lighthouse 100 e acento verde esmeralda `#00FFC2`, estética editorial minimalista.
- **Bloco (`sites-landing-block.webp`):** Estação de trabalho clean com código HTML/CSS enxuto e layout responsivo em desktop e mobile lado a lado, iluminação escura sofisticada.
