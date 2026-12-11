# CONTEXT ENGINE
## Gemini Flash — Context Orchestration & Project Continuity Layer

**Version:** 1.0.0  
**Status:** Engineering Baseline  
**Purpose:** Manter visão global do projeto, selecionar contexto relevante e preservar continuidade entre operações sem depender de enviar todos os arquivos ao modelo em cada execução.

---

## 1. OBJETIVO

O Context Engine é uma camada externa ao Gemini Flash responsável por:

1. indexar o projeto;
2. manter um mapa global da arquitetura;
3. registrar dependências;
4. identificar arquivos e símbolos relevantes;
5. montar contexto sob demanda;
6. preservar decisões e estado operacional;
7. detectar impacto de alterações;
8. evitar contexto desnecessário;
9. validar se o contexto selecionado é suficiente;
10. permitir recuperação iterativa de contexto.

### Princípio

> O modelo não precisa receber tudo; precisa receber tudo que é necessário para executar a tarefa com segurança e precisão.

O sistema deve preservar **visão global fora do modelo** e entregar ao Flash uma representação operacional adequada à tarefa.

---

# 2. ARQUITETURA

```text
                         PROJECT
                            │
                            ▼
                    ┌───────────────┐
                    │ PROJECT INDEX │
                    └───────┬───────┘
                            │
          ┌─────────────────┼─────────────────┐
          ▼                 ▼                 ▼
      FILE INDEX        SYMBOL INDEX      DEPENDENCY GRAPH
          │                 │                 │
          └─────────────────┼─────────────────┘
                            ▼
                    PROJECT STATE
                            │
                            ▼
                    CONTEXT ENGINE
                            │
             ┌──────────────┼──────────────┐
             ▼              ▼              ▼
          TASK          RELEVANT        HISTORY
         CONTEXT         FILES         & DECISIONS
             │              │              │
             └──────────────┼──────────────┘
                            ▼
                       GEMINI FLASH
                            │
                            ▼
                       VALIDATOR
                            │
                ┌───────────┴───────────┐
                ▼                       ▼
              PASS                    FAIL
                │                       │
                ▼                       ▼
          UPDATE STATE              RETRIEVE MORE
                                        │
                                        └──────► FLASH
```

---

# 3. FONTES DE CONTEXTO

O Context Engine deve trabalhar com camadas.

## C0 — TASK

Solicitação atual.

Exemplos:

- corrigir bug;
- criar endpoint;
- refatorar serviço;
- analisar arquitetura.

---

## C1 — PROJECT SUMMARY

Resumo estrutural do projeto:

- objetivo;
- stack;
- módulos;
- arquitetura;
- convenções;
- restrições.

---

## C2 — PROJECT STATE

Estado atual:

- decisões;
- tarefas;
- alterações;
- problemas;
- testes;
- riscos;
- hipóteses.

---

## C3 — DEPENDENCY CONTEXT

Relacionamentos relevantes:

```text
arquivo
↓
símbolo
↓
módulo
↓
dependência
↓
consumidores
```

---

## C4 — FILE CONTEXT

Arquivos diretamente relevantes para a tarefa.

---

## C5 — SYMBOL CONTEXT

Somente funções, classes, interfaces, tipos, schemas ou símbolos relevantes.

---

## C6 — HISTORY

Mudanças recentes, decisões anteriores e resultados de validação.

---

## C7 — EVIDENCE

Documentação, testes, logs, resultados de ferramentas e fontes externas.

---

# 4. CONTEXT BUDGET

O Context Engine não deve preencher o contexto indiscriminadamente.

Cada execução deve possuir orçamento:

```yaml
context_budget:
  maximum_tokens:
  reserved_for_output:
  reserved_for_tools:
  reserved_for_validation:
  working_context:
```

Regra:

```text
working_context =
maximum_tokens
-
output_reservation
-
tool_reservation
-
validation_reservation
```

O orçamento deve ser adaptado à tarefa.

---

# 5. PRIORIDADE DE CONTEXTO

Quando o orçamento for limitado:

```text
P0 — instruções e restrições atuais
P1 — arquivos diretamente afetados
P2 — símbolos diretamente utilizados
P3 — interfaces e contratos
P4 — dependências upstream/downstream
P5 — testes relacionados
P6 — decisões arquiteturais
P7 — histórico recente
P8 — documentação complementar
P9 — contexto periférico
```

Nunca descartar P0–P3 apenas para incluir mais histórico.

---

# 6. RELEVANCE SCORE

Cada item de contexto pode receber:

```text
relevance_score =
task_match
+ dependency_proximity
+ symbol_match
+ recency
+ risk
+ architecture_importance
+ validation_importance
```

Normalizar para:

```text
0.00 → 1.00
```

Exemplo:

```yaml
context_item:
  path: "backend/auth/service.py"
  relevance_score: 0.94
  reasons:
    - direct_task_match
    - imported_by_target
    - recent_change
```

---

# 7. DEPENDENCY GRAPH

O projeto deve ser representado como grafo.

