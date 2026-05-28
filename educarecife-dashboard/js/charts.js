const COLORS = {
  coral:   '#e05c2a',
  blue:    '#2a5fa8',
  yellow:  '#f5a623',
  green:   '#2e7d52',
  purple:  '#7c3aed',
  teal:    '#0891b2',
  bg:      '#f4f1ec',
};

const PALETTE = [
  '#2a5fa8','#e05c2a','#f5a623','#2e7d52','#7c3aed',
  '#0891b2','#c0392b','#16a34a','#d97706','#6b21a8'
];


Chart.defaults.font.family = "'DM Sans', sans-serif";
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.padding = 16;

function buildCharts() {
  const data = ESCOLAS_DATA;

  const totalInf    = data.reduce((a, e) => a + e.qt_inf, 0);
  const totalFundAI = data.reduce((a, e) => a + e.qt_fund_ai, 0);
  const totalFundAF = data.reduce((a, e) => a + e.qt_fund_af, 0);
  const totalMed    = data.reduce((a, e) => a + e.qt_med, 0);
  const totalEja    = data.reduce((a, e) => a + e.qt_eja, 0);

  new Chart(document.getElementById('chartEtapas'), {
    type: 'bar',
    data: {
      labels: ['Ed. Infantil', 'Fund. Anos Iniciais', 'Fund. Anos Finais', 'Ensino Médio', 'EJA'],
      datasets: [{
        label: 'Matrículas',
        data: [totalInf, totalFundAI, totalFundAF, totalMed, totalEja],
        backgroundColor: [COLORS.teal, COLORS.blue, COLORS.purple, COLORS.coral, COLORS.yellow],
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.parsed.y.toLocaleString('pt-BR')} alunos`
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: '#e8e4dc' },
          ticks: {
            callback: v => v >= 1000 ? (v/1000).toFixed(0)+'k' : v
          }
        },
        x: { grid: { display: false } }
      }
    }
  });

  const estaduais  = data.filter(e => e.tp_dep === 2).length;
  const municipais = data.filter(e => e.tp_dep === 3).length;
  const outros     = data.filter(e => e.tp_dep !== 2 && e.tp_dep !== 3).length;

  new Chart(document.getElementById('chartDep'), {
    type: 'doughnut',
    data: {
      labels: ['Estadual', 'Municipal', 'Federal'],
      datasets: [{
        data: [estaduais, municipais, outros],
        backgroundColor: [COLORS.blue, COLORS.coral, COLORS.green],
        borderWidth: 3,
        borderColor: '#fff',
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.label}: ${ctx.parsed} escolas`
          }
        }
      }
    }
  });

  const bairroMap = {};
  data.forEach(e => {
    if (!bairroMap[e.bairro]) bairroMap[e.bairro] = 0;
    bairroMap[e.bairro] += e.qt_bas;
  });
  const top10bairros = Object.entries(bairroMap)
    .sort((a,b) => b[1] - a[1])
    .slice(0, 10);

  new Chart(document.getElementById('chartBairros'), {
    type: 'bar',
    data: {
      labels: top10bairros.map(b => b[0]),
      datasets: [{
        label: 'Alunos',
        data: top10bairros.map(b => b[1]),
        backgroundColor: PALETTE,
        borderRadius: 5,
        borderSkipped: false,
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.parsed.x.toLocaleString('pt-BR')} alunos`
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: '#e8e4dc' },
          ticks: { callback: v => v >= 1000 ? (v/1000).toFixed(0)+'k' : v }
        },
        y: { grid: { display: false } }
      }
    }
  });

  const top10escolas = [...data]
    .sort((a, b) => b.qt_bas - a.qt_bas)
    .slice(0, 10);

  const nomesAbrev = top10escolas.map(e => {
    const n = e.nome.replace(/^(ESCOLA (MUNICIPAL|DE REFERENCIA EM ENSINO (FUNDAMENTAL|MEDIO|FUNDAMENTAL E MEDIO)|TECNICA ESTADUAL)|EMTI|COLEGIO|CENTRO|IFPE|CMEI)\s*/i, '');
    return n.length > 38 ? n.slice(0, 36) + '…' : n;
  });

  new Chart(document.getElementById('chartTopEscolas'), {
    type: 'bar',
    data: {
      labels: nomesAbrev,
      datasets: [{
        label: 'Matrículas',
        data: top10escolas.map(e => e.qt_bas),
        backgroundColor: top10escolas.map(e =>
          e.tp_dep === 2 ? COLORS.blue : COLORS.coral
        ),
        borderRadius: 5,
        borderSkipped: false,
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: ctx => top10escolas[ctx[0].dataIndex].nome,
            label: ctx => ` ${ctx.parsed.x.toLocaleString('pt-BR')} matrículas`
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: '#e8e4dc' },
          ticks: { callback: v => v >= 1000 ? (v/1000).toFixed(0)+'k' : v }
        },
        y: { grid: { display: false }, ticks: { font: { size: 12 } } }
      }
    }
  });

  const mun = data.filter(e => e.tp_dep === 3);
  const est = data.filter(e => e.tp_dep === 2);

  const soma = arr => ({
    inf:    arr.reduce((a,e) => a+e.qt_inf, 0),
    fundAI: arr.reduce((a,e) => a+e.qt_fund_ai, 0),
    fundAF: arr.reduce((a,e) => a+e.qt_fund_af, 0),
    med:    arr.reduce((a,e) => a+e.qt_med, 0),
    eja:    arr.reduce((a,e) => a+e.qt_eja, 0),
  });

  const smun = soma(mun);
  const sest = soma(est);

  const etapasLabels = ['Ed. Infantil', 'Fund. AI', 'Fund. AF', 'Ens. Médio', 'EJA'];

  new Chart(document.getElementById('chartComparativo'), {
    type: 'bar',
    data: {
      labels: etapasLabels,
      datasets: [
        {
          label: 'Municipal',
          data: [smun.inf, smun.fundAI, smun.fundAF, smun.med, smun.eja],
          backgroundColor: COLORS.coral,
          borderRadius: 5,
          borderSkipped: false,
        },
        {
          label: 'Estadual',
          data: [sest.inf, sest.fundAI, sest.fundAF, sest.med, sest.eja],
          backgroundColor: COLORS.blue,
          borderRadius: 5,
          borderSkipped: false,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString('pt-BR')}`
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: '#e8e4dc' },
          ticks: { callback: v => v >= 1000 ? (v/1000).toFixed(0)+'k' : v }
        },
        x: { grid: { display: false } }
      }
    }
  });
}
