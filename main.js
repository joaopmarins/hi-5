document.documentElement.classList.add('js');

// Cards de curso: um aberto por vez, navegação por clique, teclado e setas.
const courses = [...document.querySelectorAll('.course')];

// Celular (cards empilhados): os cards só abrem, nunca fecham. Desktop: um aberto por vez.
const stacked = matchMedia('(max-width: 900px)');
function setOpen(c, on) {
  c.classList.toggle('is-open', on);
  c.querySelector('.course__toggle').setAttribute('aria-expanded', String(on));
  c.querySelector('.course__body').inert = !on;
}
function openCourse(i, focus) {
  courses.forEach((c, n) => { if (n === i) setOpen(c, true); else if (!stacked.matches) setOpen(c, false); });
  if (focus) courses[i].querySelector('.course__toggle').focus();
}
// Ao voltar para o desktop, sobra só um aberto.
// Rolando no celular, cada card abre ao entrar na tela (sem ficar abrindo os que já passaram).
const scrollOpener = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting || !stacked.matches) return;
  setOpen(e.target, true);
  scrollOpener.unobserve(e.target);
}), { rootMargin: '0px 0px -30% 0px' });
courses.forEach((c) => scrollOpener.observe(c));
stacked.addEventListener('change', () => {
  if (stacked.matches) courses.forEach((c) => scrollOpener.observe(c));
  else openCourse(Math.max(courses.findIndex((c) => c.classList.contains('is-open')), 0));
});
const current = () => courses.findIndex((c) => c.classList.contains('is-open'));
const step = (dir, focus) => openCourse(nextIndex(current(), courses.length, dir), focus);

courses.forEach((c, i) => {
  const t = c.querySelector('.course__toggle');
  t.addEventListener('click', () => openCourse(i));
  // Mouse: abre ao passar, com 100ms de intenção para o layout em movimento não trocar o card sozinho.
  c.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || c.classList.contains('is-open')) return;
    setTimeout(() => { if (c.matches(':hover')) openCourse(i); }, 100);
  });
  t.addEventListener('keydown', (e) => {
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    openCourse(nextIndex(i, courses.length, dir), true);
  });
});
document.querySelector('.courses__arrow--prev').addEventListener('click', () => step(-1));
document.querySelector('.courses__arrow--next').addEventListener('click', () => step(1));

// Revelar ao rolar (poucos blocos), uma vez só.
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // clip-path esconde o próprio alvo do observer: a foto da seção Sobre é observada pelo container.
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    (e.target._rev || [e.target]).forEach((r) => r.classList.add('is-in'));
    io.unobserve(e.target);
  }), { threshold: 0.2 });
  reveals.forEach((r) => {
    const t = r.closest('.sobre__grid') || r;
    (t._rev = t._rev || []).push(r);
    io.observe(t);
  });
} else {
  reveals.forEach((r) => r.classList.add('is-in'));
}

// WhatsApp: "Fale conosco" (dúvidas) e "Agendar aula". O número vem de config.js.
const WA_MESSAGES = {
  info: 'Olá! Vim pelo site da Hi Five English School e gostaria de saber mais.',
  matricula: 'Olá! Vim pelo site da Hi Five English School e gostaria de fazer a matrícula.',
  agendar: 'Olá! Vim pelo site da Hi Five English School e gostaria de agendar uma aula experimental.',
};
function wireWhatsapp() {
  document.querySelectorAll('[data-wa]').forEach((a) => {
    const url = whatsappUrl((window.HI5 || {}).whatsapp, WA_MESSAGES[a.dataset.wa]);
    if (url) {
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
      a.removeAttribute('role'); a.removeAttribute('aria-disabled'); a.removeAttribute('title');
    } else {
      a.removeAttribute('href'); a.setAttribute('role', 'button'); a.setAttribute('aria-disabled', 'true'); a.title = 'Em breve';
    }
  });
}
wireWhatsapp();