```text
                 ┌──────────────┐
                 │ API ROUTE    │
                 └──────┬───────┘
                        │
                        ▼
                 ┌──────────────┐
                 │ SERVICE      │
                 └──────┬───────┘
                        │
              ┌─────────┴─────────┐
              ▼                   ▼
        ┌──────────┐        ┌──────────┐
        │ DATABASE │        │ CACHE    │
        └──────────┘        └──────────┘
```

Relacionamentos possíveis:

```text
IMPORTS
CALLS
IMPLEMENTS
EXTENDS
USES
DEPENDS_ON
READS
WRITES
EXPOSES
CONSUMES
TESTS
CONFIGURES
```

---

# 8. IMPACT ANALYSIS

Quando um arquivo ou símbolo for alterado:

```text
CHANGE
  ↓
DIRECT DEPENDENCIES
  ↓
TRANSITIVE DEPENDENCIES
  ↓
PUBLIC INTERFACES
  ↓
TESTS
  ↓
RISK ASSESSMENT
```

Exemplo:

```yaml
impact:
  changed:
    - "auth/service.py"

  direct_dependents:
    - "api/auth_routes.py"

  transitive_dependents:
    - "middleware/auth.py"
    - "tests/auth/test_service.py"

  risk: "HIGH"
```

---

# 9. CONTEXT PACK

O Context Engine deve montar um pacote explícito.

```yaml
context_pack:
  task:
  project_summary:
  current_state:
  relevant_files:
  relevant_symbols:
  dependencies:
  decisions:
  tests:
  risks:
  evidence:
  recent_changes:
```

O pacote deve ser versionado.

---

# 10. CONTEXT MANIFEST

Antes de executar uma tarefa complexa, gerar:

```yaml
context_manifest:
  task_id:
  context_version:
  selected_items:
  omitted_items:
  selection_reasons:
  known_gaps:
  estimated_sufficiency:
```

O modelo deve saber quando houver lacunas relevantes.

---

# 11. SUFFICIENCY CHECK

Antes da execução:

```text
Is the selected context sufficient to safely answer the task?
```

Classificação:

```text
SUFFICIENT
PARTIALLY_SUFFICIENT
INSUFFICIENT
```

Se:

```text
INSUFFICIENT
```

o sistema deve recuperar mais contexto antes de executar.

---

# 12. ITERATIVE RETRIEVAL

Não tentar resolver todos os problemas em uma única recuperação.

Pipeline:

```text
TASK
 ↓
INITIAL RETRIEVAL
 ↓
MODEL ANALYSIS
 ↓
MISSING CONTEXT DETECTION
 ↓
TARGETED RETRIEVAL
 ↓
MODEL RE-EVALUATION
```

Isso reduz custo e aumenta precisão.

---

# 13. CONTEXT EXPANSION RULES

Expandir contexto quando:

1. uma dependência não foi carregada;
2. uma interface não está definida;
3. um símbolo referenciado está ausente;
4. uma decisão anterior é necessária;
5. um teste falha por causa de contexto desconhecido;
6. houver contradição entre arquivos;
7. houver risco elevado;
8. o modelo declarar insuficiência de evidência.

---

# 14. CONTEXT SHRINKING

Remover contexto quando:

1. for irrelevante;
2. estiver duplicado;
3. for histórico sem impacto;
4. não estiver conectado à tarefa;
5. consumir orçamento sem aumentar cobertura.

Nunca remover contexto crítico somente por economia.

---

# 15. PROJECT MEMORY

A memória deve ser externa e estruturada.

Tipos:

```text
ARCHITECTURAL_DECISION
BUSINESS_RULE
TECHNICAL_CONSTRAINT
KNOWN_BUG
SECURITY_FINDING
DESIGN_DECISION
TEST_RESULT
USER_REQUIREMENT
ASSUMPTION
OPEN_QUESTION
```

---

# 16. DECISION RECORD

Cada decisão importante deve possuir:

```yaml
decision:
  id:
  date:
  title:
  context:
  decision:
  rationale:
  alternatives:
  consequences:
  affected_components:
  status:
```

---

# 17. ASSUMPTION CONTROL

Assumptions devem ser rastreadas.

```yaml
assumption:
  id:
  statement:
  source:
  confidence:
  impact:
  validation_status:
```

Se uma premissa crítica for invalidada:

```text
INVALIDATE DEPENDENT DECISIONS
```

---

# 18. STALE CONTEXT DETECTION

Contexto antigo deve possuir versão.

```yaml
context_item:
  version:
  content_hash:
  indexed_at:
  modified_at:
```

Se:

```text
current_hash != indexed_hash
```

marcar:

```text
STALE
```

Não usar silenciosamente contexto desatualizado em tarefas críticas.

---

# 19. CHANGE JOURNAL

Registrar:

```yaml
change:
  id:
  timestamp:
  actor:
  files:
  symbols:
  reason:
  previous_state:
  new_state:
  tests:
  validation:
```

---

# 20. TASK MEMORY

Cada tarefa deve possuir:

