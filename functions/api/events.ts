interface Env {
  DB?: { prepare: (sql: string) => { bind: (...v: unknown[]) => { run: () => Promise<unknown> } } };
}

const PAGES = new Set(['bio']);
const TABS = new Set(['links', 'servicos', 'projetos']);
const LINK_RE = /^[a-z0-9][a-z0-9._\/-]{0,59}$/;

// Registra apenas: página, identificador do link, aba e data. Nada de IP, user-agent ou cookie.
export const onRequestPost = async (context: { request: Request; env: Env }): Promise<Response> => {
  const empty = (status: number) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });
  let body: { page?: string; link?: string; tab?: string };
  try {
    body = JSON.parse(await context.request.text());
  } catch {
    return empty(400);
  }
  const page = String(body.page || '');
  const link = String(body.link || '');
  const tab = body.tab ? String(body.tab) : null;
  if (!PAGES.has(page) || !LINK_RE.test(link) || (tab && !TABS.has(tab))) return empty(400);
  if (!context.env.DB) return empty(204);
  try {
    await context.env.DB.prepare('INSERT INTO jeffrydev_events (page, link, tab) VALUES (?, ?, ?)')
      .bind(page, link, tab)
      .run();
  } catch {
    // métricas nunca devem afetar o visitante
  }
  return empty(204);
};
