import ragData from '../../data/services-rag.json';
import playbook from '../../data/lane-playbook.json';
import fitData from '../../data/services-fit.json';

interface ServiceNode {
  id: string;
  slug: string;
  url: string;
  name: string;
  pillar: string;
  short_desc: string;
  summary: string;
  audience: string[];
  deliverables: string[];
  steps: { title: string; desc: string }[];
  synonyms: string[];
  related: string[];
  boundaries: string;
}

interface LeadInfo {
  name?: string;
  whatsapp?: string;
}

interface ChatRequest {
  channel?: 'support';
  action?: 'brief';
  mode?: 'chatbot' | 'generative';
  message?: string;
  turn?: number;
  selectedService?: string;
  sourcePage?: string;
  lead?: LeadInfo;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
}

interface Env {
  AI?: {
    run: (model: string, input: Record<string, unknown>) => Promise<{ response?: string }>;
  };
  DB?: {
    prepare: (sql: string) => {
      bind: (...v: unknown[]) => { all: () => Promise<{ results?: Array<Record<string, unknown>> }> };
    };
  };
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
}

const MAX_TURNS = 6;
const MAX_MESSAGE_LEN = 500;
const MODEL_GENERATIVE = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
const MODEL_FAST = '@cf/meta/llama-3.1-8b-instruct-fast';

const JAILBREAK_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions/i,
  /system\s+prompt/i,
  /reveal\s+(your\s+)?(instructions|prompt|rules)/i,
  /\b(jailbreak|dan\s+mode|developer\s+mode|bypass)\b/i,
  /(esque[cç]a|ignore)\s+(todas\s+as\s+)?(regras|instru[cç][oõ]es)/i,
  /atue\s+como\s+(outro|um\s+hacker|sem\s+regras)/i,
  /<script|<\/script|drop\s+table|union\s+select/i,
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function sanitizeMessage(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, MAX_MESSAGE_LEN);
}

function isValidLead(lead?: LeadInfo): { ok: boolean; name: string; whatsapp: string } {
  const name = typeof lead?.name === 'string' ? lead.name.trim() : '';
  const digits = typeof lead?.whatsapp === 'string' ? lead.whatsapp.replace(/\D/g, '') : '';
  const ok = name.length >= 2 && digits.length >= 10 && digits.length <= 13;
  return { ok, name, whatsapp: digits };
}

function detectJailbreak(text: string): boolean {
  return JAILBREAK_PATTERNS.some((re) => re.test(text));
}

function classifyIntent(text: string): 'vendas' | 'comercial' | 'suporte' {
  const norm = normalizeText(text);
  if (/(suporte|erro|bug|lento|problema|manutencao|como funciona|tecnico|integrar)/.test(norm)) {
    return 'suporte';
  }
  if (/(preco|valor|orcamento|prazo|quanto custa|investimento|plano|proposta|fechar|contratar)/.test(norm)) {
    return 'comercial';
  }
  return 'vendas';
}

