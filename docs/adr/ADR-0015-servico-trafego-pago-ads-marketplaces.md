# ADR-0015 — Serviço: Tráfego Pago, Ads & Marketplaces

- **Status:** Aprovado
- **Data:** 2026-12-02
- **Pilar:** Growth, Performance & Canais Pagos
- **Página destino:** `public/servico-trafego-pago-ads-marketplaces.html`
- **Referência de layout:** [servico-detalhe.html](../../public/servico-detalhe.html)
- **Relacionados:** [ADR-0004](ADR-0004-servico-sites-landing-pages.md), [ADR-0005](ADR-0005-servico-lojas-virtuais.md), [ADR-0008](ADR-0008-servico-automacao-erp-crm-nfe.md), [ADR-0014](ADR-0014-servico-conteudo-redes-sociais.md)

---

## 1. Contexto & Proposta de Valor

Subir campanhas sem rastreamento server-side, catálogo sincronizado e criativos orientados à oferta desperdiça verba. Este serviço une gestão de mídia paga (**Google Ads, Meta Ads, YouTube Ads**), **TikTok Shop**, **Marketplaces Ads** (Mercado Livre, Shopee, Amazon) e **Copy & Criativos para Ads** com engenharia de tracking (CAPI/UTMs até o CRM/ERP) para maximizar ROAS e margem líquida.

## 2. Público-Alvo ("Projetado para Crescer")

- E-commerces e operações D2C que precisam escalar vendas com Google Shopping, Meta Ads e TikTok Shop.
- Lojistas de Mercado Livre, Shopee e Amazon buscando reduzir ACOS e aumentar giro de estoque com margem.
- Negócios locais e B2B que dependem de Google Search, YouTube e Meta para geração diária de leads qualificados.
- Empresas que precisam de copy e criativos de alta conversão alinhados ao tracking real de vendas no CRM/ERP.

## 3. Entregáveis do Serviço

1. **Google, Meta & YouTube Ads:** Estruturação e otimização contínua de Search, PMax, Shopping, Feed/Reels e vídeo.
2. **TikTok Shop & Social Commerce:** Configuração de loja, catálogo sincronizado e campanhas de compra direta no app.
3. **Marketplaces Ads (Meli, Shopee, Amazon):** Gestão de Product Ads por curva ABC, margem líquida e proteção de ACOS.
4. **Copy & Criativos para Ads:** Roteiros com gancho nos 3 primeiros segundos, variações de títulos/CTAs e testes A/B.
5. **Tracking Server-Side (CAPI & Enhanced Conversions):** Mensuração precisa de eventos do clique até a venda no CRM/ERP.
6. **Dashboards de ROI & Margem:** Acompanhamento claro de CAC, ROAS, CPA e faturamento atribuído por canal.

## 4. Como Funciona (4 Etapas)

1. **Auditoria de Contas, Tracking & Margem** — Diagnóstico de campanhas, Pixel/CAPI, catálogo e metas de CAC/ACOS.
2. **Arquitetura de Oferta, Copy & Criativos** — Produção de roteiros, criativos para Ads e alinhamento com landing pages.
3. **Setup de Campanhas, TikTok Shop & Marketplaces** — Subida estruturada por funil, catálogo sincronizado e regras de lance.
4. **Otimização Semanal Orientada a ROAS** — Corte de desperdício, escala de criativos vencedores e relatórios de receita real.

## 5. Brief Visual das Imagens (`public/assets/images/servicos/`)

- **Banner (`trafego-pago-ads-marketplaces-banner.webp`):** Painel de performance de mídia paga em tema escuro com gráficos de ROAS crescente, ícones abstratos de campanhas multicanal e destaque `#00FFC2`.
- **Bloco (`trafego-pago-ads-marketplaces-block.webp`):** Estúdio de criação de anúncios e dashboard de conversão multicanal (Search, Social e Marketplaces) em visual dark sofisticado.
