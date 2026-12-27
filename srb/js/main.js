document.documentElement.classList.add('js');

const button = document.querySelector('.menu-button');
const nav = document.getElementById('menu');
button.hidden = false;

function setMenu(open) {
  nav.classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
}
button.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); button.focus(); }
});

// Highlight the menu item for the section on screen
const links = [...nav.querySelectorAll('a')];
function markCurrent() {
  let current = links[0];
  for (const link of links) {
    const section = document.querySelector(link.hash);
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = link;
  }
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = links[links.length - 1];
  links.forEach((l) => l === current ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
}
window.addEventListener('scroll', markCurrent, { passive: true });
markCurrent();

document.getElementById('year').textContent = new Date().getFullYear();

// Services carousel: loops forever; pauses on hover, keyboard focus, tap or the button.
const slider = document.querySelector('.slider');
{
  const track = slider.querySelector('.track');
  const copy = track.firstElementChild.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  track.append(copy);
  slider.classList.add('on');

  // Phones have no hover, so a tap pauses and another tap resumes
  slider.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'touch') slider.classList.toggle('paused');
  });
}

// On computers, open the draft in Gmail in the browser, because many have no mail app set up.
// Phones keep the normal email link, which opens the mail app.
if (window.matchMedia('(pointer: fine)').matches) {
  const email = document.querySelector('[data-email]');
  const parts = new URL(email.href);
  const query = new URLSearchParams({ view: 'cm', fs: '1', to: parts.pathname,
    su: parts.searchParams.get('subject'), body: parts.searchParams.get('body') });
  email.href = `https://mail.google.com/mail/?${query}`;
  email.target = '_blank';
  email.rel = 'noopener';
}