```yaml
task_state:
  task_id:
  objective:
  status:
  context_version:
  files_touched:
  decisions_created:
  assumptions_created:
  tests_executed:
  unresolved_questions:
  validation:
```

---

# 21. CONTINUITY PROTOCOL

Ao iniciar nova operação:

```text
LOAD PROJECT STATE
        ↓
LOAD ACTIVE TASKS
        ↓
LOAD RELEVANT DECISIONS
        ↓
LOAD RECENT CHANGES
        ↓
BUILD CONTEXT PACK
        ↓
EXECUTE
```

O modelo não deve começar do zero quando existe estado persistente válido.

---

# 22. MULTI-FILE OPERATIONS

Para alterações envolvendo múltiplos arquivos:

```text
1. identificar arquivos-alvo;
2. construir grafo de impacto;
3. carregar interfaces;
4. carregar dependências;
5. carregar testes;
6. executar alteração;
7. verificar dependências;
8. executar testes;
9. atualizar Project State.
```

---

# 23. FULL PROJECT MODE

O sistema pode entrar em:

```text
FULL_PROJECT_MODE
```

quando:

- mudança arquitetural;
- migração;
- refatoração sistêmica;
- alteração de contrato público;
- falha desconhecida com impacto amplo;
- auditoria.

Mesmo nesse modo, preferir um **mapa estrutural completo + recuperação direcionada** em vez de enviar indiscriminadamente todo o conteúdo bruto.

---

# 24. DEEP ANALYSIS MODE

Para L4/L5:

```text
PROJECT MAP
+
DEPENDENCY GRAPH
+
DECISIONS
+
RELEVANT FILES
+
TESTS
+
EVIDENCE
+
HISTORY
```

O modelo deve receber contexto suficiente para construir uma representação coerente do problema.

---

# 25. CONTEXT CONSISTENCY

Verificar:

```text
Are interfaces consistent?

Are dependency versions compatible?

Do documented behaviors match code?

Do tests match implementation?

Do architectural decisions match current state?
```

Se houver conflito:

```text
CONFLICT_DETECTED
```

e o conflito deve ser explicitado.

---

# 26. MODEL FEEDBACK

O Gemini Flash pode indicar:

```yaml
context_feedback:
  sufficient: true
  missing:
    - "database schema"
  suspicious:
    - "auth interface differs from documentation"
  required_expansion:
    - "backend/auth/interface.py"
```

O orquestrador deve interpretar isso como sinal para nova recuperação.

---

# 27. CONTEXT LOOP

```text
┌──────────────┐
│ TASK         │
└──────┬───────┘
       ↓
┌──────────────┐
│ RETRIEVE     │
└──────┬───────┘
       ↓
┌──────────────┐
│ FLASH        │
└──────┬───────┘
       ↓
┌──────────────┐
│ SUFFICIENT?  │
└───┬───────┬──┘
    │YES    │NO
    ↓       ↓
 EXECUTE  RETRIEVE MORE
    │       │
    │       └─────────┐
    ↓                 │
 VERIFY ◄─────────────┘
    ↓
UPDATE STATE
```

---

# 28. SEGURANÇA

O Context Engine não deve enviar ao modelo:

- segredos desnecessários;
- credenciais;
- tokens;
- chaves privadas;
- dados pessoais desnecessários;
- conteúdo fora do escopo.

Aplicar:

```text
MINIMUM NECESSARY CONTEXT
```

---

# 29. OBSERVABILIDADE

Registrar:

```yaml
context_telemetry:
  task_id:
  context_version:
  tokens_selected:
  tokens_omitted:
  files_selected:
  files_omitted:
  retrieval_rounds:
  expansion_rounds:
  stale_items:
  conflicts:
  sufficiency:
  final_validation:
```

Métricas úteis:

```text
context_recall
context_precision
retrieval_rounds
wasted_context
missing_context_rate
stale_context_rate
task_success_rate
```

---

# 30. OBJETIVO FINAL

O Context Engine deve produzir:

```text
GLOBAL PROJECT AWARENESS
        +
TASK-SPECIFIC DEEP CONTEXT
        +
PERSISTENT STATE
        +
DEPENDENCY AWARENESS
        +
ITERATIVE RETRIEVAL
        +
VALIDATION
```

Resultado esperado:

> O Gemini Flash não precisa receber e reprocessar todo o projeto bruto em cada operação. Ele recebe uma representação estruturada do projeto e recupera os detalhes necessários conforme a tarefa exige.

---

# 31. REGRA CENTRAL

```text
DO NOT MAXIMIZE CONTEXT SIZE.

MAXIMIZE CONTEXT RELEVANCE,
COVERAGE,
CONSISTENCY,
AND FRESHNESS.
```

---

# 32. INTEGRAÇÃO COM GEMINI FLASH PROTOCOL

O Context Engine deve ser executado antes e durante o protocolo principal:

```text
CONTEXT ENGINE
      ↓
FLASH PROTOCOL
      ↓
VALIDATION
      ↓
PROJECT STATE UPDATE
      ↓
TELEMETRY
```

Ele é uma camada de infraestrutura e não substitui o mecanismo de governança.

---

# END
