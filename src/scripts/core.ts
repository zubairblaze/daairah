import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
export { gsap, ScrollTrigger };

export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll(s)] as T[];
export const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
export let lenis: Lenis | null = null;

export function initCore() {
  if (!RM) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis!.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  navState();
  menu();
  cursor();
  chapters();
  reveals();
  anchors();
  quotes();
  forms();
  workBrowsers();
  countStats();
  addEventListener('load', () => ScrollTrigger.refresh());
}

function navState() {
  const on = () => document.body.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', on, { passive: true });
  on();
}

function menu() {
  const m = $('#menu'), mb = $('#mb'), mx = $('#mx');
  if (!m || !mb || !mx) return;
  let open = false;
  const set = (o: boolean) => {
    if (o === open) return;
    open = o;
    mb.setAttribute('aria-expanded', String(o));
    const b = mb.getBoundingClientRect();
    const at = `at ${b.left + b.width / 2}px ${b.top + b.height / 2}px`;
    if (o) {
      m.hidden = false; m.style.display = 'block'; lenis?.stop();
      if (RM) { m.style.clipPath = 'none'; } else {
        gsap.fromTo(m, { clipPath: `circle(0px ${at})` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px ${at})`, duration: 0.9, ease: 'power3.inOut' });
        gsap.fromTo('#menu .ml>a span', { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.06, delay: 0.3, ease: 'power3.out' });
        gsap.fromTo('#menu .mc a, #menu .ms', { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.45 });
      }
      mx.focus();
    } else {
      lenis?.start();
      const done = () => { m.style.display = 'none'; m.hidden = true; mb.focus(); };
      if (RM) done(); else gsap.to(m, { clipPath: `circle(0px ${at})`, duration: 0.7, ease: 'power3.inOut', onComplete: done });
    }
  };
  mb.addEventListener('click', () => set(true));
  mx.addEventListener('click', () => set(false));
  addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') set(false);
    if (e.key === 'Tab') { // keep focus inside the menu
      const f = $$<HTMLElement>('#menu a, #menu button');
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

function cursor() {
  const cur = $('#cur'), lab = $('#curl');
  if (!cur || !lab || matchMedia('(hover: none), (pointer: coarse)').matches) return;
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  const loop = () => { cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); };
  loop();
  document.addEventListener('pointerover', (e) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-cur]');
    if (el) { lab.textContent = el.dataset.cur!; cur.classList.add('on'); } else cur.classList.remove('on');
  });
}

/** Each [data-tone] section sets the body colour and nav tone while it crosses the middle of the screen. */
function chapters() {
  $$('[data-tone]').forEach((s) => ScrollTrigger.create({
    trigger: s, start: 'top 65%', end: 'bottom 65%',
    onToggle: (st) => {
      if (!st.isActive) return;
      const tone = s.dataset.tone;
      if (s.dataset.bg) gsap.to(document.body, { backgroundColor: s.dataset.bg, duration: RM ? 0 : 0.7, ease: 'power2.out' });
      document.body.classList.toggle('light', tone === 'light');
    },
  }));
  const c = $('#contact');
  if (c) {
    if (!RM) {
      gsap.fromTo('#panel', { y: 160, scaleX: 0.94, borderRadius: '120px 120px 0 0' }, { y: 0, scaleX: 1, borderRadius: '48px 48px 0 0', ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top 25%', scrub: true } });
    }
  }
}

function reveals() {
  if (RM) return;
  $$('.rv').forEach((el) => gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  // split headings into rising lines (words grouped by measured line)
  $$('h1.split').forEach((h) => {
    const words = h.textContent!.trim().split(/\s+/);
    h.innerHTML = words.map((w) => `<span class="w" style="display:inline-block">${w.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!)}</span>`).join(' ');
    gsap.from(h.querySelectorAll('.w'), { yPercent: 60, opacity: 0, duration: 1, stagger: 0.04, ease: 'power4.out', delay: 0.1 });
  });
}

function anchors() {
  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href')!;
    if (id === '#main') return;
    const t = id === '#top' ? document.body : $(id);
    if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(id === '#top' ? 0 : (t as HTMLElement), { duration: 1.4 }); else t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  }));
}

function quotes() {
  const qs = $('[data-qs]');
  if (!qs) return;
  const n = qs.children.length;
  let qi = 0;
  const go = (i: number) => { qi = (i + n) % n; qs.scrollTo({ left: qi * qs.clientWidth, behavior: RM ? 'auto' : 'smooth' }); };
  $('[data-qp]')?.addEventListener('click', () => go(qi - 1));
  $('[data-qn]')?.addEventListener('click', () => go(qi + 1));
  qs.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(qi + 1); if (e.key === 'ArrowLeft') go(qi - 1); });
  qs.addEventListener('scroll', () => { qi = Math.round(qs.scrollLeft / qs.clientWidth); $$('.bars i').forEach((b, j) => b.classList.toggle('on', j <= qi)); }, { passive: true });
}

/** No server needed: the enquiry opens as a pre-filled email to the studio, or a WhatsApp chat with the UAE number. */
function forms() {
  $$<HTMLFormElement>('form.cform').forEach((f) => {
    f.querySelector('.chips')?.addEventListener('click', (e) => {
      const b = (e.target as Element).closest('button');
      if (b) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
    });
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const via = ((e as SubmitEvent).submitter as HTMLButtonElement | null)?.value ?? 'email';
      const st = f.querySelector('.st')!;
      const v = (n: string) => (f.elements.namedItem(n) as HTMLInputElement).value.trim();
      const name = f.elements.namedItem('name') as HTMLInputElement, email = f.elements.namedItem('email') as HTMLInputElement;
      const okName = !!name.value.trim(), okEmail = /^\S+@\S+\.\S+$/.test(email.value.trim());
      name.setAttribute('aria-invalid', String(!okName));
      email.setAttribute('aria-invalid', String(via === 'email' && !okEmail));
      if (!okName || (via === 'email' && !okEmail)) {
        st.className = 'st err';
        st.textContent = !okName ? 'Add your name first.' : 'Add a full email address, like name@brand.com.';
        (!okName ? name : email).focus();
        return;
      }
      const need = $$('.chips button[aria-pressed=true]', f).map((b) => b.textContent).join(', ');
      const head = [
        `Name: ${v('name')}`, v('company') && `Company: ${v('company')}`, v('email') && `Email: ${v('email')}`, v('phone') && `Phone: ${v('phone')}`,
        need && `Looking for: ${need}`,
      ].filter(Boolean) as string[];
      const body = head.join('\n') + (v('message') ? `\n\n${v('message')}` : '');
      st.className = 'st';
      if (via === 'whatsapp') {
        window.open(`https://wa.me/${f.dataset.wa}?text=${encodeURIComponent('Hello Daairah,\n\n' + body)}`, '_blank', 'noopener');
        st.textContent = 'WhatsApp is opening with your message. Press send there to reach the studio.';
      } else {
        const subject = `New enquiry${need ? `: ${need}` : ''} from ${v('name')}`;
        location.href = `mailto:${f.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        st.textContent = `Your email app is opening with the enquiry addressed to ${f.dataset.email}. Press send there.`;
      }
    });
  });
}

function countStats() {
  $$('.stats b[data-n]').forEach((el) => {
    const n = +el.dataset.n!, s = el.dataset.s ?? '';
    if (RM) return;
    el.textContent = '0' + s;
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(o, { v: n, duration: 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v) + s; } }) });
  });
}

/* ---------- work: filters, shelf/spines, lightbox ---------- */
function workBrowsers() {
  $$('[data-wb]').forEach((wb) => {
    const shelf = $('.shelf', wb)!, spines = $('.spines', wb)!, empty = $('.empty', wb)!;
    const cards = $$('.card', wb).sort((a, b) => +a.dataset.i! - +b.dataset.i!);
    let filter = 'All', ncols = 0;
    const colsFor = () => (innerWidth <= 520 ? 1 : innerWidth <= 860 ? 2 : 3);
    let par: gsap.core.Tween[] = [];
    const layout = (force = false) => {
      const n = colsFor();
      if (n === ncols && !force) return;
      ncols = n;
      const vis = cards.filter((c) => !c.hidden);
      const cols = Array.from({ length: n }, () => { const d = document.createElement('div'); d.className = 'col'; return d; });
      vis.forEach((c, i) => { c.classList.toggle('sq', i % 2 === 1); cols[i % n].append(c); });
      cards.filter((c) => c.hidden).forEach((c) => cols[0].append(c));
      shelf.replaceChildren(...cols);
      shelf.style.setProperty('--n', String(n));
      par.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
      par = [];
      if (!RM && n > 1) cols.forEach((c, i) => par.push(gsap.fromTo(c, { y: [40, 140, 80][i] }, { y: [-40, -140, -80][i], ease: 'none', scrollTrigger: { trigger: shelf, start: 'top bottom', end: 'bottom top', scrub: true } })));
      ScrollTrigger.refresh();
    };
    const apply = () => {
      const match = (el: HTMLElement) => filter === 'All' || el.dataset.tags!.split('|').includes(filter);
      [...cards, ...$$('.sp', wb)].forEach((el) => { el.hidden = !match(el); });
      empty.hidden = cards.some((c) => !c.hidden);
      layout(true);
      if (!RM) gsap.from($$('.card:not([hidden]), .spines.on .sp:not([hidden])', wb), { y: 50, opacity: 0, duration: 0.7, stagger: 0.04, ease: 'power3.out', clearProps: 'opacity,transform' });
    };
    layout(true);
    addEventListener('resize', () => layout());
    $$('.filt button', wb).forEach((b) => b.addEventListener('click', () => {
      filter = b.dataset.f!;
      $$('.filt button', wb).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      apply();
    }));
    $$('.seg button', wb).forEach((b) => b.addEventListener('click', () => {
      const sp = b.dataset.view === 'spines';
      $$('.seg button', wb).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      shelf.classList.toggle('off', sp); spines.classList.toggle('on', sp);
      ScrollTrigger.refresh();
    }));
    const dlg = $<HTMLDialogElement>('dialog.lb', wb)!;
    const inner = $('.in', dlg)!;
    wb.addEventListener('click', (e) => {
      const t = (e.target as Element).closest<HTMLElement>('[data-lb]');
      if (!t) return;
      const tpl = $<HTMLTemplateElement>(`#lb-${t.dataset.lb}`, wb);
      if (!tpl) return;
      inner.replaceChildren(tpl.content.cloneNode(true));
      dlg.showModal(); lenis?.stop();
      if (!RM) gsap.fromTo(inner, { y: 40, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' });
    });
    $('.x', dlg)!.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => lenis?.start());
  });
}
