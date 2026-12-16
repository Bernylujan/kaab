const appDemos = document.querySelectorAll('.app-demo');
const steps = [
  {
    title: 'Registra tu sitio',
    description: 'Ubica tu apiario o meliponario en el mapa.',
    demo: 'registro'
  },
  {
    title: 'Kaab vigila el entorno',
    description: 'Kaab cruza datos satelitales con la ubicación de tu sitio.',
    demo: 'vigilancia'
  },
  {
    title: 'Recibe el aviso',
    description: 'El equipo revisa el aviso y te lo envía por WhatsApp.',
    demo: 'mapa'
  },
  {
    title: 'Reporta desde un lugar seguro',
    description: 'Comparte lo que ves y el equipo da seguimiento.',
    demo: 'reporte'
  },
  {
    title: 'Documenta tu lote',
    description: 'Registra tu cosecha y obtén un folio que el comprador puede consultar.',
    demo: 'origen'
  }
];

function map(label) {
  return '<div class="demo-map"><i class="route route-a"></i><i class="route route-b"></i><i class="route route-c"></i><span class="demo-pin"><i></i></span><span class="map-label">' + label + '</span></div>';
}

const demos = {
  mapa: {
    title: 'Mapa y alertas',
    body: '<div class="demo-grid">' + map('Mi meliponario') + '<div class="demo-fields"><span class="demo-badge">WhatsApp</span><div class="demo-message motion-result"><strong>Aviso de riesgo</strong><span>Posible incendio cerca de tu sitio</span></div><span class="demo-small">Fuente satelital · 10:24 h</span></div></div>'
  },
  precios: {
    title: 'Precios de referencia',
    body: '<div class="demo-grid"><div class="demo-fields"><span>Tipo de miel</span><strong class="demo-field">Melipona</strong><div class="demo-message motion-result"><strong>$620 / kg</strong><span>Mercado de referencia</span></div></div><div class="demo-chart"><div class="demo-bars"><i style="--bar-height:35%;--delay:0s"></i><i style="--bar-height:48%;--delay:.12s"></i><i style="--bar-height:60%;--delay:.24s"></i><i style="--bar-height:54%;--delay:.36s"></i><i style="--bar-height:85%;--delay:.48s"></i></div><span class="demo-small">May · Jun · Jul</span></div></div>'
  },
  origen: {
    title: 'Consultar folio',
    body: '<div class="demo-fields"><span>Folio del lote</span><div class="demo-query"><strong class="demo-field">KAAB-YUC-024</strong><span class="demo-action">Consultar</span></div><div class="demo-message motion-result"><strong>Origen documentado</strong><span>Yucatán · Lote revisado</span></div></div>'
  },
  registro: {
    title: 'Registrar sitio',
    body: '<div class="demo-grid">' + map('Ubicación marcada') + '<div class="demo-fields"><span>Tipo de sitio</span><strong class="demo-field">Meliponario</strong><span>Nombre</span><strong class="demo-field">Mi meliponario</strong><div class="demo-message motion-result"><strong>✓ Sitio registrado</strong></div></div></div>'
  },
  vigilancia: {
    title: 'Monitoreo del entorno',
    body: '<div class="demo-grid">' + map('Zona de vigilancia') + '<div class="demo-fields"><span class="demo-badge">Datos satelitales</span><span>Incendios e inundaciones</span><div class="demo-message motion-result"><strong>Entorno revisado</strong><span>Última actualización · 10:24 h</span></div></div></div>'
  },
  reporte: {
    title: 'Nuevo reporte',
    body: '<div class="demo-fields"><span class="demo-field">✓ Estoy en un lugar seguro</span><span class="demo-field">Veo humo hacia el norte del sitio.</span><div class="demo-message motion-result"><strong>Reporte recibido</strong><span>El equipo de Kaab dará seguimiento.</span></div></div>'
  }
};

function renderDemo(element, name) {
  const demo = demos[name];
  element.innerHTML = '<div class="demo-head"><strong>' + demo.title + '</strong><span>Muestra</span></div><div class="demo-body">' + demo.body + '</div>';
}

const stepImage = document.querySelector('#paso-demo');
const count = document.querySelector('#paso-cuenta');
const title = document.querySelector('#paso-titulo');
const description = document.querySelector('#paso-texto');
const stepStatus = document.querySelector('#paso-estado');
let step = 0;

function showStep(announce) {
  const current = steps[step];
  count.textContent = 'Paso ' + (step + 1) + ' de ' + steps.length;
  title.textContent = current.title;
  description.textContent = current.description;
  stepImage.setAttribute('aria-label', demos[current.demo].title + '. ' + current.description);
  renderDemo(stepImage, current.demo);
  if (announce) stepStatus.textContent = count.textContent + '. ' + current.title;
}

function changeStep(offset) {
  step = (step + offset + steps.length) % steps.length;
  showStep(true);
}

document.querySelector('#paso-anterior').addEventListener('click', () => changeStep(-1));
document.querySelector('#paso-siguiente').addEventListener('click', () => changeStep(1));
document.querySelectorAll('.benefit-demo').forEach(element => renderDemo(element, element.dataset.demo));
showStep(false);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('in-view', entry.isIntersecting);
  }, { threshold: 0.15 });
  appDemos.forEach(element => observer.observe(element));
} else {
  appDemos.forEach(element => element.classList.add('in-view'));
}

const motionToggle = document.querySelector('#pausar-demos');
motionToggle.addEventListener('click', () => {
  const paused = document.body.classList.toggle('pause-demos');
  motionToggle.setAttribute('aria-pressed', String(paused));
  motionToggle.title = paused ? 'Reanudar animaciones' : 'Pausar animaciones';
  motionToggle.querySelector('span').textContent = paused ? '▶' : 'Ⅱ';
});
