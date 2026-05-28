const BACK4APP_CONFIG = {
  appId:      'leRAOAQZphZMJyvmdIrvPADmKP71s4BRRWU8XAED',       
  restApiKey: 'gebmoXPirGDxPfIMPPSzzWbN821e6yVREFaM7ejk',  
  baseUrl:    'https://parseapi.back4app.com/classes/AnotacaoEscola',
};

function getHeaders() {
  return {
    'X-Parse-Application-Id': BACK4APP_CONFIG.appId,
    'X-Parse-REST-API-Key':   BACK4APP_CONFIG.restApiKey,
    'Content-Type':           'application/json',
  };
}

async function fetchAnotacoes() {
  const loading = document.getElementById('crudLoading');
  const list    = document.getElementById('crudList');
  loading.textContent = 'Carregando…';
  loading.style.display = 'block';

  try {
    const res = await fetch(`${BACK4APP_CONFIG.baseUrl}?order=-createdAt&limit=50`, {
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    loading.style.display = 'none';
    renderCrudList(json.results || []);
  } catch (err) {
    loading.textContent = `⚠️ Erro ao conectar ao Back4App: ${err.message}. Configure seu App ID e REST Key no arquivo js/crud.js.`;
    console.error('Back4App error:', err);
  }
}

async function saveAnotacao() {
  const editId   = document.getElementById('editId').value;
  const escola   = document.getElementById('fieldEscola').value.trim();
  const bairro   = document.getElementById('fieldBairro').value.trim();
  const obs      = document.getElementById('fieldObs').value.trim();
  const prioridade = document.getElementById('fieldPrioridade').value;
  const status   = document.getElementById('formStatus');

  if (!escola || !obs) {
    setStatus('Por favor, preencha o nome da escola e a observação.', 'err');
    return;
  }

  const payload = { escola, bairro, obs, prioridade };
  const btnSalvar = document.getElementById('btnSalvar');
  btnSalvar.disabled = true;
  btnSalvar.textContent = 'Salvando…';

  try {
    const isEdit = Boolean(editId);
    const url    = isEdit ? `${BACK4APP_CONFIG.baseUrl}/${editId}` : BACK4APP_CONFIG.baseUrl;
    const method = isEdit ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    setStatus(isEdit ? '✅ Anotação atualizada!' : '✅ Anotação salva!', 'ok');
    resetForm();
    fetchAnotacoes();
  } catch (err) {
    setStatus(`❌ Erro: ${err.message}`, 'err');
    console.error(err);
  } finally {
    btnSalvar.disabled = false;
    btnSalvar.textContent = 'Salvar';
  }
}

async function deleteAnotacao(objectId) {
  if (!confirm('Deseja realmente excluir esta anotação?')) return;

  try {
    const res = await fetch(`${BACK4APP_CONFIG.baseUrl}/${objectId}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    fetchAnotacoes();
  } catch (err) {
    alert(`Erro ao excluir: ${err.message}`);
  }
}

function renderCrudList(items) {
  const list = document.getElementById('crudList');
  list.innerHTML = '';

  if (!items.length) {
    list.innerHTML = '<div class="crud-empty">Nenhuma anotação cadastrada ainda.<br/>Use o formulário ao lado para adicionar.</div>';
    return;
  }

  items.forEach(item => {
    const prioClass = `prio-${item.prioridade || 'baixa'}`;
    const prioLabel = { alta: '🔴 Alta', media: '🟡 Média', baixa: '🟢 Baixa' }[item.prioridade] || 'Baixa';

    const card = document.createElement('div');
    card.className = 'crud-item';
    card.innerHTML = `
      <div class="crud-item-header">
        <p class="crud-item-name">${item.escola}</p>
      </div>
      <p class="crud-item-bairro">📍 ${item.bairro || '—'}</p>
      <p class="crud-item-obs">${item.obs}</p>
      <div class="crud-item-footer">
        <span class="priority-badge ${prioClass}">${prioLabel}</span>
        <div class="crud-actions">
          <button class="btn btn-edit" onclick="startEdit('${item.objectId}')">Editar</button>
          <button class="btn btn-danger" onclick="deleteAnotacao('${item.objectId}')">Excluir</button>
        </div>
      </div>
    `;
    list.appendChild(card);
  });
}

function startEdit(objectId) {
  
  const allCards = document.querySelectorAll('.crud-item');

  fetch(`${BACK4APP_CONFIG.baseUrl}/${objectId}`, { headers: getHeaders() })
    .then(r => r.json())
    .then(item => {
      document.getElementById('editId').value       = objectId;
      document.getElementById('fieldEscola').value  = item.escola || '';
      document.getElementById('fieldBairro').value  = item.bairro || '';
      document.getElementById('fieldObs').value     = item.obs || '';
      document.getElementById('fieldPrioridade').value = item.prioridade || 'baixa';
      document.getElementById('formTitle').textContent = 'Editar Anotação';
      document.getElementById('btnCancelar').style.display = 'inline-flex';
      document.getElementById('fieldEscola').focus();
      setStatus('', '');
    })
    .catch(err => alert('Erro ao carregar dados: ' + err.message));
}

function resetForm() {
  document.getElementById('editId').value = '';
  document.getElementById('fieldEscola').value = '';
  document.getElementById('fieldBairro').value = '';
  document.getElementById('fieldObs').value = '';
  document.getElementById('fieldPrioridade').value = 'baixa';
  document.getElementById('formTitle').textContent = 'Nova Anotação';
  document.getElementById('btnCancelar').style.display = 'none';
}

function setStatus(msg, type) {
  const el = document.getElementById('formStatus');
  el.textContent = msg;
  el.className = `form-status${type === 'ok' ? ' status-ok' : type === 'err' ? ' status-err' : ''}`;
}

function initCrud() {
  document.getElementById('btnSalvar').addEventListener('click', saveAnotacao);
  document.getElementById('btnCancelar').addEventListener('click', () => {
    resetForm();
    setStatus('', '');
  });
}
