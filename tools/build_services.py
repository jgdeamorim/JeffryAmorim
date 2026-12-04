#!/usr/bin/env python3
"""Generate all 12 service detail HTML pages from public/servico-detalhe.html and update navigation."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
TEMPLATE = (PUBLIC / "servico-detalhe.html").read_text(encoding="utf-8")

SERVICES = [
    {
        "slug": "servico-sites-landing-pages.html",
        "name": "Sites & Landing Pages",
        "short_desc": "Velocidade, SEO e foco em conversão",
        "pillar": "Web & Conversão",
        "meta_desc": "Sites institucionais e landing pages ultrarrápidos na Cloudflare Edge com foco em Core Web Vitals, SEO técnico, JSON-LD e conversão.",
        "banner": "./assets/images/servicos/sites-landing-banner.webp",
        "block_img": "./assets/images/developers-working-on-code-YGU243G-1024x683.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "Sites e Landing Pages Ultrarrápidos para Converter",
        "intro_p1": "Páginas lentas e genéricas desperdiçam investimento em anúncios e reduzem sua autoridade orgânica. Este serviço entrega sites institucionais e landing pages hospedados na Edge (Cloudflare Pages), com carregamento sub-1s e foco total em geração de leads.",
        "intro_p2": "Cada projeto combina HTML semântico enxuto, dados estruturados JSON-LD, Core Web Vitals otimizados e CTAs diretos para WhatsApp e CRM, transformando visitas em oportunidades reais.",
        "audience": [
            "Empresas locais e prestadores de serviço focados em captação via Google e tráfego pago",
            "Startups e lançamentos que precisam validar oferta rapidamente com alta conversão",
            "Profissionais liberais e marcas pessoais que exigem autoridade visual",
            "Negócios migrando de templates pesados para arquitetura Edge limpa"
        ],
        "deliverables_intro": "Entrega completa do design à publicação na borda da rede, pronta para ranquear e converter desde o primeiro dia.",
        "deliverables": [
            "Hospedagem Edge em Cloudflare Pages com TTFB mínimo",
            "Design responsivo mobile-first orientado à conversão",
            "SEO técnico, sitemap.xml, Open Graph e meta tags",
            "Dados estruturados JSON-LD (Service, LocalBusiness, FAQ)",
            "Mídia WebP otimizada e zero layout shift (CLS)",
            "Integração com WhatsApp, formulários e eventos GA4/Pixel"
        ],
        "steps": [
            ("Diagnóstico e Oferta", "Mapeamento de público, palavras-chave e jornada de conversão."),
            ("Design e Copy Técnico", "Hierarquia visual clara, copy persuasiva e prototipação."),
            ("Implementação Edge e SEO", "Código enxuto, schemas JSON-LD e ajuste fino de Core Web Vitals."),
            ("Publicação e Métricas", "Deploy global, Search Console validado e acompanhamento inicial.")
        ],
    },
    {
        "slug": "servico-lojas-virtuais.html",
        "name": "Lojas Virtuais",
        "short_desc": "E-commerce escalável e integrado",
        "pillar": "Web & Conversão",
        "meta_desc": "Desenvolvimento de lojas virtuais rápidas e escaláveis com checkout fluido, Pix, frete automático e integração com ERP e NF-e.",
        "banner": "./assets/images/servicos/lojas-virtuais-banner.webp",
        "block_img": "./assets/images/business-partners-having-meeting-in-office-space-SU364YY-1024x683.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "E-commerce Rápido, Seguro e Integrado à Operação",
        "intro_p1": "Lojas virtuais lentas ou desconectadas do estoque e do fiscal geram abandono de carrinho e retrabalho manual. Projetamos e-commerces com navegação instantânea, checkout transparente (Pix, cartão e recorrência) e cálculo de frete em tempo real.",
        "intro_p2": "Sua loja nasce conectada ao ERP, CRM e emissão de NF-e, garantindo sincronização automática de estoque, pedidos e rastreio do clique até a entrega.",
        "audience": [
            "Varejistas e marcas D2C buscando aumentar taxa de aprovação no checkout",
            "Operações B2B e atacado com tabelas de preço por perfil e pedido mínimo",
            "Lojas físicas em expansão digital com estoque unificado",
            "Negócios que precisam de SEO de catálogo e vitrine mobile de alta velocidade"
        ],
        "deliverables_intro": "Infraestrutura completa de vendas online com foco em conversão, segurança transacional e automação de retaguarda.",
        "deliverables": [
            "Vitrine e páginas de produto rápidas e mobile-first",
            "Checkout transparente com Pix, cartão e webhooks",
            "Cálculo automático de frete e rastreio integrado",
            "Sincronização de estoque, pedidos e NF-e via ERP",
            "Gestão de catálogo, cupons, variações e promoções",
            "JSON-LD Product/Offer e eventos de funil e-commerce"
        ],
        "steps": [
            ("Catálogo e Regras Comerciais", "Definição de SKUs, variações, frete, meios de pagamento e fiscal."),
            ("UX de Compra e Vitrine", "Prototipação de busca, filtros e checkout sem fricção."),
            ("Desenvolvimento e Integrações", "Conexão com gateways, transportadoras e ERP/NF-e."),
            ("Homologação e Go-Live", "Testes ponta a ponta de pedidos reais e monitoramento de conversão.")
        ],
    },
    {
        "slug": "servico-ui-ux-design-systems.html",
        "name": "UI/UX & Design Systems",
        "short_desc": "Interfaces autorais sob medida",
        "pillar": "Web & Conversão",
        "meta_desc": "Criação de interfaces autorais, arquitetura de UX e Design Systems escaláveis com tokens e componentes reutilizáveis.",
        "banner": "./assets/images/servicos/ui-ux-design-systems-banner.webp",
        "block_img": "./assets/images/happy-art-editor-looking-at-computer-monitor-near-SQ9T3TC-1024x683.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "Interfaces Autorais com Consistência de Design System",
        "intro_p1": "Produtos digitais perdem velocidade e identidade quando cada tela é desenhada isoladamente. Estruturamos fluxos de experiência do usuário (UX), interfaces de alto impacto (UI) e Design Systems documentados com tokens e componentes reutilizáveis.",
        "intro_p2": "Do Figma ao código em React, Tailwind CSS e shadcn/ui, sua equipe ganha padronização visual, acessibilidade WCAG e agilidade para lançar novas funcionalidades sem dívida de design.",
        "audience": [
            "Plataformas SaaS e web apps que precisam unificar UX e velocidade de entrega",
            "Times de engenharia buscando biblioteca de componentes acessível e tipada",
            "Empresas em reposicionamento visual sem cara de template genérico",
            "Produtos com alto atrito em onboarding, formulários ou dashboards"
        ],
        "deliverables_intro": "Ponte direta entre design estratégico e engenharia frontend para escalar interfaces com qualidade.",
        "deliverables": [
            "Arquitetura de informação e fluxos de jornada críticos",
            "Design tokens completos (cores, tipografia, escala, estados)",
            "Biblioteca Figma espelhada em componentes React/Tailwind",
            "Padrões de acessibilidade WCAG AA e navegação por teclado",
            "Microinterações funcionais e responsividade rigorosa",
            "Documentação viva de componentes para design e dev"
        ],
        "steps": [
            ("Auditoria de UX e Fluxos", "Diagnóstico de gargalos de usabilidade e inconsistências visuais."),
            ("Arquitetura e Wireframes", "Validação rápida das jornadas principais antes do polimento."),
            ("Design System e Protótipo", "Tokens, variantes de componentes e protótipo navegável."),
            ("Handoff e Código", "Entrega organizada no Figma e/ou biblioteca React pronta para uso.")
        ],
    },
    {
        "slug": "servico-seo-aeo-geo-gmb.html",
        "name": "SEO, AEO, GEO & GMB",
        "short_desc": "Visibilidade orgânica, IA e busca local",
        "pillar": "Web & Conversão",
        "meta_desc": "Otimização técnica para Google (SEO), motores de resposta (AEO), buscas por IA generativa (GEO) e Google Meu Negócio (GMB).",
        "banner": "./assets/images/servicos/seo-aeo-geo-gmb-banner.webp",
        "block_img": "./assets/images/software-programmers-analyzing-html-code-and-datab-9942FNZ-1024x683.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "Presença Orgânica no Google, Mapas e Motores de IA",
        "intro_p1": "Estar apenas no ar não garante demanda. Unimos engenharia web e visibilidade orgânica para posicionar seu negócio no Google tradicional (SEO), em respostas diretas (AEO), em buscas por IA como ChatGPT, Gemini e Perplexity (GEO) e no mapa local do Google Meu Negócio (GMB).",
        "intro_p2": "Trabalhamos na raiz técnica — velocidade, HTML semântico, grafos de entidades em JSON-LD e consistência local — para gerar tráfego qualificado recorrente e reduzir a dependência exclusiva de mídia paga.",
        "audience": [
            "Negócios locais e escritórios que dependem do Google Maps (GMB) e região",
            "Empresas que desejam ser citadas como fonte em respostas de IA (GEO)",
            "Sites rápidos que ainda não ranqueiam por falta de estrutura semântica",
            "Marcas buscando construir canal orgânico previsível de longo prazo"
        ],
        "deliverables_intro": "Engenharia de busca moderna cobrindo indexação clássica, respostas diretas, IA generativa e presença local.",
        "deliverables": [
            "Auditoria e correção de SEO técnico e Core Web Vitals",
            "Schemas JSON-LD conectados (Organization, LocalBusiness, FAQ)",
            "Estrutura AEO com blocos objetivos para featured snippets",
            "Otimização completa de Google Meu Negócio (GMB) e NAP",
            "Arquitetura de conteúdo e páginas por intenção de busca",
            "Configuração e leitura de Search Console e telemetria orgânica"
        ],
        "steps": [
            ("Auditoria SEO, GEO e GMB", "Raio-X técnico do site, Google Maps e citações em motores de IA."),
            ("Semântica e Grafos JSON-LD", "Ajuste de HTML, velocidade, metadados e dados estruturados."),
            ("Otimização Local e AEO", "Aprimoramento do perfil GMB, páginas de serviço e blocos de resposta."),
            ("Indexação e Evolução", "Monitoramento no Search Console e ciclos contínuos de melhoria.")
        ],
    },
    {
        "slug": "servico-sistemas-full-stack-saas.html",
        "name": "Sistemas Full-Stack & SaaS",
        "short_desc": "Plataformas web completas",
        "pillar": "Sistemas & Operação",
        "meta_desc": "Arquitetura e desenvolvimento de sistemas web full-stack sob medida e plataformas SaaS multi-tenant escaláveis.",
        "banner": "./assets/images/servicos/sistemas-full-stack-saas-banner.webp",
        "block_img": "./assets/images/developers-working-on-code-YGU243G-1024x683.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "Plataformas Web Sob Medida e Produtos SaaS Escaláveis",
        "intro_p1": "Planilhas gigantes e ferramentas genéricas travam o crescimento quando a regra de negócio é própria. Projetamos sistemas web full-stack e produtos SaaS multi-tenant do zero ao deploy com arquitetura limpa, tipagem estrita e alta confiabilidade.",
        "intro_p2": "Entregamos autenticação segura, controle de permissões por perfil (RBAC), banco relacional Postgres/Supabase, dashboards em tempo real e cobrança recorrente pronta para escalar.",
        "audience": [
            "Startups e fundadores lançando SaaS B2B ou B2C com assinatura recorrente",
            "Empresas substituindo planilhas críticas por portais internos auditáveis",
            "Operações com múltiplas unidades exigindo isolamento multi-tenant",
            "Negócios evoluindo um MVP frágil para arquitetura de produção sólida"
        ],
        "deliverables_intro": "Engenharia ponta a ponta do banco de dados à interface, com foco em segurança, manutenibilidade e escala.",
        "deliverables": [
            "Frontend moderno em React/Next.js/Vite + TypeScript",
            "Autenticação, RBAC e isolamento multi-tenant seguro",
            "Modelagem Postgres/Supabase com migrações e RLS",
            "Dashboards operacionais, relatórios e trilha de auditoria",
            "Billing recorrente com webhooks (Stripe, Asaas, Mercado Pago)",
            "CI/CD, testes automatizados e observabilidade em produção"
        ],
        "steps": [
            ("Especificação e Domínio", "Modelagem de entidades, regras de negócio, perfis e ADRs."),
            ("Arquitetura e Base Core", "Setup de banco, autenticação, permissões e API tipada."),
            ("Entregas Modulares", "Desenvolvimento iterativo validado continuamente em homologação."),
            ("Deploy e Evolução", "Publicação segura com backups, métricas e roadmap contínuo.")
        ],
    },
    {
        "slug": "servico-automacao-erp-crm-nfe.html",
        "name": "Automação ERP, CRM & NF-e",
        "short_desc": "Vendas, finanças e logística integradas",
        "pillar": "Sistemas & Operação",
        "meta_desc": "Integração sob medida entre CRM, ERP, emissão automática de NF-e/NFS-e e logística com filas resilientes e auditoria.",
        "banner": "./assets/images/servicos/automacao-erp-crm-nfe-banner.webp",
        "block_img": "./assets/images/businesspeople-working-in-finance-and-accounting-a-S5SNM46.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "Conecte Vendas, Financeiro, Fiscal e Logística Sem Planilhas",
        "intro_p1": "Digitar pedidos manualmente entre CRM, ERP, emissor fiscal e transportadoras consome horas da equipe e multiplica erros. Desenvolvemos integrações idempotentes que unem todo o fluxo operacional em tempo real.",
        "intro_p2": "Cada venda aprovada dispara automaticamente reserva de estoque, emissão de NF-e/NFS-e, conciliação financeira e atualização ao cliente, com filas resilientes e trilha completa de auditoria.",
        "audience": [
            "Distribuidoras, atacadistas e e-commerces com alto volume diário de pedidos",
            "Empresas de serviço automatizando faturamento recorrente e NFS-e",
            "Times comerciais cujo CRM não conversa com estoque e financeiro",
            "Operações que sofrem com falhas de webhook e lançamentos duplicados"
        ],
        "deliverables_intro": "Camada de integração confiável com tolerância a falhas, zero pedido perdido e visibilidade operacional.",
        "deliverables": [
            "Conectores sob medida para ERP, CRM, gateways e logística",
            "Emissão automática de NF-e / NFS-e com guarda de XML e PDF",
            "Filas com idempotência e retentativas automáticas (backoff)",
            "Conciliação financeira e baixa automática de recebimentos",
            "Painel de monitoramento com reprocessamento em 1 clique",
            "Logs completos de auditoria por pedido e transação"
        ],
        "steps": [
            ("Mapeamento Ponta a Ponta", "Levantamento de sistemas, gargalos manuais e regras fiscais."),
            ("Contratos e Filas", "Definição de eventos, chaves idempotentes e tratamento de erros."),
            ("Implementação e Sandbox", "Desenvolvimento dos conectores com testes reais de payload e NF-e."),
            ("Virada Assistida", "Entrada em produção monitorada com alertas e zero parada.")
        ],
    },
    {
        "slug": "servico-apis-cloud-edge.html",
        "name": "APIs & Cloud / Edge",
        "short_desc": "Arquitetura rápida e segura",
        "pillar": "Sistemas & Operação",
        "meta_desc": "Desenvolvimento de APIs REST de baixa latência, Cloudflare Workers, cache distribuído e infraestrutura cloud com custo previsível.",
        "banner": "./assets/images/servicos/apis-cloud-edge-banner.webp",
        "block_img": "./assets/images/software-developers-writing-code-7ZKDAHT-1024x683.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "APIs de Baixa Latência e Infraestrutura Edge Enxuta",
        "intro_p1": "Backends lentos e servidores superdimensionados elevam a conta de nuvem e prejudicam a experiência do produto. Projetamos APIs tipadas de alta performance rodando na Cloudflare Edge ou containers enxutos com resposta consistente abaixo de 50 ms.",
        "intro_p2": "Aplicamos autenticação segura, cache inteligente em KV/Redis, armazenamento de objetos em R2 sem taxa de egress e observabilidade completa para manter sua operação estável sob qualquer pico de carga.",
        "audience": [
            "Apps web e mobile exigindo APIs rápidas, tipadas e documentadas",
            "Empresas reduzindo custos de cloud com Cloudflare Workers, R2 e D1",
            "Produtos que precisam expor webhooks assinados e APIs públicas seguras",
            "Sistemas críticos buscando alta disponibilidade e telemetria clara"
        ],
        "deliverables_intro": "Engenharia de backend e nuvem orientada a latência mínima, segurança em camadas e previsibilidade financeira.",
        "deliverables": [
            "APIs REST/JSON tipadas (Workers / Hono / Node / TypeScript)",
            "Autenticação JWT, OAuth2, API Keys e assinatura HMAC",
            "Cache distribuído e storage de objetos (KV, Redis, Cloudflare R2)",
            "Documentação OpenAPI e suíte de testes de contrato",
            "Rate limiting, proteção WAF e validação estrita de payloads",
            "Logs estruturados, métricas de latência e alertas de erro"
        ],
        "steps": [
            ("Auditoria de Carga e Custos", "Análise de latência atual, gargalos e gastos de infraestrutura."),
            ("Contratos e Segurança", "Design de endpoints, autenticação, rate limits e estratégia de cache."),
            ("Construção e Testes", "Implementação modular com validação de contratos e carga."),
            ("Deploy e Observabilidade", "Publicação na Edge/Cloud com dashboards e alertas ativos.")
        ],
    },
    {
        "slug": "servico-busca-dados-inteligentes.html",
        "name": "Busca & Dados Inteligentes",
        "short_desc": "Bases de conhecimento em tempo real",
        "pillar": "Sistemas & Operação",
        "meta_desc": "Motores de busca híbrida (lexical FTS5/BM25 + vetores semânticos) e bases de conhecimento em tempo real com citações verificáveis.",
        "banner": "./assets/images/servicos/busca-dados-inteligentes-banner.webp",
        "block_img": "./assets/images/software-programmers-analyzing-html-code-and-datab-9942FNZ-1024x683.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "Encontre Qualquer Resposta em Milissegundos com Fonte Verificada",
        "intro_p1": "Conhecimento disperso em PDFs, contratos, manuais e históricos de chamados faz equipes perderem horas procurando informações que já possuem. Construímos motores de busca híbrida unindo velocidade lexical (FTS5/BM25) e compreensão semântica.",
        "intro_p2": "Cada consulta retorna trechos exatos com citação do documento de origem e respeito rigoroso às permissões de acesso, alimentando portais de busca interna ou agentes de IA sem alucinações.",
        "audience": [
            "Empresas com grande acervo de manuais, normas, contratos e catálogos",
            "Times de suporte e vendas precisando de respostas instantâneas",
            "Plataformas SaaS e portais de conteúdo com busca tolerante a acentos e sinônimos",
            "Operações preparando bases RAG confiáveis para agentes de IA"
        ],
        "deliverables_intro": "Pipeline completo de ingestão, indexação híbrida e recuperação em tempo real ancorada em fontes reais.",
        "deliverables": [
            "Ingestão e chunking inteligente para PDF, Markdown, SQL e APIs",
            "Motor híbrido combinando FTS5/BM25 e embeddings semânticos",
            "Resultados e respostas com citação direta da fonte original",
            "Isolamento por tenant e controle de acesso por documento",
            "Indexação incremental em tempo real a cada atualização",
            "API de consulta sub-100ms com custo de infraestrutura controlado"
        ],
        "steps": [
            ("Inventário de Fontes", "Levantamento de formatos, volumes e regras de visibilidade."),
            ("Pipeline de Ingestão", "Extração limpa, deduplicação e geração de índices híbridos."),
            ("Motor e Interface de Busca", "API rápida com filtros, destaque de trechos e citações."),
            ("Calibração de Relevância", "Testes com perguntas reais e ajuste fino de ranqueamento.")
        ],
    },
    {
        "slug": "servico-agentes-ia.html",
        "name": "Agentes de IA",
        "short_desc": "Atendimento e operação autônoma",
        "pillar": "IA, Conteúdo & Growth",
        "meta_desc": "Desenvolvimento de agentes de IA autônomos conectados a WhatsApp, CRM, agenda e ERP com guardrails e custo por token controlado.",
        "banner": "./assets/images/servicos/agentes-ia-banner.webp",
        "block_img": "./assets/images/young-black-woman-as-software-developer-AAN4TRV-1024x683.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "Agentes Autônomos Conectados à Sua Operação Real",
        "intro_p1": "Chatbots engessados frustram clientes e prompts sem governança geram custos imprevisíveis. Criamos agentes de IA especializados que consultam seu catálogo, agenda, CRM e ERP em tempo real com regras claras de atuação.",
        "intro_p2": "Com guardrails determinísticos, transbordo humano transparente e roteamento inteligente de modelos, o agente resolve demandas 24/7 mantendo precisão e teto de gasto controlado.",
        "audience": [
            "Empresas qualificando leads e agendando atendimentos 24/7 no WhatsApp e Web",
            "Equipes de pós-venda automatizando consultas reais de pedido e suporte",
            "Operações internas buscando copilotos ligados a dados e documentos",
            "Negócios que exigem IA auditável, segura e sem alucinações"
        ],
        "deliverables_intro": "Agentes prontos para produção com ferramentas reais, limites de segurança e visibilidade total de custo.",
        "deliverables": [
            "Agentes integrados a WhatsApp, chat web ou canais internos",
            "Tool calling seguro em CRM, agenda, ERP e bancos de dados",
            "Guardrails estruturados e bloqueio de respostas fora de escopo",
            "Transbordo para atendente humano com resumo automático",
            "Roteamento de modelos e cache para custo mínimo por execução",
            "Painel de auditoria de conversas e taxa de resolução"
        ],
        "steps": [
            ("Escopo e Jornada", "Definição do que o agente resolve sozinho e quando escala."),
            ("Ferramentas e Contexto", "Conexão segura com APIs internas, regras e base de dados."),
            ("Guardrails e Sandbox", "Simulações com casos reais, testes de borda e ajuste de tom."),
            ("Produção Monitorada", "Ativação com teto de gasto, logs e otimização contínua.")
        ],
    },
    {
        "slug": "servico-hiper-automacao.html",
        "name": "Hiper Automação",
        "short_desc": "Fluxos inteligentes ponta a ponta",
        "pillar": "IA, Conteúdo & Growth",
        "meta_desc": "Orquestração ponta a ponta de workflows empresariais combinando APIs determinísticas, processamento de documentos e IA como árbitro.",
        "banner": "./assets/images/servicos/hiper-automacao-banner.webp",
        "block_img": "./assets/images/young-architects-working-on-project-in-office-H2APJ95-1024x683.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "Processos Inteiros Operando Ponta a Ponta Sem Trabalho Manual",
        "intro_p1": "Automatizar tarefas isoladas não elimina gargalos entre departamentos. A Hiper Automação combina orquestração determinística, webhooks, APIs e IA aplicada apenas onde há ambiguidade para rodar fluxos inteiros de ponta a ponta.",
        "intro_p2": "Da triagem de documentos e e-mails até aprovações, atualizações em sistemas e alertas proativos, sua equipe só é acionada quando uma decisão humana realmente importa.",
        "audience": [
            "Operações presas a rotinas manuais entre e-mail, WhatsApp, PDFs e planilhas",
            "Empresas que processam notas, contratos, laudos e formulários diariamente",
            "Times enxutos buscando multiplicar capacidade sem ampliar folha fixa",
            "Negócios substituindo automações no-code frágeis por engenharia robusta"
        ],
        "deliverables_intro": "Engenharia de workflows resilientes com separação clara entre lógica determinística e decisão assistida por IA.",
        "deliverables": [
            "Mapeamento completo e redesenho de fluxos operacionais",
            "Orquestração com filas, retentativas e tratamento de exceções",
            "Extração e classificação inteligente de PDFs e documentos",
            "IA atuando como árbitro cost-capped apenas em casos ambíguos",
            "Alertas acionáveis em WhatsApp, Slack ou e-mail",
            "Métricas claras de horas economizadas e SLA de execução"
        ],
        "steps": [
            ("Raio-X de Processos", "Levantamento de volume, tempo gasto e pontos de exceção."),
            ("Arquitetura do Workflow", "Separação entre regras determinísticas e etapas com IA."),
            ("Construção e Estresse", "Testes com documentos e cenários reais antes da virada."),
            ("Operação Autônoma", "Execução contínua monitorada com trilha completa de auditoria.")
        ],
    },
    {
        "slug": "servico-conteudo-redes-sociais.html",
        "name": "Conteúdo & Social Manager",
        "short_desc": "Imagens, carrosséis, vídeos e gestão",
        "pillar": "IA, Conteúdo & Growth",
        "meta_desc": "Produção de conteúdo para redes sociais (imagens, carrosséis, vídeos curtos e posts) e gestão Social Manager alinhada ao funil.",
        "banner": "./assets/images/servicos/conteudo-redes-sociais-banner.webp",
        "block_img": "./assets/images/african-american-casual-businessman-holding-laptop-4ZQLCVH.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "Conteúdo Visual, Carrosséis, Vídeos e Gestão Social Estratégica",
        "intro_p1": "Presença inconsistente reduz autoridade e encarece o custo de aquisição. Unimos design editorial, criação de imagens, carrosséis educativos, vídeos dinâmicos (Reels/Shorts) e gestão completa de **Social Manager** com calendário contínuo.",
        "intro_p2": "Cada peça nasce alinhada à identidade visual da sua marca e conectada diretamente às suas landing pages, catálogo e canais de atendimento para transformar atenção em negócios.",
        "audience": [
            "Empresas e negócios locais buscando presença profissional no Instagram e LinkedIn",
            "Fundadores e especialistas transformando conhecimento técnico em autoridade",
            "Marcas que exigem unidade visual entre site, anúncios e redes sociais",
            "Operações que precisam de ritmo consistente de publicação sem sobrecarga interna"
        ],
        "deliverables_intro": "Produção criativa e gestão editorial pensadas para retenção, autoridade e geração de demanda.",
        "deliverables": [
            "Carrosséis estratégicos focados em salvamentos e clareza",
            "Vídeos curtos e Reels com legendas, ritmo e gancho inicial",
            "Artes e posts autorais alinhados ao Design System da marca",
            "Gestão Social Manager com calendário mensal e publicação",
            "Biblioteca de templates reutilizáveis para campanhas rápidas",
            "Integração com bio, landing pages e funil de WhatsApp"
        ],
        "steps": [
            ("Linha Editorial e Visual", "Definição de pilares, público, tom de voz e padrão gráfico."),
            ("Roteiro e Produção", "Criação de carrosséis, imagens e edição de vídeos curtos."),
            ("Aprovação e Calendário", "Organização da grade mensal, legendas e agendamento."),
            ("Leitura e Otimização", "Análise de retenção, cliques e salvamentos a cada ciclo.")
        ],
    },
    {
        "slug": "servico-trafego-pago-ads-marketplaces.html",
        "name": "Tráfego Pago, Ads & Marketplaces",
        "short_desc": "Google, Meta, YouTube, TikTok Shop e Ads",
        "pillar": "IA, Conteúdo & Growth",
        "meta_desc": "Gestão de Google Ads, Meta Ads, YouTube Ads, TikTok Shop, Copy para Ads e Marketplaces Ads com tracking server-side e foco em ROAS.",
        "banner": "./assets/images/servicos/trafego-pago-ads-marketplaces-banner.webp",
        "block_img": "./assets/images/business-partners-having-meeting-in-office-space-SU364YY-1024x683.jpg",
        "how_img": "./assets/images/multi-ethnic-team-collaborating-on-laptop-in-moder-RTPC8ZL-683x1024.jpg",
        "intro_title": "Mídia Paga, Copy para Ads, TikTok Shop e Marketplaces com ROI Real",
        "intro_p1": "Subir campanhas sem tracking server-side, catálogo sincronizado e criativos fortes desperdiça verba. Gerenciamos **Google Ads, Meta Ads, YouTube Ads, TikTok Shop** e **Marketplaces Ads** (Mercado Livre, Shopee, Amazon) com engenharia de conversão ponta a ponta.",
        "intro_p2": "Conectamos Pixel/CAPI, UTMs até o CRM/ERP, copy e criativos de alta retenção e gestão de lance orientada a margem líquida, garantindo que cada real investido seja rastreável.",
        "audience": [
            "E-commerces escalando vendas via Google Shopping, Meta Ads e TikTok Shop",
            "Lojistas de Mercado Livre, Shopee e Amazon buscando reduzir ACOS com margem",
            "Negócios locais e B2B gerando leads diários no Google Search e YouTube",
            "Empresas que precisam de copy/criativos de Ads ligados a métricas reais de CRM"
        ],
        "deliverables_intro": "Performance multicanal unindo mídia paga, criação de anúncios e atribuição técnica de receita.",
        "deliverables": [
            "Gestão de Google Ads (Search, PMax, Shopping) e YouTube Ads",
            "Campanhas Meta Ads com CAPI server-side e retargeting",
            "Estruturação e escala de TikTok Shop com catálogo sincronizado",
            "Marketplaces Ads (Mercado Livre, Shopee, Amazon) por curva ABC",
            "Copy, roteiros e criativos para Ads com testes A/B contínuos",
            "Dashboards de CAC, ROAS, ACOS e atribuição até o CRM/ERP"
        ],
        "steps": [
            ("Auditoria de Tracking e Margem", "Diagnóstico de Pixel/CAPI, catálogo, histórico e metas de ROAS."),
            ("Oferta, Copy e Criativos", "Produção de roteiros, variações de anúncios e alinhamento de página."),
            ("Setup Multicanal", "Estruturação de campanhas, TikTok Shop e Marketplaces Ads."),
            ("Otimização Orientada a Receita", "Cortes semanais de desperdício e escala dos conjuntos vencedores.")
        ],
    },
]


def build_mega_menu() -> str:
    cols = [
        ("Web &amp; Conversão", SERVICES[0:4]),
        ("Sistemas &amp; Operação", SERVICES[4:8]),
        ("IA, Conteúdo &amp; Growth", SERVICES[8:12]),
    ]
    col_html = []
    for title, items in cols:
        links = "\n".join(
            f'''                                                    <a class="dropdown-item mega-menu__item" href="./{s['slug']}">
                                                        <strong>{s['name'].replace('&', '&amp;')}</strong>
                                                        <span>{s['short_desc']}</span>
                                                    </a>'''
            for s in items
        )
        col_html.append(
            f'''                                                <div class="mega-menu__col">
                                                    <span class="mega-menu__title">{title}</span>
{links}
                                                </div>'''
        )
    return (
        '''                                        <div class="dropdown-menu mega-menu" id="navbar-services-menu" aria-labelledby="navbar-services-toggle">
                                            <div class="mega-menu__grid">
'''
        + "\n".join(col_html)
        + '''
                                                <div class="mega-menu__cta">
                                                    <span class="mega-menu__cta-badge">Consultoria Direta</span>
                                                    <strong>Tem um projeto ou automação em mente?</strong>
                                                    <p>Desenhamos a arquitetura ideal para o seu negócio.</p>
                                                    <a href="https://wa.me/5527999652302" target="_blank" rel="noopener noreferrer" class="btn btn-accent">Agendar Call</a>
                                                </div>
                                            </div>
                                        </div>'''
    )


def render_service_page(svc: dict, mega_menu_html: str) -> str:
    html = TEMPLATE

    # Replace head title & inject SEO + JSON-LD
    schema = json.dumps(
        {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": svc["name"],
            "description": svc["meta_desc"],
            "provider": {
                "@type": "Person",
                "name": "Jeferson Amorim",
                "url": "https://jeffryamorim.pages.dev/",
            },
            "areaServed": "BR",
            "serviceType": svc["pillar"],
            "url": f"https://jeffryamorim.pages.dev/{svc['slug']}",
        },
        ensure_ascii=False,
    )
    head_meta = f'''    <title>{svc["name"].replace("&", "&amp;")} — Jeferson Amorim</title>
    <meta name="description" content="{svc["meta_desc"]}">
    <link rel="canonical" href="https://jeffryamorim.pages.dev/{svc["slug"]}">
    <meta property="og:title" content="{svc["name"]} — Jeferson Amorim">
    <meta property="og:description" content="{svc["meta_desc"]}">
    <meta property="og:type" content="website">
    <script type="application/ld+json">{schema}</script>'''
    html = re.sub(r"    <title>.*?</title>", head_meta, html, count=1)

    # Update mega-menu
    html = re.sub(
        r'                                        <div class="dropdown-menu mega-menu" id="navbar-services-menu"[\s\S]*?                                        </div>\n                                    </li>',
        mega_menu_html + "\n                                    </li>",
        html,
        count=1,
    )

    # Banner title & breadcrumb
    html = re.sub(
        r'<span class="sub-heading">Detalhes do Serviço</span>',
        f'<span class="sub-heading">{svc["pillar"].replace("&", "&amp;")}</span>',
        html,
        count=1,
    )
    html = re.sub(
        r'<h1\s+class="animation-box anim-normal anim-delay-100" data-animation="fade-in">.*?</h1>',
        f'<h1 class="animation-box anim-normal anim-delay-100" data-animation="fade-in">{svc["name"].replace("&", "&amp;")}</h1>',
        html,
        count=1,
    )
    html = re.sub(
        r'<nav class="breadcrumb">[\s\S]*?</nav>',
        f'''<nav class="breadcrumb">
                            <a href="./index.html" class="home-link">Início</a>
                            <span class="separator">/</span>
                            <a href="./servicos.html">Serviços</a>
                            <span class="separator">/</span>
                            <span>{svc["name"].replace("&", "&amp;")}</span>
                        </nav>''',
        html,
        count=1,
    )

    # Hero Banner Background (1440x380 SVG) + Inline animated block SVG
    base_name = svc["slug"].replace("servico-", "").replace(".html", "")
    hero_bg_url = f"./assets/images/servicos/{base_name}-hero-bg.svg"
    block_svg_path = PUBLIC / "assets" / "images" / "servicos" / f"{base_name}-block-animated.svg"
    block_svg_inline = block_svg_path.read_text(encoding="utf-8").strip() if block_svg_path.exists() else f'<img src="./assets/images/servicos/{base_name}-block-animated.svg" alt="{svc["name"].replace("&", "&amp;")}">'
    html = html.replace(
        '<section class="section banner-inner-page">',
        f'<section class="section banner-inner-page service-hero-banner" style="background-image: url(\'{hero_bg_url}\');">',
        1,
    )
    html = re.sub(
        r'\s*<div class="service-detail__banner">\s*<div class="spacer"></div>\s*</div>',
        "",
        html,
        count=1,
    )

    # Sidebar Consultoria Form (only Nome + WhatsApp com máscara e envio para Supabase + WhatsApp)
    consult_form = f'''                                <form action="/api/leads" method="post" id="service-detail__form" class="form" data-service-slug="{svc["slug"]}" data-service-name="{svc["name"].replace("&", "&amp;")}">
                                    <div class="form-group">
                                        <label class="form-label" for="name">Nome Completo</label>
                                        <input type="text" name="name" id="name" placeholder="Seu nome completo" required>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label" for="whatsapp">WhatsApp</label>
                                        <input type="tel" name="whatsapp" id="whatsapp" placeholder="(27) 99965-2302" inputmode="tel" maxlength="15" required>
                                    </div>
                                    <button type="submit" class="btn btn-accent-2 w-100">Solicitar Consultoria</button>
                                </form>'''
    html = re.sub(
        r'                                <form action="\./assets/php/form-validation\.php" id="service-detail__form" class="form">[\s\S]*?                                </form>',
        consult_form,
        html,
        count=1,
    )
    if "service-lead.js" not in html:
        html = html.replace(
            "</body>",
            '    <script src="./assets/js/service-lead.js" defer></script>\n</body>',
            1,
        )

    # Sidebar Mais Serviços (all 12)
    sidebar_links = []
    for item in SERVICES:
        cls = "btn btn-accent-outline btn--icon w-100" if item["slug"] == svc["slug"] else "btn btn-accent-2 btn--icon w-100"
        sidebar_links.append(
            f'''                                <a href="./{item["slug"]}" class="{cls}">
                                    <span>{item["name"].replace("&", "&amp;")}</span>
                                    <i class="fa-solid fa-circle-chevron-right"></i>
                                </a>'''
        )
    sidebar_card = (
        '''                            <div class="card card-service-detail">
                                <h2 class="heading-sm">Mais Serviços</h2>
                                
                                <div class="divider"></div>
                                
'''
        + "\n\n".join(sidebar_links)
        + "\n                            </div>"
    )
    html = re.sub(
        r'                            <div class="card card-service-detail">\s*<h2 class="heading-sm">Mais Serviços</h2>[\s\S]*?                            </div>',
        sidebar_card,
        html,
        count=1,
    )

    # Main content
    checklist = "\n".join(
        f'''                                        <li class="service-detail__checklist-item">
                                            <i class="fa-solid fa-circle service-detail__checklist-icon"></i>
                                            <span>{item}</span>
                                        </li>'''
        for item in svc["audience"]
    )
    deliverables = "\n".join(
        f'''                                    <div class="service-detail__deliverable-item">
                                        <div class="service-detail__deliverable-icon">
                                            <i class="fa-solid fa-circle-check"></i>
                                        </div>

                                        <span class="service-detail__deliverable-heading heading-xxs">{d}</span>
                                    </div>'''
        for d in svc["deliverables"]
    )
    steps_html = "\n".join(
        f'''                                    <div class="service-detail__step">
                                        <div class="service-detail__step-number">
                                            <span class="number heading-sm">0{idx}</span>
                                        </div>
                                        <div class="service-detail__step-body">
                                            <h4 class="heading-xxs">{title}</h4>
                                            <p>{desc}</p>
                                        </div>
                                    </div>'''
        for idx, (title, desc) in enumerate(svc["steps"], start=1)
    )

    main_content = f'''                        <div class="service-detail__main-content">

                            <div class="service-detail__intro animation-box anim-normal anim-delay-100" data-animation="fade-in">
                                <h2>{svc["intro_title"]}</h2>
                                <p>{svc["intro_p1"]}</p>
                                <p>{svc["intro_p2"]}</p>
                            </div>

                            <div class="service-detail__block animation-box anim-normal anim-delay-200" data-animation="fade-in">
                                <div class="service-detail__block-content">
                                    <h3 class="heading-sm">Projetado para Crescer</h3>
                                    <ul class="service-detail__checklist">
{checklist}
                                    </ul>
                                </div>
                                <div class="service-detail__block-image">
                                    {block_svg_inline}
                                </div>
                            </div>

                            <div class="service-detail__deliverables animation-box anim-normal anim-delay-200" data-animation="fade-in">
                                <h3 class="heading-sm">Entregáveis do Serviço</h3>
                                <p>{svc["deliverables_intro"]}</p>

                                <div class="service-detail__deliverables-row">
{deliverables}
                                </div>
                            </div>

                            <div class="service-detail__how-it-works animation-box anim-normal anim-delay-200" data-animation="fade-in">
                                <div class="service-detail__how-steps">
                                    <h3 class="heading-sm">Como Funciona</h3>

{steps_html}

                                </div>
                            </div>
                        </div>'''

    html = re.sub(
        r'                        <div class="service-detail__main-content">[\s\S]*?                        </div>\n\n                    </div>',
        main_content + "\n\n                    </div>",
        html,
        count=1,
    )

    return html


def main() -> None:
    mega_menu = build_mega_menu()

    # 1. Generate all 12 service pages
    for svc in SERVICES:
        out_path = PUBLIC / svc["slug"]
        out_path.write_text(render_service_page(svc, mega_menu), encoding="utf-8")
        print(f"Generated {svc['slug']}")

    # 2. Update #navbar-services-menu across all HTML pages in public/
    mega_pattern = re.compile(
        r'                                        <div class="dropdown-menu mega-menu" id="navbar-services-menu"[\s\S]*?                                        </div>\n                                    </li>'
    )
    updated_pages = 0
    for html_file in sorted(PUBLIC.glob("*.html")):
        src = html_file.read_text(encoding="utf-8")
        if 'id="navbar-services-menu"' in src:
            new_src = mega_pattern.sub(mega_menu + "\n                                    </li>", src, count=1)
            if new_src != src:
                html_file.write_text(new_src, encoding="utf-8")
                updated_pages += 1
    print(f"Updated mega-menu in {updated_pages} HTML pages")

    # 3. Render all 12 services in servicos.html preserving mobile anchor IDs
    anchor_map = {
        "servico-sites-landing-pages.html": "desenvolvimento-web",
        "servico-lojas-virtuais.html": "lojas-virtuais",
        "servico-automacao-erp-crm-nfe.html": "automacao-erp",
        "servico-agentes-ia.html": "agentes-ia",
        "servico-hiper-automacao.html": "hiper-automacao",
    }
    icons = ["./assets/images/Icon-2.png", "./assets/images/Icon-4.png", "./assets/images/Icon-3.png"]
    cards_html = []
    for idx, svc in enumerate(SERVICES):
        anchor_id = anchor_map.get(svc["slug"], svc["slug"].replace("servico-", "").replace(".html", ""))
        icon_src = icons[idx % len(icons)]
        name_html = svc["name"].replace("&", "&amp;")
        desc_html = svc["short_desc"].replace("&", "&amp;")
        cards_html.append(
            f'''                        <div class="service__item">
                            <div class="service__item-icon">
                                <img src="{icon_src}" alt="Ícone de {name_html}">
                            </div>
                            <div class="service__item-body">
                                <h3 id="{anchor_id}" class="heading-sm">{name_html}</h3>
                                <p>{desc_html}</p>
                            </div>
                            <div class="service__item-cta">
                                <a href="./{svc["slug"]}" class="btn btn-accent-2">Ver Serviço</a>
                            </div>
                        </div>'''
        )
    servicos_file = PUBLIC / "servicos.html"
    servicos_src = servicos_file.read_text(encoding="utf-8")
    servicos_src = re.sub(
        r'                    <div class="service__list-container">[\s\S]*?                    </div>\n\n                    <div class="service__heading-container">',
        '                    <div class="service__list-container">\n\n' + "\n\n".join(cards_html) + '\n\n                    </div>\n\n                    <div class="service__heading-container">',
        servicos_src,
        count=1,
    )
    servicos_file.write_text(servicos_src, encoding="utf-8")
    print(f"Updated servicos.html with all {len(SERVICES)} service cards")
    print("Updated servicos.html Ver Serviço links")


if __name__ == "__main__":
    main()
