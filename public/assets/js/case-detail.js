(() => {
  const CASES = {
    'adsentice-corporate': {
      title: 'Site Corporativo — Adsentice',
      breadcrumb: 'Site Corporativo — Adsentice',
      client: 'Adsentice',
      solution: 'Site Corporativo & SEO',
      timeline: '4 Semanas',
      segment: 'Martech / SaaS',
      image: './assets/images/cases/case-corporate-adsentice.webp',
      alt: 'Print completo do Site Corporativo Adsentice',
      overview: [
        'Desenvolvimento do portal institucional da Adsentice com foco em posicionamento B2B, clareza de proposta de valor para negócios locais e arquitetura preparada para conversão.',
        'Interface responsiva com hierarquia visual moderna, carregamento otimizado e estrutura semântica para buscadores e mecanismos de resposta.'
      ],
      challenge: [
        'Traduzir uma plataforma de inteligência de marketing multi-módulo em uma narrativa direta para donos de negócios locais e agências.',
        'Estruturamos seções modulares de benefícios, prova técnica e funil de entrada sem fricção.'
      ]
    },
    'adsentice-saas': {
      title: 'Painel de Produto SaaS — Adsentice',
      breadcrumb: 'Painel SaaS — Adsentice',
      client: 'Adsentice',
      solution: 'UI/UX & Dashboard SaaS',
      timeline: '6 Semanas',
      segment: 'SaaS / Analytics',
      image: './assets/images/cases/case-dashboard-saas-adsentice.webp',
      alt: 'Dashboard SaaS de Analytics Adsentice',
      overview: [
        'Interface de painel analítico dark-mode para acompanhamento de visibilidade local, impressões no Google Maps, cliques orgânicos e alertas competitivos.',
        'Projetado para leitura rápida de KPIs, tabelas comparativas de concorrentes e plano de ação assistido por IA.'
      ],
      challenge: [
        'Consolidar múltiplos sinais de SEO local, GMB e concorrência sem sobrecarregar o usuário.',
        'Criamos uma hierarquia de cards de KPI, gráfico de tendência e checklist acionável em uma única tela.'
      ]
    },
    'bbqcarioca': {
      title: 'Landing Page de Alta Conversão — BBQ do Carioca',
      breadcrumb: 'BBQ do Carioca (bbqcarioca.work)',
      client: 'BBQ do Carioca',
      solution: 'Landing Page, SEO/GEO & Edge',
      timeline: '2 Semanas',
      segment: 'Gastronomia & Eventos',
      image: './assets/images/cases/case-bbqcarioca.webp',
      alt: 'Print completo da página BBQ do Carioca (bbqcarioca.work)',
      overview: [
        'Landing page de alta conversão para o BBQ do Carioca (bbqcarioca.work) com Dashboard de Membros, dados estruturados JSON-LD e publicação na Cloudflare Edge.',
        'Construída com foco em velocidade extrema, estética forte da marca e conversão direta via WhatsApp.'
      ],
      challenge: [
        'Unir apelo visual gastronômico, clareza de agenda/serviços e indexação local em buscadores e IAs.',
        'Entregamos uma página leve com SEO/GEO técnico, schema estruturado e fluxo de contato imediato.'
      ]
    },
    'hypershoes': {
      title: 'Plataforma de E-Commerce — Hypershoes',
      breadcrumb: 'E-Commerce — Hypershoes',
      client: 'Hypershoes',
      solution: 'Plataforma E-Commerce',
      timeline: '5 Semanas',
      segment: 'Varejo / Calçados',
      image: './assets/images/cases/case-ecommerce-hypershoes.webp',
      alt: 'Print completo da plataforma E-Commerce Hypershoes',
      overview: [
        'Loja virtual moderna para o segmento de calçados e streetwear com vitrine de alta conversão, filtros rápidos e experiência mobile-first.',
        'Arquitetura focada em velocidade de navegação, destaque de lançamentos e checkout enxuto.'
      ],
      challenge: [
        'Reduzir o atrito entre a descoberta do produto na vitrine e a finalização do pedido em dispositivos móveis.',
        'Organizamos coleções visuais claras, cards responsivos e carregamento otimizado de imagens.'
      ]
    }
  };

  const params = new URLSearchParams(window.location.search);
  const key = params.get('case') || 'bbqcarioca';
  const data = CASES[key] || CASES['bbqcarioca'];

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  document.title = `${data.title} — Jeferson Amorim`;
  setText('case-hero-title', data.title);
  setText('case-breadcrumb-current', data.breadcrumb);
  setText('case-meta-client', data.client);
  setText('case-meta-solution', data.solution);
  setText('case-meta-timeline', data.timeline);
  setText('case-meta-segment', data.segment);

  const img = document.getElementById('case-showcase-img');
  if (img) {
    img.src = data.image;
    img.alt = data.alt;
  }

  const overviewEl = document.getElementById('case-overview-content');
  if (overviewEl) {
    overviewEl.innerHTML = data.overview.map((p) => `<p>${p}</p>`).join('');
  }

  const challengeEl = document.getElementById('case-challenge-content');
  if (challengeEl) {
    const list = challengeEl.querySelector('.portfolio-detail__list-group');
    const paragraphs = data.challenge.map((p) => `<p>${p}</p>`).join('');
    if (list) {
      challengeEl.innerHTML = paragraphs + list.outerHTML;
    } else {
      challengeEl.innerHTML = paragraphs;
    }
  }
})();
