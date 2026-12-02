# ADR-0005 — Serviço: Lojas Virtuais

- **Status:** Proposto
- **Data:** 2026-12-02
- **Pilar:** Web & Conversão
- **Página destino:** `public/servico-lojas-virtuais.html`
- **Referência de layout:** [servico-detalhe.html](../../public/servico-detalhe.html)

---

## 1. Contexto & Proposta de Valor

Lojas virtuais lentas ou desconectadas do estoque e do fiscal geram abandono de carrinho e retrabalho manual. Este serviço entrega e-commerce escalável com checkout fluido (Pix, cartão, recorrência), cálculo de frete em tempo real e integração direta com ERP, CRM e emissão de NF-e.

## 2. Público-Alvo ("Projetado para Crescer")

- Varejistas e marcas D2C que precisam sair de plataformas engessadas e aumentar a taxa de checkout.
- Operações B2B e atacado com tabelas de preço por perfil, pedidos recorrentes e faturamento integrado.
- Negócios físicos em expansão digital com sincronização de estoque entre loja física e online.
- Empreendedores que buscam catálogo rápido, SEO de produto e baixa taxa de abandono.

## 3. Entregáveis do Serviço

1. Vitrine e páginas de produto otimizadas para velocidade, SEO e conversão mobile.
2. Checkout transparente integrado (Pix, cartão de crédito, boleto e webhooks de confirmação).
3. Cálculo automático de frete e rastreio (Correios, Melhor Envio, transportadoras).
4. Sincronização de estoque, pedidos e emissão fiscal (ERP e NF-e).
5. Painel administrativo para gestão de catálogo, cupons, variações e pedidos.
6. Dados estruturados `Product` / `Offer` em JSON-LD e eventos de funil (ViewContent, AddToCart, Purchase).

## 4. Como Funciona (4 Etapas)

1. **Mapeamento de Catálogo e Regras** — Definição de SKUs, meios de pagamento, frete e fluxo fiscal.
2. **UX de Compra e Vitrine** — Prototipação de navegação, busca, filtros e checkout sem fricção.
3. **Desenvolvimento e Integrações** — Conexão com gateways de pagamento, transportadoras e ERP.
4. **Homologação e Go-Live** — Testes ponta a ponta de pedidos reais, segurança e monitoramento de conversão.

## 5. Brief Visual das Imagens (`public/assets/images/servicos/`)

- **Banner (`lojas-virtuais-banner.webp`):** Interface de e-commerce moderna em tema escuro elegante com cards de produto minimalistas, checkout Pix/cartão e gráficos de conversão em verde `#00FFC2`.
- **Bloco (`lojas-virtuais-block.webp`):** Painel de pedidos e logística em tempo real integrado a loja online, visual escuro limpo com indicadores de estoque e envio.
