// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.getElementById('menuToggle');
const links = document.getElementById('navLinks');
function setMenu(open) {
  links.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Highlight the nav link for the section on screen
const navLinks = links.querySelectorAll('a');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));

// Build the project list from projects.js
const list = document.getElementById('projectList');
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
}
function addLink(parent, label, url) {
  const a = el('a', 'link', label);
  a.href = url; a.target = '_blank'; a.rel = 'noopener';
  parent.appendChild(a);
}
if (typeof PROJECTS === 'undefined' || !PROJECTS.length) {
  list.appendChild(el('p', 'lead', 'New projects are on the way.'));
} else {
  PROJECTS.forEach(p => {
    const card = el('article', 'project');
    const body = el('div');
    body.appendChild(el('h3', '', p.title));
    body.appendChild(el('p', '', p.description));
    const links = el('div', 'links');
    if (p.live) addLink(links, 'Open live site', p.live);
    if (p.code) addLink(links, 'View code', p.code);
    if (links.children.length) body.appendChild(links);
    card.appendChild(body);
    card.appendChild(el('span', 'tag' + (p.status === 'In progress' ? '' : ' live'), p.status));
    list.appendChild(card);
  });
}
