type Ctx = { gsap: typeof import('gsap').gsap; ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger; $: (s: string) => HTMLElement | null; $$: (s: string) => HTMLElement[]; RM: boolean };

export function initHome({ gsap, ScrollTrigger, $, $$, RM }: Ctx) {
  const reel = $('#reel')!, ring = $('#ring')!;
  // Desktop: the reel fills the hero. Phones: the reel is a 4:3 frame so wide key visuals are not cut to a sliver.
  const circ = () => {
    const w = innerWidth, vh = innerHeight;
    if (w >= 800) return { w, h: vh, cx: w * 0.73, cy: vh * 0.54, r: Math.min(w * 0.2, vh * 0.33), top: 0, lift: 0 };
    const h = Math.round(w * 0.75), top = Math.round(Math.min(vh - h - 56, vh * 0.7 - h / 2));
    return { w, h, cx: w / 2, cy: h / 2, r: Math.min(w * 0.34, h * 0.46), top, lift: top - (vh - h) / 2 };
  };
  const place = () => {
    const g = circ(), m = g.w < 800;
    Object.assign(reel.style, { top: m ? g.top + 'px' : '', height: m ? g.h + 'px' : '', bottom: m ? 'auto' : '' });
    Object.assign(ring.style, { left: g.cx - g.r + 'px', top: g.top + g.cy - g.r + 'px', width: g.r * 2 + 'px', height: g.r * 2 + 'px' });
    return g;
  };
  const clip = (g: ReturnType<typeof circ>, p: number) => `inset(${(g.cy - g.r) * (1 - p)}px ${(g.w - g.cx - g.r) * (1 - p)}px ${(g.h - g.cy - g.r) * (1 - p)}px ${(g.cx - g.r) * (1 - p)}px round ${g.r * (1 - p) + (g.w < 800 ? 20 * p : 0)}px)`;
  reel.style.clipPath = clip(place(), 0);
  addEventListener('resize', () => { if (!ScrollTrigger.isScrolling()) reel.style.clipPath = clip(place(), 0); });

  // reel cycle
  const imgs = $$('#reel img'); let ri = 0;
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
    const srcs = (imgs as unknown as HTMLImageElement[]).map((i) => i.currentSrc || i.src); let done = 0;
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
      .to(o, { p: 1, ease: 'power2.inOut', onUpdate: () => { const g = circ(); reel.style.clipPath = clip(g, o.p); reel.style.transform = g.lift ? `translateY(${-g.lift * o.p}px)` : ''; } }, 0)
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
