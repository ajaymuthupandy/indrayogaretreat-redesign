'use client';
import { createElement, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { NAV } from './data';
import { Arrow } from './icons';

gsap.registerPlugin(ScrollTrigger);

let lenisRef: Lenis | null = null;

function headerH() {
  const h = document.querySelector('.header') as HTMLElement | null;
  return h ? h.getBoundingClientRect().height : 0;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY - headerH();
  if (lenisRef) lenisRef.scrollTo(y, { duration: 1.15, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
  else window.scrollTo({ top: y, behavior: 'smooth' });
}

/** Heading whose words rise out of their own line box. Wrap words in *stars* for bold. */
export function Split({ as = 'h2', className = 'h2', text }: { as?: string; className?: string; text: string }) {
  const words = text.split(' ');
  return createElement(
    as,
    { className: `${className} split`, 'aria-label': text.replace(/\*/g, '') },
    words.map((w, i) => {
      const bold = w.startsWith('*') && w.endsWith('*');
      const t = w.replace(/\*/g, '');
      return (
        <span className="ln" key={i} aria-hidden="true">
          <span>{bold ? <b>{t}</b> : t}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      );
    }),
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const triggers = NAV.map((n) =>
      ScrollTrigger.create({
        trigger: `#${n.id}`,
        start: () => `top ${headerH() + window.innerHeight * 0.4}px`,
        end: () => `bottom ${headerH() + window.innerHeight * 0.4}px`,
        onToggle: (self) => self.isActive && setActive(n.id),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  useEffect(() => {
    if (open) lenisRef?.stop();
    else lenisRef?.start();
  }, [open]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <header className="header">
        <div className="wrap">
          <a href="#home" className="brand" onClick={(e) => go(e, 'home')} aria-label="Indrayoga Retreat, back to top">
            <Image src="/logo.webp" alt="Indrayoga Retreat logo" width={96} height={96} className="brand-logo" priority quality={90} />
            <span>
              Indrayoga Retreat
              <small>Tabanan, Bali</small>
            </span>
          </a>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''} onClick={(e) => go(e, n.id)}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#rooms" className="btn btn-leaf header-cta" onClick={(e) => go(e, 'rooms')}>
            Book Now <Arrow />
          </a>
          <button className={`burger ${open ? 'open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>
      </header>
      <div className={`mnav ${open ? 'open' : ''}`} aria-hidden={!open}>
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} tabIndex={open ? 0 : -1} onClick={(e) => go(e, n.id)}>
            {n.label}
          </a>
        ))}
        <a href="#rooms" className="btn btn-leaf" tabIndex={open ? 0 : -1} onClick={(e) => go(e, 'rooms')}>
          Book Now <Arrow />
        </a>
      </div>
    </>
  );
}

/** Smooth scroll, scroll-triggered reveals, image slips and footer height sync. */
export function Motion() {
  const done = useRef(false);
  useEffect(() => {
    if (done.current) return;
    done.current = true;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // footer height → --footer-h so the last section + footer fit one screen
    const footer = document.querySelector('.footer') as HTMLElement | null;
    const ro = new ResizeObserver(() => {
      if (!footer) return;
      if (window.innerWidth >= 1024) document.documentElement.style.setProperty('--footer-h', `${footer.offsetHeight}px`);
      else document.documentElement.style.removeProperty('--footer-h');
      ScrollTrigger.refresh();
    });
    if (footer) ro.observe(footer);

    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
      lenisRef = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.utils.toArray<HTMLElement>('.split').forEach((el) => {
        if (el.closest('.hero')) return;
        gsap.from(el.querySelectorAll('.ln > span'), {
          yPercent: 110, duration: 0.6, ease: 'power3.out', stagger: 0.05,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, { y: 22, opacity: 0, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
        gsap.from(el.children, { y: 26, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.07, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
      // image slip: the frame slides open from below while the photo settles from a zoom
      gsap.utils.toArray<HTMLElement>('[data-slip]').forEach((el, i) => {
        const img = el.querySelector('img');
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 94%', once: true } });
        tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.inOut', delay: (i % 3) * 0.06 });
        if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 0.9, ease: 'power3.out' }, '<');
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(onLoad);

    return () => {
      ctx.revert();
      ro.disconnect();
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef = null;
      done.current = false;
    };
  }, []);
  return null;
}

/** 3D tilt that follows the pointer, kept to a few degrees. */
export function useTilt<T extends HTMLElement>(max = 6) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const qx = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' });
    const qy = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      qx(((e.clientX - r.left) / r.width - 0.5) * max * 2);
      qy(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
    };
    const leave = () => { qx(0); qy(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, [max]);
  return ref;
}
