# Jeferson Amorim — site pessoal

Base local do site pessoal para `jeffryamorim.pages.dev`. Por decisão do proprietário, a cópia completa do template de referência foi importada em `public/` para personalização gradual. A home já usa o wordmark e a foto de Jeferson; as demais páginas e conteúdos ainda são uma base de trabalho, não uma versão pronta para publicação. A bio mobile-first será uma etapa posterior.

## Cloudflare Pages

- Projeto: `jeffryamorim`
- Pasta de saída: `public/`
- O domínio principal é `jeffryamorim.pages.dev`.
- O alias `bio.jeffryamorim.pages.dev` depende da configuração/deploy Cloudflare da etapa de bio e ainda não está verificado.
- O destino estático é `public/`; o template contém bibliotecas e páginas importadas, inclusive um formulário cuja integração não foi verificada.
- A licença de reutilização do template e de seus ativos ainda não foi confirmada em `reference/maxel/README.md`; não publicar até verificar as permissões e substituir o conteúdo/ativos que não serão usados.
- Nenhum deploy, push ou conexão Git foi feito nesta etapa.

## Verificação local

```sh
python3 -m http.server 8000 --directory public
node tests/site-smoke.test.mjs
```

O repositório GitHub informado pelo proprietário é o único link pessoal confirmado. Contato, redes sociais, depoimentos, métricas e cases aguardam fontes confirmadas. A sigla “CRE” registrada em conversa anterior não foi expandida sem validação.
