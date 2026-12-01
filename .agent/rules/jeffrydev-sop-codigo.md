# Regra: SOP de Código & Segurança (`jeffrydev`)

- Preservar `public/` intacto como destino estático do Cloudflare Pages até validação visual e de licença.
- `apps/web/` usa React 19.3 + TypeScript estrito + Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`).
- Nunca commitar `.env`, chaves privadas ou `.aws/`.
- Sempre rodar `node tests/site-smoke.test.mjs` e `npm --prefix apps/web run build` antes de commitar.
