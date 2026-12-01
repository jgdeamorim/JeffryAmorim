# Maxel — mapa da referência

- Origem: https://maxel.foxcreation.net/
- Captura: 2026-12-01
- Escopo: páginas e recursos estáticos do mesmo domínio referenciados pelas páginas HTML e pelas folhas CSS.
- Inventário medido: 89 arquivos extraídos (README excluído), 6.393.370 bytes (15 HTML, 10 CSS, 6 JS, 45 imagens JPG/PNG e 13 fontes WOFF/WOFF2).

## Páginas HTML

| Arquivo | Conteúdo indicado pelo título |
|---|---|
| `index.html` | Home |
| `about.html` | About Me |
| `service.html` | Services |
| `service-detail.html` | Service Details |
| `portfolio.html` | Portfolio |
| `portfolio-detail.html` | Portfolio Single |
| `career.html` | Career |
| `pricing.html` | Pricing |
| `testimonial.html` | Testimonials |
| `faq.html` | FAQ |
| `blog.html` | Blog |
| `single-post.html` | Single Post |
| `contact.html` | Contact |
| `404.html` | 404 |
| `coming-soon.html` | Coming Soon |

## Recursos

- `assets/css/`: `main.css`, `responsive.css`, `fonts.css` e CSS vendor (Bootstrap, Animate, Font Awesome e Swiper).
- `assets/js/`: `script.js`, `form-script.js`, `swiper-script.js` e vendor (jQuery 3.7.1, Bootstrap Bundle e Swiper).
- `assets/images/`: logotipo, favicon, ícones, fotos, imagens de projetos, clientes e depoimentos.
- `assets/webfonts/`: Poppins, Roboto e Font Awesome.

## Limites e verificação

- O formulário da home aponta para `assets/php/form-validation.php` (`index.html:915`). Esse endpoint não é arquivo estático: uma consulta HTTP HEAD retornou `405` e `application/json`. Não enviei dados nem submeti formulários; o endpoint não foi extraído.
- Links sociais e o iframe do Google Maps apontam para serviços externos e não foram espelhados.
- O conteúdo foi baixado para referência de layout/estrutura; a licença para reutilização de texto, identidade visual ou imagens não foi verificada.
- A cópia inicial isolada também está em `../../maxel-reference.html`.
