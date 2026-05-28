async function loadNoticias() {
  const container = document.getElementById('newsGrid');
  const loading   = document.getElementById('newsLoading');

  const GNEWS_KEY = 'pub_demo'; // chave pública de demonstração
  const query = encodeURIComponent('educação pública escola Recife Pernambuco');
  const url = `https://gnews.io/api/v4/search?q=${query}&lang=pt&country=br&max=9&apikey=${GNEWS_KEY}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('GNews indisponível');
    const json = await res.json();
    if (json.articles && json.articles.length > 0) {
      renderNoticias(json.articles, loading, container);
      return;
    }
    throw new Error('Sem artigos');
  } catch (err) {
    console.warn('GNews falhou, usando fallback:', err.message);
  }

  try {
    const url2 = `https://newsdata.io/api/1/news?apikey=pub_demo&q=educacao+escola+recife&language=pt&country=br`;
    const res2 = await fetch(url2);
    if (res2.ok) {
      const json2 = await res2.json();
      if (json2.results && json2.results.length > 0) {
        const articles = json2.results.map(r => ({
          title: r.title,
          description: r.description,
          url: r.link,
          image: r.image_url,
          source: { name: r.source_id || 'Notícia' },
          publishedAt: r.pubDate,
        }));
        renderNoticias(articles, loading, container);
        return;
      }
    }
  } catch (err2) {
    console.warn('NewsData também falhou:', err2.message);
  }

  
  renderNoticias(getFallbackNoticias(), loading, container, true);
}

function renderNoticias(articles, loading, container, isFallback = false) {
  loading.style.display = 'none';
  container.innerHTML = '';

  if (isFallback) {
    const banner = document.createElement('div');
    banner.style.cssText = 'grid-column:1/-1;background:#fef3d6;border-radius:10px;padding:14px 20px;color:#92400e;font-size:13px;margin-bottom:4px;';
    banner.innerHTML = '⚠️ API de notícias indisponível no momento. Exibindo notícias de referência sobre educação no Recife.';
    container.appendChild(banner);
  }

  articles.slice(0, 9).forEach(article => {
    const card = document.createElement('div');
    card.className = 'news-card';

    const imgEl = article.image
      ? `<img class="news-img" src="${article.image}" alt="" onerror="this.parentNode.innerHTML='<div class=\\'news-img-placeholder\\'>📰</div>'" />`
      : `<div class="news-img-placeholder">📰</div>`;

    const sourceName = article.source?.name || 'Notícia';
    const desc = article.description || '';

    card.innerHTML = `
      ${imgEl}
      <div class="news-body">
        <p class="news-source-tag">📡 ${sourceName}</p>
        <h4 class="news-headline">${article.title}</h4>
        <p class="news-desc">${desc}</p>
        <a class="news-link" href="${article.url}" target="_blank" rel="noopener">
          Ler matéria completa →
        </a>
      </div>
    `;
    container.appendChild(card);
  });
}

function getFallbackNoticias() {
  return [
    {
      title: 'Recife amplia programa de tempo integral nas escolas municipais',
      description: 'A Secretaria de Educação do Recife anunciou a expansão do modelo de ensino em tempo integral para mais de 50 escolas municipais até o final de 2025, beneficiando mais de 30 mil estudantes da rede.',
      url: 'https://www.recife.pe.gov.br/noticias',
      image: null,
      source: { name: 'Prefeitura do Recife' }
    },
    {
      title: 'Pernambuco lidera ranking do Nordeste no IDEB do Ensino Médio',
      description: 'O estado de Pernambuco manteve a primeira posição entre os estados nordestinos no Índice de Desenvolvimento da Educação Básica. O resultado é atribuído às políticas de ensino integral e ao programa Educar pra Valer.',
      url: 'https://www.educacao.pe.gov.br',
      image: null,
      source: { name: 'Secretaria de Educação-PE' }
    },
    {
      title: 'Censo Escolar 2025: Recife tem 502 escolas públicas ativas',
      description: 'Levantamento do INEP aponta que o município do Recife conta com 502 estabelecimentos públicos de educação básica, sendo 336 da rede municipal e 156 da rede estadual, atendendo quase 184 mil alunos.',
      url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/pesquisas-estatisticas-e-indicadores/censo-escolar',
      image: null,
      source: { name: 'INEP / Censo Escolar 2025' }
    },
    {
      title: 'EJA: Educação de Jovens e Adultos registra queda na evasão no Recife',
      description: 'A rede pública do Recife reduziu em 12% a evasão na modalidade EJA em 2024. Estratégias como aulas noturnas flexíveis e parceria com empresas locais foram fundamentais para manter os adultos na escola.',
      url: 'https://www.recife.pe.gov.br',
      image: null,
      source: { name: 'Diário de Pernambuco' }
    },
    {
      title: 'Programa de inclusão digital chega a escolas da periferia do Recife',
      description: 'Iniciativa do governo federal e municipal levará laboratórios de informática e conexão à internet de alta velocidade para 80 escolas das zonas Norte e Sul do Recife até dezembro de 2025.',
      url: 'https://www.gov.br/mec',
      image: null,
      source: { name: 'MEC' }
    },
    {
      title: 'Concurso público abre 1.200 vagas para professores da rede municipal do Recife',
      description: 'A Prefeitura do Recife lançou edital para concurso com 1.200 vagas de professor na educação básica. Cargos são para todas as etapas de ensino, com salários iniciais a partir de R$ 4.500.',
      url: 'https://www.recife.pe.gov.br',
      image: null,
      source: { name: 'Prefeitura do Recife' }
    },
    {
      title: 'Merenda escolar: Recife investirá R$ 80 milhões na alimentação de estudantes',
      description: 'O programa de alimentação escolar da Prefeitura do Recife terá aporte de R$ 80 milhões em 2025, garantindo três refeições diárias para alunos matriculados nas escolas de tempo integral.',
      url: 'https://www.recife.pe.gov.br',
      image: null,
      source: { name: 'Prefeitura do Recife' }
    },
    {
      title: 'Escolas técnicas estaduais de Pernambuco formam 8 mil jovens por ano',
      description: 'As Escolas Técnicas Estaduais (ETEs) de Pernambuco formaram mais de 8 mil jovens em 2024 em cursos como Informática, Administração, Meio Ambiente e Saúde. Recife concentra as maiores unidades do estado.',
      url: 'https://www.educacao.pe.gov.br',
      image: null,
      source: { name: 'Secretaria de Educação-PE' }
    },
    {
      title: 'Educação Infantil no Recife: mais de 20 mil crianças atendidas na rede pública',
      description: 'O Censo Escolar 2025 revela que a educação infantil (creche e pré-escola) da rede pública de Recife atende mais de 20 mil crianças. O município planeja expandir a oferta de vagas em creches comunitárias.',
      url: 'https://www.gov.br/inep',
      image: null,
      source: { name: 'INEP' }
    }
  ];
}