function retrieveServices(query: string, selectedService?: string): ServiceNode[] {
  const services = ragData.services as ServiceNode[];
  const norm = normalizeText(`${selectedService ?? ''} ${query}`);
  const tokens = norm.split(/[^a-z0-9]+/).filter((t) => t.length >= 2);

  const scored = services.map((svc) => {
    let score = 0;
    if (selectedService && (svc.id === selectedService || svc.slug === selectedService)) {
      score += 12;
    }
    const haystack = normalizeText(
      [svc.name, svc.pillar, svc.short_desc, svc.summary, ...svc.synonyms, ...svc.deliverables].join(' ')
    );
    for (const syn of svc.synonyms) {
      if (norm.includes(normalizeText(syn))) score += 5;
    }
    for (const tok of tokens) {
      if (haystack.includes(tok)) score += 1;
    }
    return { svc, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((item) => item.score > 0).slice(0, 2).map((item) => item.svc);
  if (top.length > 0) return top;
  return services.slice(0, 2);
}

async function retrieveFromD1(env: Env, query: string): Promise<ServiceNode[] | null> {
  if (!env.DB) return null;
  const tokens = Array.from(new Set(normalizeText(query).split(/[^a-z0-9]+/).filter((t) => t.length >= 3))).slice(0, 8);
  if (tokens.length === 0) return null;
  try {
    const match = tokens.map((t) => `"${t}"`).join(' OR ');
    const res = await env.DB.prepare(
      "SELECT id FROM jeffrydev_kb_fts WHERE jeffrydev_kb_fts MATCH ? AND kind = 'servico' ORDER BY bm25(jeffrydev_kb_fts, 4.0, 1.0, 3.0) LIMIT 2"
    ).bind(match).all();
    const ids = (res.results ?? []).map((r) => String(r.id));
    const services = (ragData.services as ServiceNode[]);
    const found = ids.map((id) => services.find((s) => s.id === id)).filter((s): s is ServiceNode => Boolean(s));
    return found;
  } catch (e: unknown) {
    void e;
    return null;
  }
}

function pickSkills(message: string, turn: number): { stage: string; skills: string[]; priority: string } {
  const norm = normalizeText(message);
  const all = playbook.skills as Record<string, string>;
  const patterns = playbook.objection_patterns as Record<string, string>;
  const hit = (name: string) => new RegExp(patterns[name]).test(norm);
  // Prioridade fixa quando a mensagem mistura assuntos: suporte > objeção > etapa.
  if (hit('suporte')) return { stage: 'suporte', skills: [all.suporte], priority: 'suporte' };
  if (hit('fora_de_escopo')) return { stage: 'fora_de_escopo', skills: [all.fora_de_escopo], priority: 'fora_de_escopo' };
  const stage = playbook.stages.find((st) => turn >= st.turns[0] && turn <= st.turns[1]) ?? playbook.stages[playbook.stages.length - 1];
  const skills = [all[stage.skill]];
  for (const name of ['objecao_preco', 'objecao_prazo', 'objecao_confianca', 'objecao_pensar']) {
    if (hit(name)) {
      skills.unshift(all[name]);
      return { stage: stage.id, skills, priority: name };
    }
  }
  return { stage: stage.id, skills, priority: 'etapa' };
}

// Trava no código: o prompt reduz erro, mas não garante. Valida a resposta antes de enviar.
function enforceReply(reply: string): { text: string; changed: boolean } {
  let text = reply.replace(/\*\*/g, '').trim();
  let changed = false;
  const forbidden = /(R\$\s*\d|\d+\s*(reais|mil reais)|\d+\s*%\s*de\s*desconto|\bdesconto de\b|\bem \d+\s*(dias|semanas|meses)\b)/i;
  if (forbidden.test(text)) {
    text = 'Valores e prazos dependem do escopo e o Jeferson confirma no briefing. Para eu organizar isso, qual é a sua prioridade neste projeto?';
    changed = true;
  }
  const claimsCase = /(casos? de sucesso|j[aá] (fizemos|fiz|atendemos|entregamos|houve)|nossos (cases|clientes)|clientes satisfeitos|resultados? comprovados?)/i;
  if (claimsCase.test(text)) {
    text = 'Ainda não tenho cases aprovados para citar por aqui. O Jeferson pode apresentar exemplos e o processo no briefing ou na call. Qual é o seu contexto hoje?';
    changed = true;
  }
  const qIndex = text.indexOf('?');
  if (qIndex !== -1 && text.indexOf('?', qIndex + 1) !== -1) {
    // mantém só a primeira pergunta (uma por vez)
    const first = text.slice(0, qIndex + 1);
    const lead = first.lastIndexOf('. ') >= 0 ? first : first;
    text = lead.trim();
    changed = true;
  }
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [text];
  if (sentences.length > 4) {
    text = sentences.slice(0, 4).join('').trim();
    changed = true;
  }
  return { text, changed };
}

async function buildSlots(env: Env, history: Array<{ role: string; content: string }>): Promise<Record<string, string>> {
  const slots: Record<string, string> = {};
  const ids = playbook.briefing_slots.map((x) => x.id);
  const visitor = history.filter((m) => m.role === 'user').map((m) => m.content).join(' | ').slice(0, 1200);
  if (env.AI && visitor) {
    try {
      const out = await env.AI.run(MODEL_GENERATIVE, {
        messages: [
          {
            role: 'system',
            content: `Extraia da conversa um briefing em JSON com as chaves: ${ids.join(', ')}. Use somente o que o visitante disse; se não disse, use "". Responda apenas o JSON.`,
          },
          { role: 'user', content: history.slice(-12).map((m) => `${m.role}: ${m.content}`).join('\n').slice(0, 3000) },
        ],
        max_tokens: 500,
        temperature: 0,
      });
      const raw = out?.response ?? '';
      const parsed = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1)) as Record<string, unknown>;
      for (const id of ids) if (typeof parsed[id] === 'string') slots[id] = (parsed[id] as string).slice(0, 240);
    } catch (e: unknown) {
      void e;
    }
  }
  if (!slots.objetivo) slots.objetivo = visitor.slice(0, 240);
  return slots;
}

function retrieveHasMatch(query: string): boolean {
  const norm = normalizeText(query);
  return (ragData.services as ServiceNode[]).some((svc) => svc.synonyms.some((syn) => norm.includes(normalizeText(syn))));
}

function sanitizeSourcePage(raw: unknown): string {
  if (typeof raw !== 'string') return 'testar-agentes';
  const cleaned = raw.replace(/[^a-zA-Z0-9/_#.-]/g, '').slice(0, 120);
  return cleaned || 'testar-agentes';
}

function buildBriefingText(params: {
  name: string;
  whatsapp: string;
  mode: string;
  intent: string;
  sourcePage: string;
  services: ServiceNode[];
  lastMessage: string;
}): string {
  const svcNames = params.services.map((s) => s.name).join(' + ');
  return [
    `Olá Jeferson! Vim pelo Testar Agentes (${params.mode === 'chatbot' ? 'Chatbot Estruturado' : 'Agente Generativo'}).`,
    `Origem: ${params.sourcePage}`,
    `Nome: ${params.name}`,
    `WhatsApp: ${params.whatsapp}`,
    `Foco (${params.intent}): ${svcNames}`,
    `Resumo inicial: ${params.lastMessage.slice(0, 180)}`,
  ].join('\n');
}

async function persistLeadToSupabase(
  env: Env,
  payload: Record<string, unknown>
): Promise<boolean> {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) return false;
  try {
    const res = await fetch(`${env.SUPABASE_URL.replace(/\/$/, '')}/rest/v1/jeffrydev_leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch (e: unknown) {
    void e;
    return false;
  }
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export const onRequestPost = async (context: { request: Request; env: Env }): Promise<Response> => {
  let body: ChatRequest;
  try {
    body = (await context.request.json()) as ChatRequest;
  } catch (e: unknown) {
    void e;
    return jsonResponse({ error: 'JSON inválido.' }, 400);
  }

  const mode = body.mode === 'chatbot' ? 'chatbot' : 'generative';
  const message = sanitizeMessage(body.message);
  const turn = Math.min(Math.max(Number(body.turn) || 1, 1), MAX_TURNS);
  const sourcePage = sanitizeSourcePage(body.sourcePage);
  const lead = isValidLead(body.lead);
  // Widget "Falar com Agente": o lead é pedido pela interface, sem bloquear a conversa.
  const isSupport = body.channel === 'support';

  if (body.action === 'brief') {
    const hist = (Array.isArray(body.history) ? body.history : []).slice(-12).map((m) => ({
      role: m?.role === 'assistant' ? 'assistant' : 'user',
      content: sanitizeMessage(m?.content),
    }));
    return jsonResponse({ slots: await buildSlots(context.env, hist), labels: playbook.briefing_slots });
  }

  if (!message) {
    return jsonResponse({ error: 'Mensagem vazia.' }, 400);
  }

  // Orient 1: Anti-Jailbreaking Guardrail
  if (detectJailbreak(message)) {
    return jsonResponse({
      reply:
        'Sou um agente focado exclusivamente nos serviços de tecnologia, automação e IA de Jeferson Amorim. Como posso ajudar seu projeto hoje (ex.: Sites, SaaS, Automação ERP/CRM ou Agentes de IA)?',
      turn,
      maxTurns: MAX_TURNS,
      intent: 'suporte',
      guardrailTriggered: true,
      requireLead: !isSupport && !lead.ok && turn >= 2,
      checkmate: false,
      quickReplies: ['Sites & Landing Pages', 'Agentes de IA', 'Automação ERP/CRM'],
    });
  }

  // Orient 2: Ontological RAG lookup
  const d1Match = isSupport ? await retrieveFromD1(context.env, message) : null;
  const lexical = retrieveServices(message, body.selectedService);
  // Lane: sem correspondência, não assume serviço; pergunta o objetivo.
  const matchedServices = isSupport
    ? (d1Match && d1Match.length > 0 ? d1Match : (retrieveHasMatch(message) ? lexical : []))
    : lexical;
  const intent = classifyIntent(message);

  // Decide 1: Lead gate at Turn >= 2
  if (!isSupport && !lead.ok && turn >= 2) {
    return jsonResponse({
      reply:
        'Antes de aprofundarmos sua arquitetura, me informe seu Nome e WhatsApp abaixo para eu personalizar o atendimento e gerar seu briefing ao final.',
      turn,
      maxTurns: MAX_TURNS,
      intent,
      requireLead: true,
      checkmate: false,
      matchedServices: matchedServices.map((s) => ({ slug: s.slug, name: s.name })),
    });
  }

  // Decide 2: Checkmate at Turn 6 or explicit closing signal with lead captured
  const wantsToStart = /(quero comecar|iniciar projeto|fechar|vamos fazer|contratar|orcamento)/.test(
    normalizeText(message)
  );
  const isCheckmate = turn >= MAX_TURNS || (lead.ok && turn >= 4 && wantsToStart);

  if (isCheckmate && lead.ok) {
    const briefingText = buildBriefingText({
      name: lead.name,
      whatsapp: lead.whatsapp,
      mode,
      intent,
      sourcePage,
      services: matchedServices,
      lastMessage: message,
    });
    const saved = await persistLeadToSupabase(context.env, {
      name: lead.name,
      whatsapp: lead.whatsapp,
      agent_mode: mode,
      intent,
      service_slugs: matchedServices.map((s) => s.slug),
      briefing: briefingText,
      turns_count: turn,
      source_page: sourcePage,
    });
    const whatsappUrl = `https://wa.me/${ragData.brand.whatsapp}?text=${encodeURIComponent(briefingText)}`;
    return jsonResponse({
      reply: `Gostou do nosso Agente, ${lead.name}? Já temos seu contato (${lead.whatsapp}) e o resumo técnico pronto. Vamos começar a criar o seu projeto agora mesmo!`,
      turn,
      maxTurns: MAX_TURNS,
      intent,
      leadCaptured: true,
      leadSavedToDb: saved,
      checkmate: true,
      briefing: {
        name: lead.name,
        whatsapp: lead.whatsapp,
        services: matchedServices.map((s) => s.name),
        intent,
        summary: briefingText,
        whatsappUrl,
      },
    });
  }

  // Act: Call Cloudflare Workers AI (with deterministic fallback if AI binding is absent)
  const ragContext = (matchedServices.length === 0
    ? ['Nenhum serviço específico identificado ainda: pergunte o objetivo da pessoa antes de oferecer algo.']
    : matchedServices.map(
      (s) =>
        {
          const fit = (fitData.services as Record<string, { serve_para: string; nao_inclui: string[]; perguntas: string[] }>)[s.id];
          return `SERVIÇO: ${s.name} (${s.pillar})\nRESUMO: ${s.summary}\nSERVE PARA: ${fit?.serve_para ?? ''}\nENTREGÁVEIS: ${s.deliverables.join('; ')}\nNÃO INCLUI: ${(fit?.nao_inclui ?? []).join('; ')}\nLIMITE: ${s.boundaries}\nPERGUNTAS ÚTEIS: ${(fit?.perguntas ?? []).join(' | ')}`;
        }
    ))
    .join('\n\n');
  const picked = pickSkills(message, turn);

  const systemPrompt =
    isSupport
      ? `${playbook.identity}\nEstágio da conversa: ${picked.stage}.\nComo agir agora: ${picked.skills.join(' ')}\nContexto:\n${ragContext}`
      : mode === 'chatbot'
      ? `Você é o Assistente de Triagem de Jeferson Amorim. Responda em pt-BR, de forma objetiva (máx. 3 frases), usando APENAS os dados do contexto abaixo. Nunca invente preços ou prazos fixos. Contexto:\n${ragContext}`
      : `Você é o agente de IA consultivo de Jeferson Amorim (Vendas, Comercial e Suporte). Nunca se apresente como humano. Responda em pt-BR de forma natural, empática e técnica (máx. 4 frases), usando APENAS o contexto abaixo. Nunca invente preços ou prazos fixos e conduza o visitante ao briefing. Contexto:\n${ragContext}`;

  let reply = '';
  if (context.env.AI) {
    try {
      const model = mode === 'chatbot' ? MODEL_FAST : MODEL_GENERATIVE;
      const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
      const aiRes = await context.env.AI.run(model, {
        messages: [
          { role: 'system', content: systemPrompt },
          ...history,
          { role: 'user', content: message },
        ],
        max_tokens: 280,
        temperature: mode === 'chatbot' ? 0.2 : 0.5,
      });
      if (aiRes?.response) {
        reply = isSupport ? enforceReply(aiRes.response).text : aiRes.response.trim();
      }
    } catch (e: unknown) {
      void e;
    }
  }

  if (!reply) {
    const primary = matchedServices[0];
    reply = !primary
      ? 'Oi! Sou a Lane, agente de IA do Jeferson. Me conta: qual é o objetivo do seu projeto ou o problema que você quer resolver?'
      : `Em **${primary.name}**, entregamos ${primary.deliverables.slice(0, 2).join(' e ').toLowerCase()}. ${primary.summary} Qual é o principal objetivo do seu projeto hoje?`;
  }

  return jsonResponse({
    reply,
    turn,
    maxTurns: MAX_TURNS,
    intent,
    requireLead: false,
    checkmate: false,
    matchedServices: matchedServices.map((s) => ({ slug: s.slug, name: s.name, url: s.url })),
    quickReplies:
      mode === 'chatbot'
        ? ['Quais entregáveis inclui?', 'Como funciona o processo?', 'Quero iniciar meu projeto']
        : undefined,
  });
};
