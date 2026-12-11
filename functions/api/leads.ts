interface Env {
  DB?: { prepare: (sql: string) => { bind: (...v: unknown[]) => { run: () => Promise<unknown> } } };
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
}

interface LeadPayload {
  name?: string;
  whatsapp?: string;
  serviceSlug?: string;
  serviceName?: string;
  sourcePage?: string;
  briefing?: string;
}

const WHATSAPP_NUMBER = '5527999652302';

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
  let body: LeadPayload;
  try {
    body = (await context.request.json()) as LeadPayload;
  } catch (e: unknown) {
    void e;
    return jsonResponse({ error: 'JSON inválido.' }, 400);
  }

  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
  const whatsapp = typeof body.whatsapp === 'string' ? body.whatsapp.replace(/\D/g, '') : '';
  const serviceSlug = typeof body.serviceSlug === 'string' ? body.serviceSlug.replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 120) : '';
  const serviceName = typeof body.serviceName === 'string' ? body.serviceName.trim().slice(0, 120) : 'Consultoria';
  const sourcePage = typeof body.sourcePage === 'string'
    ? body.sourcePage.replace(/[^a-zA-Z0-9/_#.-]/g, '').slice(0, 120) || 'service_consultoria'
    : 'service_consultoria';

  if (name.length < 2 || whatsapp.length < 10 || whatsapp.length > 13) {
    return jsonResponse({ error: 'Informe nome válido e WhatsApp com DDD.' }, 400);
  }

  const extra = typeof body.briefing === 'string' ? body.briefing.replace(/[\u0000-\u001f\u007f]/g, ' ').slice(0, 1500) : '';
  const briefing = extra || [
    `Olá Jeferson! Quero solicitar consultoria em ${serviceName}.`,
    `Origem: ${sourcePage}`,
    `Nome: ${name}`,
    `WhatsApp: ${whatsapp}`,
  ].join('\n');

  let saved = false;
  if (context.env.DB) {
    try {
      await context.env.DB.prepare(
        'INSERT INTO jeffrydev_leads (name, whatsapp, service_slug, source_page, briefing) VALUES (?, ?, ?, ?, ?)'
      ).bind(name, whatsapp, serviceSlug, sourcePage, briefing).run();
      saved = true;
    } catch (e: unknown) {
      void e;
    }
  }
  if (!saved && context.env.SUPABASE_URL && context.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const res = await fetch(`${context.env.SUPABASE_URL.replace(/\/$/, '')}/rest/v1/jeffrydev_leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: context.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${context.env.SUPABASE_SERVICE_ROLE_KEY}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          name,
          whatsapp,
          agent_mode: 'service_form',
          intent: 'vendas',
          service_slugs: serviceSlug ? [serviceSlug] : [],
          briefing,
          turns_count: 1,
          source_page: sourcePage,
        }),
      });
      saved = res.ok;
    } catch (e: unknown) {
      void e;
      saved = false;
    }
  }

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(briefing)}`;
  return jsonResponse({ ok: true, saved, whatsappUrl });
};
