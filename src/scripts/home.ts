type Ctx = { gsap: typeof import('gsap').gsap; ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger; $: (s: string) => HTMLElement | null; $$: (s: string) => HTMLElement[]; RM: boolean };

export function initHome({ gsap, ScrollTrigger, $, $$, RM }: Ctx) {
  const reel = $('#reel')!, ring = $('#ring')!;
  // Desktop: the circle is half the container wide, on the right, and opens into the full-width
  // container (inside the page margins, below the nav). Phones: a 4:3 frame.
  const gut = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--g')) || 24;
  const circ = () => {
    const w = innerWidth, vh = innerHeight;
    if (w >= 800) {
      const g = gut(), cw = w - 2 * g, top = Math.min(96, vh * 0.12);
      const box = { t: top, r: g, b: g, l: g, rad: 28 };
      return { w, h: vh, cx: g + cw * 0.75, cy: top + (vh - top - g) / 2, r: cw / 4, top: 0, lift: 0, box };
    }
    const h = Math.round(w * 0.75), top = Math.round(Math.min(vh - h - 56, vh * 0.7 - h / 2));
    return { w, h, cx: w / 2, cy: h / 2, r: Math.min(w * 0.34, h * 0.46), top, lift: top - (vh - h) / 2, box: { t: 0, r: 0, b: 0, l: 0, rad: 20 } };
  };
  const place = () => {
    const g = circ(), m = g.w < 800, k = g.box;
    Object.assign(reel.style, { top: m ? g.top + 'px' : '', height: m ? g.h + 'px' : '', bottom: m ? 'auto' : '' });
    Object.assign(ring.style, { left: g.cx - g.r + 'px', top: g.top + g.cy - g.r + 'px', width: g.r * 2 + 'px', height: g.r * 2 + 'px' });
    reel.style.setProperty('--fgp', fgp(g, 0));
    reel.style.setProperty('--capx', m ? '0px' : k.l + 'px');
    reel.style.setProperty('--capy', m ? '0px' : k.b + 'px');
    return g;
  };
  const L = (a: number, b: number, p: number) => a + (b - a) * p;
  // The fitted image starts inside the circle and grows with it into the final box (with a margin,
  // and room for the caption at the bottom on desktop).
  function fgp(g: ReturnType<typeof circ>, p: number) {
    const k = g.box, m = g.w < 800, e = m ? 0 : 24;
    return `${L(g.cy - g.r, k.t + e, p)}px ${L(g.w - g.cx - g.r, k.r + e, p)}px ${L(g.h - g.cy - g.r, k.b + (m ? 0 : 72), p)}px ${L(g.cx - g.r, k.l + e, p)}px`;
  }
  const clip = (g: ReturnType<typeof circ>, p: number) => {
    const k = g.box;
    return `inset(${L(g.cy - g.r, k.t, p)}px ${L(g.w - g.cx - g.r, k.r, p)}px ${L(g.h - g.cy - g.r, k.b, p)}px ${L(g.cx - g.r, k.l, p)}px round ${L(g.r, k.rad, p)}px)`;
  };
  reel.style.clipPath = clip(place(), 0);
  addEventListener('resize', () => { if (!ScrollTrigger.isScrolling()) reel.style.clipPath = clip(place(), 0); });

  // reel cycle
  const imgs = $$('#reel .sl'); let ri = 0;
  setInterval(() => { if (document.hidden || RM) return; imgs[ri].classList.remove('on'); ri = (ri + 1) % imgs.length; imgs[ri].classList.add('on'); }, 2200);

  // statement words
  const say = $('#say');
  if (say) say.innerHTML = say.textContent!.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');

  // loader: first visit in a session only
  const seen = document.documentElement.classList.contains('seen');
  const load = $('#load');
  const intro = () => {
    if (RM) { document.body.classList.add('no-rot'); return; }
    const tl = gsap.timeline();
    tl.from('.hhead .line>span', { yPercent: 110, duration: 1, stagger: 0.08, ease: 'power4.out' })
      .from('#ring', { scale: 0.4, rotate: -90, opacity: 0, duration: 1.2, ease: 'power4.out' }, '<.1')
      .from('#reel', { opacity: 0, duration: 0.8 }, '<.2');
    gsap.to('#rt', { rotation: 360, svgOrigin: '100 100', duration: 30, repeat: -1, ease: 'none' });
    rotator();
  };
  if (seen || !load) { load?.remove(); intro(); }
  else {
    try { sessionStorage.setItem('dseen', '1'); } catch {}
    const srcs = ($$('#reel .fg') as unknown as HTMLImageElement[]).map((i) => i.currentSrc || i.src); let done = 0;
    const bump = () => { done++; const p = done / srcs.length; $('#pct')!.textContent = Math.round(p * 100) + '%'; ($('#lr') as unknown as SVGElement).style.strokeDashoffset = String(603.2 * (1 - p)); };
    const pre = Promise.all(srcs.map((s) => new Promise<void>((r) => { const i = new Image(); i.onload = i.onerror = () => { bump(); r(); }; i.src = s; })));
    Promise.race([pre, new Promise((r) => setTimeout(r, 3500))]).then(() => {
      if (RM) { load.remove(); intro(); return; }
      gsap.timeline()
        .to('#load svg, #load .lg', { scale: 0.6, opacity: 0, duration: 0.5, delay: 0.2, ease: 'power2.in' })
        .to('#load', { yPercent: -100, duration: 0.9, ease: 'power4.inOut', onComplete: () => load.remove() }, '-=.1')
        .add(intro, '-=.45');
    });
  }

  function rotator() {
    const bs = $$('#rot b');
    gsap.set(bs, { yPercent: 110, opacity: 1 }); gsap.set(bs[0], { yPercent: 0 });
    const t = gsap.timeline({ repeat: -1, delay: 1.2 });
    bs.forEach((b, i) => {
      const n = bs[(i + 1) % bs.length], hold = i === bs.length - 1 ? 2.6 : 1.3;
      t.to(b, { yPercent: -110, filter: 'blur(6px)', duration: 0.7, ease: 'power3.inOut' }, `+=${hold}`)
        .fromTo(n, { yPercent: 110, filter: 'blur(6px)' }, { yPercent: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.inOut' }, '<');
    });
  }

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const o = { p: 0 };
    gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=120%', pin: true, scrub: 1, invalidateOnRefresh: true, onRefresh: place } })
      .to(o, { p: 1, ease: 'power2.inOut', onUpdate: () => { const g = circ(); reel.style.clipPath = clip(g, o.p); reel.style.setProperty('--fgp', fgp(g, o.p)); reel.style.transform = g.lift ? `translateY(${-g.lift * o.p}px)` : ''; } }, 0)
      .to('#ring', { scale: 2.2, opacity: 0, ease: 'power2.in' }, 0)
      .to('.hhead', { yPercent: -12, opacity: 0, ease: 'power1.in' }, 0)
      .to('.scrollcue', { opacity: 0, duration: 0.1 }, 0)
      .to('#cap', { opacity: 1, duration: 0.2 }, 0.8);

    {
      const tr = $('#track')!;
      const dist = () => tr.scrollWidth - innerWidth;
      gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#services', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: (s) => { ($('#pr') as unknown as SVGElement).style.strokeDashoffset = String(251.3 * (1 - s.progress)); } } });
      $$('.svc img').forEach((im) => gsap.to(im, { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '#services', start: 'top top', end: () => '+=' + dist(), scrub: true } }));
    }
    gsap.to('#say .w', { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '#say', start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });
  // reveal the cap when motion is reduced
  if (RM) gsap.set('#cap', { opacity: 1 });
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}
