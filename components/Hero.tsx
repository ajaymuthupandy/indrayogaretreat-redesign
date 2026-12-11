'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Split, scrollToId } from './Shell';
import { Arrow, Whatsapp } from './icons';
import { waMsg } from './data';

/* 4K photos are served as-is (no re-compression) so the hero stays sharp on large screens. */
function Photo({ base, alt }: { base: string; alt: string }) {
  return (
    <picture>
      <source media="(max-width: 1023px)" srcSet={`/img/${base}-m.webp`} />
      <img src={`/img/${base}.webp`} alt={alt} width={3840} height={2160} fetchPriority="high" decoding="async" draggable={false} />
    </picture>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = { v: reduce ? 52 : 100 };
    const copy = el.querySelector('.hero-copy') as HTMLElement;
    // the knob centres in the photo area above the text block
    const ro = new ResizeObserver(() => el.style.setProperty('--copy-h', `${copy.offsetHeight}px`));
    ro.observe(copy);

    const set = () => el.style.setProperty('--split', `${state.v}%`);
    set();
    let dragging = false;
    let intro: gsap.core.Tween | null = null;

    const ctx = gsap.context(() => {
      if (reduce) return;
      intro = gsap.to(state, { v: 52, duration: 1.8, ease: 'expo.inOut', delay: 0.3, onUpdate: set });
      gsap.from('.hero .ln > span', { yPercent: 110, duration: 0.6, ease: 'power3.out', stagger: 0.05, delay: 0.5 });
      gsap.from('.hero-cta > *', { y: 18, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.08, delay: 0.9 });
      gsap.to('.ba-base img', { scale: 1.06, yPercent: 3, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
    }, el);

    const toPct = (x: number) => {
      const r = el.getBoundingClientRect();
      return Math.min(96, Math.max(4, ((x - r.left) / r.width) * 100));
    };
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('a,button')) return;
      dragging = true;
      intro?.kill();
      el.classList.add('dragging');
      gsap.to(state, { v: toPct(e.clientX), duration: 0.5, ease: 'power3.out', onUpdate: set });
    };
    const move = (e: PointerEvent) => {
      if (dragging) gsap.to(state, { v: toPct(e.clientX), duration: 0.25, ease: 'power3.out', overwrite: true, onUpdate: set });
    };
    const up = () => { dragging = false; el.classList.remove('dragging'); };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => {
      ctx.revert();
      ro.disconnect();
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, []);

  const key = (e: React.KeyboardEvent) => {
    const el = root.current!;
    const cur = parseFloat(el.style.getPropertyValue('--split')) || 50;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      el.style.setProperty('--split', `${Math.min(96, Math.max(4, cur + (e.key === 'ArrowLeft' ? -5 : 5)))}%`);
    }
  };

  return (
    <section id="home" className="frame hero" ref={root}>
      <h1 className="sr-only">Indrayoga Retreat: traditional healing in the Tabanan jungle, Bali</h1>
      <div className="ba-layer ba-base"><Photo base="hero4k-path" alt="Path through the Jatiluwih rice terraces in Tabanan, Bali" /></div>
      <div className="ba-layer ba-top"><Photo base="hero4k-terraces" alt="Terraced rice fields of Jatiluwih, Tabanan" /></div>
      <div className="ba-shade" />
      <div className="ba-handle" role="slider" tabIndex={0} aria-label="Compare two views of the Tabanan rice terraces" aria-valuemin={0} aria-valuemax={100} aria-valuenow={50} onKeyDown={key}>
        <span className="ba-knob"><img src="/logo.webp" alt="" width={120} height={120} draggable={false} /></span>
      </div>
      <div className="hero-copy">
        <div className="wrap">
          <Split as="p" className="h1 hero-sub" text="Yoga, Balinese healing and *rice-paddy* *calm.*" />
          <div className="hero-cta">
            <a href="#rooms" className="btn btn-leaf" onClick={(e) => { e.preventDefault(); scrollToId('rooms'); }}>
              Book Today <Arrow />
            </a>
            <a href={waMsg('Hello, I would like to know more about Indrayoga Retreat.')} target="_blank" rel="noopener" className="btn btn-ghost">
              <Whatsapp /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
