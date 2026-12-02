# ADR-0013 — Serviço: SEO, AEO, GEO & GMB

- **Status:** Proposto
- **Data:** 2026-12-02
- **Pilar:** Web & Conversão (Qualidade & Visibilidade Web)
- **Página destino:** `public/servico-seo-aeo-geo-gmb.html`
- **Referência de layout:** [servico-detalhe.html](../../public/servico-detalhe.html)
- **Relacionados:** [ADR-0004](ADR-0004-servico-sites-landing-pages.md), [ADR-0003](ADR-0003-blog-estatico-json-busca-lexica-r2-supabase.md)

---

## 1. Contexto & Proposta de Valor

Ter um site bonito não gera negócios se ele não aparece onde o cliente pesquisa — seja no Google tradicional (**SEO**), em caixas de resposta direta (**AEO**), em buscas por inteligência artificial como ChatGPT, Gemini e Perplexity (**GEO**) ou no mapa local do Google Meu Negócio (**GMB**). Este serviço une engenharia web e visibilidade orgânica para transformar presença digital em demanda qualificada recorrente.

## 2. Público-Alvo ("Projetado para Crescer")

- Negócios locais e prestadores de serviço que dependem do Google Maps (GMB) e buscas regionais.
- Empresas que querem ser citadas como referência em respostas de IA (Google AI Overviews, ChatGPT, Perplexity).
- Sites rápidos que ainda não ranqueiam por falta de semântica HTML, dados estruturados ou arquitetura de conteúdo.
- Operações que desejam reduzir dependência exclusiva de tráfego pago construindo canal orgânico sólido.

## 3. Entregáveis do Serviço

1. **SEO Técnico & Performance:** Auditoria completa, Core Web Vitals, `sitemap.xml`, `robots.txt`, canonicals e hierarquia semântica.
2. **Dados Estruturados JSON-LD (GEO/AEO):** Schemas conectados (`Organization`, `LocalBusiness`, `Service`, `FAQPage`, `Article`).
3. **Otimização AEO (Answer Engine):** Estruturação de perguntas, respostas diretas e blocos citáveis para featured snippets e assistentes.
4. **Google Meu Negócio (GMB) & SEO Local:** Consistência de NAP (Nome, Endereço, Telefone), categorias estratégicas, serviços e sinais locais.
5. **Arquitetura de Conteúdo & Intenção de Busca:** Mapeamento de palavras-chave comerciais e informacionais por funil.
6. **Monitoramento & Telemetria Orgânica:** Configuração de Google Search Console, GA4 e acompanhamento de indexação.

## 4. Como Funciona (4 Etapas)

1. **Auditoria SEO, GEO & GMB** — Raio-X técnico do site, presença no Google Maps e visibilidade em motores de IA.
2. **Estruturação Semântica & JSON-LD** — Correção de HTML, velocidade, metadados e implantação de grafos de entidades.
3. **Otimização Local & Conteúdo AEO** — Ajustes no Google Business Profile, páginas de serviço e blocos de resposta direta.
4. **Indexação e Evolução Contínua** — Submissão no Search Console, monitoramento de posições/citações e ajustes mensais.

## 5. Brief Visual das Imagens (`public/assets/images/servicos/`)

- **Banner (`seo-aeo-geo-gmb-banner.webp`):** Visualização moderna em tema escuro exibindo gráficos de crescimento orgânico, mapa local (pin) e grafo semântico JSON-LD com acento `#00FFC2`.
- **Bloco (`seo-aeo-geo-gmb-block.webp`):** Painel de métricas de busca orgânica, Core Web Vitals 100 e schema estruturado em monitor dark elegante.
