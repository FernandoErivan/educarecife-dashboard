function initNav() {
  const btns     = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.section');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.section;

      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      sections.forEach(s => s.classList.remove('active'));
      document.getElementById(`section-${target}`).classList.add('active');

      
      if (target === 'noticias' && !window._noticiasLoaded) {
        window._noticiasLoaded = true;
        loadNoticias();
      }

      
      if (target === 'cadastro' && !window._crudLoaded) {
        window._crudLoaded = true;
        fetchAnotacoes();
      }
    });
  });
}

async function loadWeather() {
  const badge    = document.getElementById('weatherBadge');
  const iconEl   = document.getElementById('weatherIcon');
  const tempEl   = document.getElementById('weatherTemp');
  const descEl   = document.getElementById('weatherDesc');

  try {
   
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=-8.054&longitude=-34.881&current=temperature_2m,weathercode,relative_humidity_2m&timezone=America%2FRecife';
    const res = await fetch(url);
    if (!res.ok) throw new Error('Open-Meteo indisponível');
    const data = await res.json();

    const temp = Math.round(data.current.temperature_2m);
    const code = data.current.weathercode;
    const hum  = data.current.relative_humidity_2m;

    const icon = wmoIcon(code);
    const desc = wmoDesc(code);

    iconEl.textContent = icon;
    tempEl.textContent = `${temp}°C`;
    descEl.textContent = `${desc} · ${hum}% umid.`;
  } catch (err) {
    // Fallback silencioso
    iconEl.textContent = '☀️';
    tempEl.textContent = '32°C';
    descEl.textContent = 'Recife, PE';
    console.warn('Weather API:', err.message);
  }
}


function wmoIcon(code) {
  if (code === 0) return '☀️';
  if (code <= 3)  return '⛅';
  if (code <= 49) return '🌫️';
  if (code <= 59) return '🌧️';
  if (code <= 69) return '🌨️';
  if (code <= 79) return '❄️';
  if (code <= 84) return '🌦️';
  if (code <= 94) return '⛈️';
  return '🌩️';
}

function wmoDesc(code) {
  if (code === 0)  return 'Céu limpo';
  if (code === 1)  return 'Predomin. limpo';
  if (code === 2)  return 'Parcialmente nublado';
  if (code === 3)  return 'Nublado';
  if (code <= 49)  return 'Neblina';
  if (code <= 59)  return 'Garoa';
  if (code <= 69)  return 'Chuva';
  if (code <= 79)  return 'Neve';
  if (code <= 84)  return 'Pancadas de chuva';
  if (code <= 94)  return 'Tempestade';
  return 'Trovoada';
}

document.addEventListener('DOMContentLoaded', () => {

  initNav();

  loadWeather();

  buildCharts();

  initTabela();

  initCrud();

  console.log(`✅ EducaRecife carregado — ${ESCOLAS_DATA.length} escolas do Censo 2025`);
});