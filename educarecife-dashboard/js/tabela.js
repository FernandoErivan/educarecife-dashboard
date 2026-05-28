const PAGE_SIZE = 20;
let currentPage = 1;
let filteredData = [];

function initTabela() {
  filteredData = [...ESCOLAS_DATA];

  const bairros = [...new Set(ESCOLAS_DATA.map(e => e.bairro))].sort();
  const sel = document.getElementById('filterBairro');
  bairros.forEach(b => {
    const opt = document.createElement('option');
    opt.value = b;
    opt.textContent = b.charAt(0) + b.slice(1).toLowerCase();
    sel.appendChild(opt);
  });

  document.getElementById('searchInput').addEventListener('input', applyFilters);
  document.getElementById('filterDep').addEventListener('change', applyFilters);
  document.getElementById('filterBairro').addEventListener('change', applyFilters);

  renderTabela();
}

function applyFilters() {
  const q     = document.getElementById('searchInput').value.trim().toLowerCase();
  const dep   = document.getElementById('filterDep').value;
  const bairro = document.getElementById('filterBairro').value;

  filteredData = ESCOLAS_DATA.filter(e => {
    const matchQ = !q ||
      e.nome.toLowerCase().includes(q) ||
      e.bairro.toLowerCase().includes(q);
    const matchDep = !dep || String(e.tp_dep) === dep;
    const matchB   = !bairro || e.bairro === bairro;
    return matchQ && matchDep && matchB;
  });

  currentPage = 1;
  renderTabela();
}

function renderTabela() {
  const tbody  = document.getElementById('escolaBody');
  const count  = document.getElementById('filterCount');
  const pagDiv = document.getElementById('pagination');
  const total  = filteredData.length;
  const pages  = Math.ceil(total / PAGE_SIZE);
  const slice  = filteredData.slice((currentPage-1)*PAGE_SIZE, currentPage*PAGE_SIZE);

  count.textContent = `${total.toLocaleString('pt-BR')} escola${total !== 1 ? 's' : ''}`;

  tbody.innerHTML = '';
  if (slice.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--text2)">Nenhuma escola encontrada.</td></tr>`;
  } else {
    slice.forEach(e => {
      const dep = e.tp_dep === 2
        ? '<span class="badge badge-estadual">Estadual</span>'
        : '<span class="badge badge-municipal">Municipal</span>';
      const row = document.createElement('tr');
      row.innerHTML = `
        <td title="${e.nome}">${e.nome.length > 45 ? e.nome.slice(0,43)+'…' : e.nome}</td>
        <td>${e.bairro.charAt(0)+e.bairro.slice(1).toLowerCase()}</td>
        <td>${dep}</td>
        <td><strong>${e.qt_bas.toLocaleString('pt-BR')}</strong></td>
        <td>${e.qt_inf > 0 ? e.qt_inf.toLocaleString('pt-BR') : '—'}</td>
        <td>${e.qt_fund > 0 ? e.qt_fund.toLocaleString('pt-BR') : '—'}</td>
        <td>${e.qt_med > 0 ? e.qt_med.toLocaleString('pt-BR') : '—'}</td>
        <td>${e.qt_eja > 0 ? e.qt_eja.toLocaleString('pt-BR') : '—'}</td>
      `;
      tbody.appendChild(row);
    });
  }

  pagDiv.innerHTML = '';
  if (pages <= 1) return;

  const makeBtn = (label, page, disabled = false, active = false) => {
    const btn = document.createElement('button');
    btn.className = 'page-btn' + (active ? ' active' : '');
    btn.textContent = label;
    btn.disabled = disabled;
    if (!disabled) btn.addEventListener('click', () => { currentPage = page; renderTabela(); });
    return btn;
  };

  pagDiv.appendChild(makeBtn('«', 1, currentPage === 1));
  pagDiv.appendChild(makeBtn('‹', currentPage - 1, currentPage === 1));

  const start = Math.max(1, currentPage - 2);
  const end   = Math.min(pages, currentPage + 2);
  for (let p = start; p <= end; p++) {
    pagDiv.appendChild(makeBtn(p, p, false, p === currentPage));
  }

  pagDiv.appendChild(makeBtn('›', currentPage + 1, currentPage === pages));
  pagDiv.appendChild(makeBtn('»', pages, currentPage === pages));
}
