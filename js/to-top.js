/* Back to top.
   Round button, bottom right. Appears after about one screen of scrolling; the ring fills
   as you scroll down and the button takes the page accent on hover/focus.
   It lifts itself above the page footer and above sticky bottom bars (data-avoid, CSS selectors),
   so it never covers links or actions.
   Usage: <script src="js/to-top.js" data-accent="#2f5bea" data-avoid=".mbar" defer></script> */
(() => {
  const me = document.currentScript;
  const accent = (me && me.dataset.accent) || '#2f5bea';
  const avoid = ['footer a', 'footer button', (me && me.dataset.avoid) || ''].filter(Boolean).join(',');
  const css = `
.to-top{position:fixed;right:clamp(14px,3vw,28px);bottom:calc(clamp(14px,3vw,28px) + var(--to-top-lift,0px));z-index:60;width:52px;height:52px;padding:0;border:0;border-radius:50%;background:#fff;color:#111;cursor:pointer;box-shadow:0 12px 30px -14px rgba(0,0,0,.45);animation:to-top-in .3s cubic-bezier(.2,.8,.2,1);transition:background-color .2s}
.to-top[hidden]{display:none}
.to-top svg{width:52px;height:52px;display:block;fill:none;stroke-linecap:round;stroke-linejoin:round}
.to-top .ring-bg{stroke:#e5e5e5;stroke-width:2.5}
.to-top .ring{stroke:#111;stroke-width:2.5;stroke-dasharray:100;transform:rotate(-90deg);transform-origin:24px 24px;transition:stroke .2s}
.to-top .arr{stroke:#111;stroke-width:2.4;transition:stroke .2s,transform .25s cubic-bezier(.2,.8,.2,1)}
.to-top:hover,.to-top:focus-visible{background:var(--to-top-accent)}
.to-top:focus-visible{outline:2px solid var(--to-top-accent);outline-offset:3px}
.to-top:hover .ring,.to-top:focus-visible .ring,.to-top:hover .arr,.to-top:focus-visible .arr{stroke:#fff}
.to-top:hover .arr,.to-top:focus-visible .arr{transform:translateY(-2px)}
.to-top:hover .ring-bg,.to-top:focus-visible .ring-bg{stroke:rgba(255,255,255,.35)}
@keyframes to-top-in{from{opacity:0;transform:translateY(8px)}}
@media (prefers-reduced-motion:reduce){.to-top,.to-top .arr{animation:none;transition:none}}
@media print{.to-top{display:none}}`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.hidden = true;
  btn.style.setProperty('--to-top-accent', accent);
  btn.innerHTML =
    '<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="ring-bg" cx="24" cy="24" r="21"/><circle class="ring" cx="24" cy="24" r="21" pathLength="100"/><path class="arr" d="M24 31V17M17 23l7-7 7 7"/></svg>';
  document.body.appendChild(btn);
  const ring = btn.querySelector('.ring');

  let queued = false;
  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight,
      y = scrollY;
    btn.hidden = y < Math.min(600, innerHeight * 0.8);
    // Lift above anything we'd cover: footer links/buttons and sticky bottom bars in the button's column.
    btn.style.setProperty('--to-top-lift', '0px');
    const base = btn.hidden ? null : btn.getBoundingClientRect();
    let lift = 0;
    if (base) {
      const rects = [...document.querySelectorAll(avoid)]
        .filter(el => !btn.contains(el))
        .map(el => el.getBoundingClientRect())
        .filter(r => r.height && r.right >= base.left - 8 && r.left <= base.right + 8);
      // Repeat until nothing overlaps (clearing one item can land the button on the next one up).
      for (let pass = 0, moved = true; moved && pass < 6; pass++) {
        moved = false;
        for (const r of rects) {
          if (r.top < base.bottom - lift + 8 && r.bottom > base.top - lift - 8) {
            lift = base.bottom - r.top + 10;
            moved = true;
          }
        }
      }
    }
    btn.style.setProperty('--to-top-lift', lift + 'px');
    ring.style.strokeDashoffset = String(100 - (max > 0 ? Math.min(100, (y / max) * 100) : 0));
  };
  const onScroll = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  update();

  btn.addEventListener('click', () => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    const target = document.querySelector('.brand, a[href="/"]');
    if (target) target.focus({ preventScroll: true });
  });
})();
