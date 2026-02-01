// Simple startup log to confirm script runs
console.log('Portfolio script loaded');

// Fill year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');
menuToggle && menuToggle.addEventListener('click', () => {
  nav.style.display = nav.style.display === 'flex' ? '' : 'flex';
});

// Active nav link based on section in viewport
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const id = entry.target.id;
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (entry.isIntersecting) {
      navLinks.forEach(n => n.classList.remove('active'));
      link && link.classList.add('active');
    }
  });
}, { threshold: 0.5 });
sections.forEach(s => observer.observe(s));

// Animate sections when they come into view
const animObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if (entry.isIntersecting){
      entry.target.classList.add('animate-in');
      const grid = entry.target.querySelector('.project-grid');
      if (grid) grid.classList.add('animate-in');
      animObserver.unobserve(entry.target);
    }
  })
},{threshold:0.12});
document.querySelectorAll('.animate').forEach(el=>animObserver.observe(el));

// Project modal
const projectGrid = document.getElementById('projectGrid');
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTheme = document.getElementById('modalTheme');
const modalTech = document.getElementById('modalTech');
const modalClose = document.getElementById('modalClose');
projectGrid && projectGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.open-project');
  if (!btn) return;
  const card = btn.closest('.project-card');
  modalTitle.textContent = card.dataset.title;
  modalDesc.textContent = card.dataset.desc;
  modalTheme.textContent = card.dataset.theme || '—';
  modalTech.textContent = card.dataset.tech || '—';
  modal.setAttribute('aria-hidden','false');
});
modalClose && modalClose.addEventListener('click', () => modal.setAttribute('aria-hidden','true'));
modal && modal.addEventListener('click', (e) => { if (e.target === modal) modal.setAttribute('aria-hidden','true'); });

// Contact form validation and simple submit simulation
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
form && form.addEventListener('submit', (e) => {
  e.preventDefault();
  formStatus.textContent = '';
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');
  if (!name.value.trim() || !email.value.trim() || !subject.value.trim() || !message.value.trim()){
    formStatus.textContent = 'Please fill all required fields.'; return;
  }
  if (!/\S+@\S+\.\S+/.test(email.value)){
    formStatus.textContent = 'Please enter a valid email address.'; return;
  }
  formStatus.textContent = 'Message sent. Thank you!';
  form.reset();
});

document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
  if (window.innerWidth <= 640) nav.style.display = '';
}));

// Update filtering to use classes for smoother transition
const projectFilters = document.getElementById('projectFilters');
projectFilters && projectFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filter = btn.dataset.filter;
  document.querySelectorAll('.project-card').forEach(card => {
    if (filter === 'all' || card.dataset.theme === filter) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
});

// Scroll-linked sliding flow (parallax-like) — efficient RAF loop
(function(){
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.body.classList.add('scroll-flow_enabled');
  const sections = document.querySelectorAll('.animate');
  const cards = document.querySelectorAll('.project-card');
  let ticking = false;
  function updateFlow(){
    const vh = window.innerHeight;
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const progress = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
      const y = (1 - progress) * 22;
      section.style.transform = `translate3d(0, ${y}px, 0)`;
    });
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const progress = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
      const y = (1 - progress) * 10;
      if (card.classList.contains('hidden')){
        card.style.transform = '';
      } else {
        card.style.transform = `translate3d(0, ${y}px, 0)`;
      }
    });
    ticking = false;
  }
  function onScroll(){ if (!ticking){ ticking = true; requestAnimationFrame(updateFlow); } }
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', ()=>{ requestAnimationFrame(updateFlow); });
  requestAnimationFrame(updateFlow);
})();

// Accordion toggles in About section
document.querySelectorAll('.accordion-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const acc = btn.closest('.accordion');
    acc.classList.toggle('open');
    const panel = acc.querySelector('.accordion-panel');
    if (acc.classList.contains('open')){
      panel.style.maxHeight = panel.scrollHeight + 'px';
    } else {
      panel.style.maxHeight = null;
    }
  });
});