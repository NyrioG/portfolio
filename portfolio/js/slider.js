/* ══════════════════════════════════════
   slider.js — Nyria Graber Rodriguez
   ══════════════════════════════════════ */

const slidesEl = document.getElementById('slides');
const dotsEl   = document.getElementById('dots').children;
const total    = dotsEl.length; // nombre de slides détecté automatiquement

let current    = 0;
let autoTimer  = null;

/* ── Navigation ─────────────────────── */

function goTo(n) {
  current = (n + total) % total;
  slidesEl.style.transform = `translateX(-${current * 100}%)`;
  Array.from(dotsEl).forEach((dot, i) => {
    dot.classList.toggle('active', i === current);
  });
}

function next() { goTo(current + 1); }
function prev() { goTo(current - 1); }

/* ── Auto-avance ────────────────────── */

function startAuto() {
  autoTimer = setInterval(next, 5000);
}

function stopAuto() {
  clearInterval(autoTimer);
}

// Pause on hover, reprend après
slidesEl.addEventListener('mouseenter', stopAuto);
slidesEl.addEventListener('mouseleave', startAuto);

startAuto();

/* ── Clavier ────────────────────────── */

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { stopAuto(); next(); startAuto(); }
  if (e.key === 'ArrowLeft')  { stopAuto(); prev(); startAuto(); }
});

/* ── Touch / Swipe (mobile) ─────────── */

let touchStartX = 0;

slidesEl.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
  stopAuto();
});

slidesEl.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    diff > 0 ? next() : prev();
  }
  startAuto();
});
