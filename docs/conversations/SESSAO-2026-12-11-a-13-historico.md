# Histórico curado da sessão 2026-12-11 a 2026-12-13 (jeffrydev)

> Resumo editado, sem segredos e sem transcrição bruta. Fonte de verdade operacional: `HANDOFF-UNICO-2026-12-11.md`.

## Linha do tempo (pedido do fundador -> resultado)

1. **Handoff único** -> `HANDOFF-UNICO-2026-12-11.md`.
2. **R2 + FTS5?** -> R2 guarda arquivos, não busca SQL; recomendado D1 + FTS5 (ADR-0003 já previa).
3. **A Lane precisa de Redis/Qdrant?** -> Não. Em produção ela roda só na Cloudflare (Pages Functions, Workers AI, `services-rag.json`/D1). Redis/Qdrant são infraestrutura local de desenvolvimento.
4. **Tabela no D1 `adsentice` para o jeffrydev** -> tabelas `jeffrydev_kb`, `jeffrydev_kb_fts`, `jeffrydev_leads` (prefixo obrigatório porque outro projeto usa o banco). O token do arquivo `.secret/.env.CLOUDFLARE-D1.txt` é de outra conta; usei o login OAuth do Wrangler. ADR-0021.
5. **Documentação** -> ADR-0021, ADR-0022 (playbook), ADR-0023 (DAG tools, proposta), ADR-0003 atualizado.
6. **Lane no D1 + especialista em atendimento/vendas + briefings** -> playbook (padrão eve + ontologia leve), etapas por turno, objeções, guard-rails em código (sem preço, prazo, desconto ou case inventado), briefing estruturado em 8 campos, leads no D1, botões de agendar/WhatsApp só por clique.
7. **Enriquecer serviços** -> `services-fit.json` (serve para, sinais, não inclui, perguntas) aprovado em 2026-12-11; bateria `tests/lane/evals.json` + `tools/lane_eval.py` (10 armadilhas, 10/10).
8. **DAG tools / KaTeX / HTML pelo modelo** -> esclarecido: o modelo nunca emite HTML; emite blocos JSON renderizados por templates do repositório (controle do fundador via PR/deploy). Cobrança bloqueada até decidir provedor/valores/termos. ADR-0023 é proposta.
9. **Plano de execução** -> `docs/spec/PLANO-EXECUCAO-LANE-COMERCIAL.md` (8 gates, checklist).
10. **Mobile-first** -> auditoria Playwright em 44 combinações página x viewport; widget e modal ajustados; relatório em `docs/audits/`.
11. **Bio como produto** -> favicon, apple-touch-icon WebP, h1, abas ARIA, JSON-LD, dark/reduced-motion, skip link, eventos de clique; padrão em `PADRAO-PRODUTO-BIO-MINISITE.md`.
12. **Privacidade** -> política reescrita, retenção 12 meses.
13. **Produção** -> deploy de `6286c94` em `jeffryamorim.pages.dev` (2026-12-13), `DB` verificado, Lane 10/10.

## Decisões do fundador
- Imagens do frontend/widget: apenas SVG ou WebP (PNG rejeitado).
- Retenção de leads: 12 meses.
- Deploy em produção: autorizado explicitamente em 2026-12-13.
- Preview autorizado para testes (`preview-widget`).

## Erros e correções relevantes (lições)
- Um comando de leitura de `.secret/.env.CLOUDFLARE-D1.txt` imprimiu valores sensíveis na transcrição: **nunca ler arquivos de segredo com filtro por padrão; checar o formato antes; recomendar rotação**.
- O runner de avaliação tomou 403 da Cloudflare com o user-agent padrão do Python e contava erro de rede como sucesso: usar UA próprio e tratar erro como falha.
- A Lane chegou a afirmar "já houve casos de sucesso" e a ajudar com matemática: criados `claimsCase`, padrões de fora de escopo e evals mais rígidos.
- `pkill` amplo derrubou o próprio shell: parar só processos iniciados por mim, pelo PID.
- Servidor local de desenvolvimento morto por falta de memória: não reiniciar sozinho.
- Chromium do Playwright ausente: usar `/usr/bin/google-chrome` com `--no-sandbox --disable-crashpad`, como `tools/mobile_audit_playwright.py`.
- Leitura de chaves Redis `adsentice:*`/`rsxt:*` negada pelo classificador de permissões: não contornar; pedir liberação.

## Estado ao final
- Branch `feat/widget-falar-com-agente` enviada; produção em `6286c94`; PR ainda não aberto (token sem permissão; link manual no handoff seção 1).
- Pendências: ver seção 4e e 8 do handoff.
