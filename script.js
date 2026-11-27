const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
// Sprachumschaltung ist für die spätere englische und russische Version vorbereitet.
document.querySelector('.lang-switch').addEventListener('click', () => {
  alert('Die englische Sprachversion wird in einer späteren Ausbaustufe ergänzt.');
});

// Lightbox fuer Plangard-Screenshots
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lbImg = lightbox.querySelector('img');
  document.querySelectorAll('.shot img').forEach(img => img.addEventListener('click', () => {
    lbImg.src = img.closest('.shot').dataset.full;
    lightbox.hidden = false;
  }));
  lightbox.addEventListener('click', () => { lightbox.hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.hidden = true; });
}


// Kontaktformular
const form = document.getElementById('kontaktformular');
if (form) {
  // Themen-Vorbelegung, wenn von der Plangard-Seite gekommen (?thema=plangard)
  const themaParam = new URLSearchParams(location.search).get('thema');
  if (themaParam && form.elements.thema) {
    form.elements.thema.value = themaParam === 'plangard' ? 'Plangard – Dienstplanung' : 'Allgemeine Anfrage';
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const el = form.elements;
    const status = document.getElementById('form-status');
    const name = el.name.value.trim();
    const firma = el.firma.value.trim();
    const email = el.email.value.trim();
    const thema = el.thema.value;
    const nachricht = el.nachricht.value.trim();
    status.style.color = '#ffd3d3';
    if (!name) { status.textContent = 'Bitte gib deinen Namen an.'; return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status.textContent = 'Bitte gib eine gültige E-Mail-Adresse an.'; return; }
    if (!nachricht) { status.textContent = 'Bitte schreib uns kurz, worum es geht.'; return; }
    const betreff = 'IDAION Anfrage: ' + thema;
    const body = 'Name: ' + name + '\nUnternehmen: ' + (firma || '-') + '\nE-Mail: ' + email + '\nThema: ' + thema + '\n\n' + nachricht;
    status.style.color = '#a8e6c0';
    status.textContent = 'Dein E-Mail-Programm öffnet sich mit der fertigen Nachricht – dort nur noch auf Senden klicken. Falls nichts passiert: markus.bertele@gmail.com';
    location.href = 'mailto:markus.bertele@gmail.com?subject=' + encodeURIComponent(betreff) + '&body=' + encodeURIComponent(body);
  });
}
