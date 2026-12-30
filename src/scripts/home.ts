type Ctx = { gsap: typeof import('gsap').gsap; ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger; $: (s: string) => HTMLElement | null; $$: (s: string) => HTMLElement[]; RM: boolean };

export function initHome({ gsap, ScrollTrigger, $, $$, RM }: Ctx) {
  const frame = $('#frame') as HTMLAnchorElement, ring = $('#ring')!, cap = $('#hcap')!;
  const slides = $$('#frame img') as unknown as HTMLImageElement[];
  const ratio = (i: number) => parseFloat(slides[i].dataset.r || '1.5');
  const st = { p: 0, r: ratio(0), i: 0 };
  const L = (a: number, b: number, t: number) => a + (b - a) * t;
  const gut = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--g')) || 24;
  // One project, framed by the circle on the right. On scroll the circle opens into a frame cut to
  // the image's own proportions (so the whole image shows), centred below the nav, with the caption under it.
  function draw() {
    const W = innerWidth, H = innerHeight, m = W < 800, g = gut(), e = st.p;
    const R = m ? Math.min(W * 0.3, H * 0.19) : Math.min(W * 0.2, H * 0.3);
    const cx = m ? W / 2 : W * 0.72, cy = m ? H * 0.66 : H * 0.47;
    const top = m ? 76 : 96, capH = m ? 110 : 96;
    let fw = W - 2 * g, fh = fw / st.r;
    if (fh > H - top - capH) { fh = H - top - capH; fw = fh * st.r; }
    const w = L(2 * R, fw, e), h = L(2 * R, fh, e), x = L(cx, W / 2, e), y = L(cy, top + (H - top - capH) / 2, e);
    Object.assign(frame.style, { left: x - w / 2 + 'px', top: y - h / 2 + 'px', width: w + 'px', height: h + 'px', borderRadius: L(R, m ? 16 : 22, e) + 'px' });
    const rr = R + 14;
    Object.assign(ring.style, { left: cx - rr + 'px', top: cy - rr + 'px', width: rr * 2 + 'px', height: rr * 2 + 'px', opacity: String(Math.max(0, 1 - e * 2.2)) });
    Object.assign(cap.style, { left: m ? '' : L(cx - R, x - w / 2, e) + 'px', top: y + h / 2 + (m ? 16 : 22) + 'px' });
  }
  draw();
  addEventListener('resize', draw);

  // visitors advance the work; nothing changes on its own
  function show(k: number) {
    const n = slides.length; if (n < 2) return;
    slides[st.i].classList.remove('on');
    st.i = (k + n) % n;
    const s = slides[st.i];
    s.classList.add('on');
    frame.href = s.dataset.href || frame.href;
    frame.setAttribute('aria-label', `${s.dataset.c} case study`);
    $('#hcn')!.textContent = s.dataset.n || '';
    $('#hcd')!.textContent = '— ' + (s.dataset.d || '');
    gsap.to(st, { r: ratio(st.i), duration: RM ? 0 : 0.6, ease: 'power3.inOut', onUpdate: draw });
  }
  $('#hprev')?.addEventListener('click', () => show(st.i - 1));
  $('#hnext')?.addEventListener('click', () => show(st.i + 1));

  // statement words
  const say = $('#say');
  if (say) say.innerHTML = say.textContent!.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');

  // loader: first visit in a session only
  const seen = document.documentElement.classList.contains('seen');
  const load = $('#load');
  const intro = () => {
    if (RM) return;
    gsap.timeline()
      .from('.hhead .line>span', { yPercent: 110, duration: 1, stagger: 0.08, ease: 'power4.out' })
      .from('#ring', { scale: 0.6, opacity: 0, duration: 1.2, ease: 'power4.out' }, '<.1')
      .from('#frame', { scale: 0.85, opacity: 0, duration: 1, ease: 'power3.out' }, '<.1')
      .from('#hcap', { opacity: 0, y: 12, duration: 0.6 }, '<.4');
  };
  if (seen || !load) { load?.remove(); intro(); }
  else {
    try { sessionStorage.setItem('dseen', '1'); } catch {}
    const srcs = slides.map((i) => i.currentSrc || i.src); let done = 0;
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

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=110%', pin: true, scrub: 1, invalidateOnRefresh: true, onRefresh: draw } })
      .to(st, { p: 1, ease: 'power2.inOut', onUpdate: draw }, 0)
      .to('.hhead', { yPercent: -10, opacity: 0, ease: 'power1.in', duration: 0.5 }, 0);

    {
      const tr = $('#track')!;
      const dist = () => tr.scrollWidth - innerWidth;
      gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#services', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: (s) => { ($('#pr') as unknown as SVGElement).style.strokeDashoffset = String(251.3 * (1 - s.progress)); } } });
      $$('.svc img').forEach((im) => gsap.to(im, { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '#services', start: 'top top', end: () => '+=' + dist(), scrub: true } }));
    }
    gsap.to('#say .w', { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '#say', start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}
