const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navegacion');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}

menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
navigation.addEventListener('click', closeMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const steps = [
  ['Registra tu sitio', 'Ubica tu apiario o meliponario en el mapa.'],
  ['Kaab vigila el entorno', 'Kaab cruza datos satelitales con la ubicación de tu sitio.'],
  ['Recibe el aviso', 'El equipo revisa el aviso y te lo envía por WhatsApp.'],
  ['Reporta desde un lugar seguro', 'Comparte lo que ves y el equipo da seguimiento.'],
  ['Documenta tu lote', 'Registra tu cosecha y obtén un folio que el comprador puede consultar.']
];
const count = document.querySelector('#paso-cuenta');
const title = document.querySelector('#paso-titulo');
const description = document.querySelector('#paso-texto');
const journeyImage = document.querySelector('#paso-demo');
const journeyStatus = document.querySelector('#paso-estado');
const benefitImages = [...document.querySelectorAll('.benefit-demo')];
let step = 0;

function animation(images, button, sourceFor) {
  const lastFrame = 4;
  let currentRun = 0;

  function show(frame, run) {
    const sources = images.map(sourceFor).map(prefix => prefix + '-' + frame + '.jpg');
    return Promise.all(sources.map(source => {
      const image = new Image();
      image.src = source;
      return image.decode();
    })).then(() => {
      if (run === currentRun) images.forEach((image, index) => { image.src = sources[index]; });
    });
  }

  async function play() {
    const run = ++currentRun;
    button.disabled = true;
    try {
      const start = reducedMotion.matches ? lastFrame : 0;
      for (let frame = start; frame <= lastFrame && run === currentRun; frame++) {
        await show(frame, run);
        if (frame < lastFrame) await new Promise(resolve => setTimeout(resolve, 210));
      }
    } catch {
      if (run === currentRun) images.forEach(image => { image.src = sourceFor(image) + '-0.jpg'; });
    } finally {
      if (run === currentRun) button.disabled = false;
    }
  }

  button.addEventListener('click', play);
  return play;
}

const playJourney = animation([journeyImage], document.querySelector('#reproducir-paso'), () => 'assets/paso-' + step);
const playBenefits = animation(benefitImages, document.querySelector('#reproducir-beneficios'), image => 'assets/' + image.dataset.demo);

function selectStep(offset) {
  step = (step + offset + steps.length) % steps.length;
  count.textContent = 'Paso ' + (step + 1) + ' de ' + steps.length;
  [title.textContent, description.textContent] = steps[step];
  journeyStatus.textContent = count.textContent + '. ' + title.textContent;
  playJourney();
}

document.querySelector('#paso-anterior').addEventListener('click', () => selectStep(-1));
document.querySelector('#paso-siguiente').addEventListener('click', () => selectStep(1));

const animationObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    animationObserver.unobserve(entry.target);
    if (!reducedMotion.matches) {
      const play = entry.target.id === 'beneficios' ? playBenefits : playJourney;
      play();
    }
  }
}, { threshold: 0.3 });
animationObserver.observe(document.querySelector('#beneficios'));
animationObserver.observe(document.querySelector('.journey-card'));

const form = document.querySelector('#formulario');
const send = form.querySelector('[type=submit]');
const confirmation = document.querySelector('#confirmacion');
const contactStatus = document.querySelector('#estado-contacto');

form.addEventListener('submit', event => {
  event.preventDefault();
  if (send.disabled) return;
  for (const name of ['nombre', 'mensaje']) {
    const field = form.elements.namedItem(name);
    if (!field.value.trim()) {
      field.value = '';
      field.reportValidity();
      return;
    }
  }
  send.disabled = true;
  send.textContent = 'Enviando…';
  contactStatus.textContent = 'Enviando mensaje.';
  setTimeout(() => {
    form.reset();
    form.hidden = true;
    confirmation.hidden = false;
    contactStatus.textContent = '';
    send.textContent = 'Enviar mensaje';
    send.disabled = false;
    confirmation.querySelector('h3').focus();
  }, 650);
});

document.querySelector('#reiniciar').addEventListener('click', () => {
  confirmation.hidden = true;
  form.hidden = false;
  form.elements.namedItem('nombre').focus();
});
