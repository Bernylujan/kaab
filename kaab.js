const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navegacion');
const header = document.querySelector('.top');
const navLinks = [...navigation.querySelectorAll('a')];
const navSections = navLinks.map(link => document.querySelector(link.hash));

function updateNavigation() {
  header.classList.toggle('scrolled', window.scrollY > 36);
  const line = header.offsetHeight + 32;
  const current = navSections.findLastIndex(section => section.getBoundingClientRect().top <= line);
  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();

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

