# ADR-0012 — Serviço: Busca & Dados Inteligentes

- **Status:** Proposto
- **Data:** 2026-12-02
- **Pilar:** IA & Hiper Automação
- **Página destino:** `public/servico-busca-dados-inteligentes.html`
- **Referência de layout:** [servico-detalhe.html](../../public/servico-detalhe.html)
- **Relacionados:** [ADR-0003](ADR-0003-blog-estatico-json-busca-lexica-r2-supabase.md)

---

## 1. Contexto & Proposta de Valor

Conhecimento preso em PDFs, pastas de rede e históricos de atendimento faz equipes perderem tempo procurando respostas que já existem na empresa. Este serviço constrói bases de conhecimento em tempo real combinando busca lexical ultrarrápida (FTS5/BM25), busca vetorial semântica e citações verificáveis da fonte.

## 2. Público-Alvo ("Projetado para Crescer")

- Empresas com grande acervo de manuais técnicos, catálogos, contratos, normas ou chamados antigos.
- Equipes comerciais e de suporte que precisam encontrar especificações e precedentes em milissegundos.
- Produtos SaaS e portais de conteúdo que desejam busca instantânea tolerante a sinônimos e acentos.
- Operações que precisam alimentar agentes de IA com contexto preciso (RAG) sem alucinações.

## 3. Entregáveis do Serviço

1. Pipeline de ingestão e chunking inteligente para PDFs, Markdown, bancos SQL e APIs.
2. Motor de busca híbrida (lexical FTS5/BM25 + embeddings semânticos com re-ranking).
3. Respostas e resultados sempre ancorados na fonte original (documento, página, trecho).
4. Controle de acesso por tenant/perfil garantindo isolamento total de dados sensíveis.
5. Indexação incremental em tempo real conforme novos documentos são publicados.
6. Latência sub-100ms e custo controlado sem depender de infraestruturas superdimensionadas.

## 4. Como Funciona (4 Etapas)

1. **Inventário de Fontes de Dados** — Mapeamento de documentos, bancos, formatos e permissões de acesso.
2. **Pipeline de Ingestão e Limpeza** — Extração estruturada, deduplicação e geração de índices híbridos.
3. **Motor de Busca e Interface** — API de consulta + interface de busca instantânea com filtros e citações.
4. **Calibração de Relevância** — Testes com perguntas reais da equipe e ajuste fino de ranqueamento.

## 5. Brief Visual das Imagens (`public/assets/images/servicos/`)

- **Banner (`busca-dados-inteligentes-banner.webp`):** Visualização abstrata de grafo de conhecimento e busca vetorial em tempo real em fundo escuro com pontos e conexões `#00FFC2`.
- **Bloco (`busca-dados-inteligentes-block.webp`):** Interface de busca semântica com resultados ranqueados e citações de documentos em tema dark minimalista.
