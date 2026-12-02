# ADR-0006 — Serviço: UI/UX & Design Systems

- **Status:** Proposto
- **Data:** 2026-12-02
- **Pilar:** Web & Conversão
- **Página destino:** `public/servico-ui-ux-design-systems.html`
- **Referência de layout:** [servico-detalhe.html](../../public/servico-detalhe.html)
- **Relacionados:** [ADR-0002](ADR-0002-stack-frontend-react-tailwind-shadcn-motion.md)

---

## 1. Contexto & Proposta de Valor

Produtos digitais crescem desordenados quando cada tela é desenhada do zero sem padrões. Este serviço estrutura a experiência do usuário (UX), interface autoral (UI) e Design System em tokens e componentes reutilizáveis (Figma + código React/Tailwind/shadcn), acelerando entregas e elevando a percepção de marca.

## 2. Público-Alvo ("Projetado para Crescer")

- SaaS e plataformas web que precisam unificar visual, usabilidade e velocidade de desenvolvimento.
- Times de engenharia que precisam de biblioteca de componentes documentada e acessível (WCAG).
- Empresas em rebranding que buscam identidade digital autoral sem cara de template genérico.
- Produtos com alta taxa de suporte/atrito por fluxos confusos em onboarding ou dashboards.

## 3. Entregáveis do Serviço

1. Arquitetura de informação, fluxos de usuário e wireframes navegáveis.
2. Design tokens completos (cores, tipografia, espaçamento, elevação, estados).
3. Biblioteca de componentes no Figma + espelho em código (React, Tailwind CSS, shadcn/ui).
4. Padrões de acessibilidade (contraste WCAG AA, navegação por teclado, `aria-*`).
5. Microinterações e motion intencional respeitando `prefers-reduced-motion`.
6. Documentação viva de uso para designers e desenvolvedores.

## 4. Como Funciona (4 Etapas)

1. **Auditoria de UX e Fluxos** — Identificação de gargalos de uso, hierarquia e inconsistências visuais.
2. **Arquitetura e Wireframes** — Validação rápida de jornadas críticas antes do refinamento visual.
3. **Design System e Prototipação** — Criação de tokens, variantes de componentes e protótipo interativo.
4. **Handoff e Implementação em Código** — Entrega no Figma e/ou componentes React prontos para produção.

## 5. Brief Visual das Imagens (`public/assets/images/servicos/`)

- **Banner (`ui-ux-design-systems-banner.webp`):** Sistema de componentes UI em tema escuro com grid modular, botões, tipografia e tokens de cor com destaque `#00FFC2`, estética de estúdio de design.
- **Bloco (`ui-ux-design-systems-block.webp`):** Protótipo de interface e guia de tokens lado a lado em monitor ultrawide em estúdio escuro elegante.
