'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Split, scrollToId } from './Shell';
import { ADDRESS, EMAIL, FB, FOUNDER_IMGS, GALLERY, IG, NAV, PHONES, WA, waMsg } from './data';
import { Arrow, ArrowL, Check, Close, Fb, Insta, Mail, Phone, Pin, Whatsapp } from './icons';

/* ---------------- Founder: 3D photo deck ---------------- */
export function Founder() {
  const deck = useRef<HTMLDivElement>(null);
  const order = useRef(FOUNDER_IMGS.map((_, i) => i));
  const busy = useRef(false);
  const [front, setFront] = useState(0);

  const layout = useCallback((instant = false) => {
    setFront(order.current[0]);
    const cards = deck.current!.querySelectorAll<HTMLElement>('.deck-card');
    order.current.forEach((cardIdx, pos) => {
      const vis = Math.min(pos, 3);
      gsap.to(cards[cardIdx], {
        x: vis * 54, y: vis * -6, z: -vis * 60, rotationY: -8, rotationZ: vis * 5 - 2, scale: 1 - vis * 0.04,
        opacity: 1, zIndex: 20 - pos, duration: instant ? 0 : 0.7, ease: 'power3.out',
      });
    });
  }, []);

  const next = useCallback((dir = 1) => {
    if (busy.current) return;
    busy.current = true;
    const cards = deck.current!.querySelectorAll<HTMLElement>('.deck-card');
    if (dir > 0) {
      const top = cards[order.current[0]];
      gsap.to(top, {
        x: 340, rotationZ: 16, rotationY: 20, opacity: 0, duration: 0.45, ease: 'power2.in',
        onComplete: () => {
          order.current.push(order.current.shift()!);
          gsap.set(top, { x: 80, opacity: 0 });
          layout();
          busy.current = false;
        },
      });
    } else {
      order.current.unshift(order.current.pop()!);
      const top = cards[order.current[0]];
      gsap.set(top, { x: -320, rotationZ: -14, opacity: 0, zIndex: 30 });
      layout();
      setTimeout(() => (busy.current = false), 500);
    }
  }, [layout]);

  const goTo = (idx: number) => {
    if (busy.current || order.current[0] === idx) return;
    while (order.current[0] !== idx) order.current.push(order.current.shift()!);
    layout();
  };

  useEffect(() => {
    layout(true);
    const el = deck.current!;
    let sx = 0, dragging = false, card: HTMLElement | null = null;
    const down = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest('.deck-card') as HTMLElement | null;
      const cards = el.querySelectorAll<HTMLElement>('.deck-card');
      if (!t || t !== cards[order.current[0]]) return;
      dragging = true; sx = e.clientX; card = t;
    };
    const move = (e: PointerEvent) => {
      if (!dragging || !card) return;
      const dx = e.clientX - sx;
      gsap.to(card, { x: dx, rotationZ: dx * 0.05, duration: 0.2 });
    };
    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 70) next(1);
      else if (Math.abs(dx) < 5) next(1);
      else layout();
    };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    const st = ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => gsap.from(el.querySelectorAll('.deck-card'), { y: 60, opacity: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out', onComplete: () => layout() }),
    });
    return () => { el.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); st.kill(); };
  }, [layout, next]);

  return (
    <section id="founder" className="frame founder t-cream">
      <div className="wrap">
        <div className="deck" ref={deck}>
          {FOUNDER_IMGS.map((src, i) => (
            <div className="deck-card" key={src}>
              <Image src={src} alt={i === 0 ? 'Founder of Indrayoga Retreat' : 'Life at Indrayoga Retreat with our founder'} fill quality={90} sizes="(max-width: 1023px) 90vw, 760px" style={{ objectPosition: '50% 50%' }} />
            </div>
          ))}
          <div className="deck-hint">
            <button aria-label="Previous photo" onClick={() => next(-1)}><ArrowL /></button>
            <button aria-label="Next photo" onClick={() => next(1)}><Arrow /></button>
          </div>
        </div>
        <div className="founder-copy">
          <Split text="Our *Founder*" />
          <p className="role" data-reveal>Founder &amp; Spiritual Guide</p>
          <p className="lead" data-reveal>Born and raised in Bali, sharing traditional healing, yoga and spiritual practice with every guest who arrives.</p>
          <ul data-stagger>
            <li><Check /> Traditional Balinese healing</li>
            <li><Check /> Yoga and meditation guidance</li>
            <li><Check /> Temple ceremonies and local culture</li>
          </ul>
          <div className="row" data-reveal>
            <a href="#contact" className="btn btn-forest" onClick={(e) => { e.preventDefault(); scrollToId('contact'); }}>Get in Touch <Arrow /></a>
            <a href={waMsg('Hello, I would like to speak with the founder of Indrayoga Retreat.')} target="_blank" rel="noopener" className="btn btn-line"><Whatsapp /> WhatsApp</a>
          </div>
          <div className="thumbs">
            {FOUNDER_IMGS.map((src, i) => (
              <button key={src} className={front === i ? 'on' : ''} onClick={() => goTo(i)} aria-label={`Show photo ${i + 1}`}>
                <Image src={src} alt="" fill sizes="120px" quality={80} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Gallery: 3D ring ---------------- */
const RING = GALLERY.filter((_, i) => ![2, 12, 13].includes(i)).slice(0, 16);

export function Gallery() {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [lb, setLb] = useState(-1);
  const angle = useRef(0);
  const vel = useRef(0.05);
  const target = useRef<number | null>(null);
  const dragged = useRef(false);
  const step = 360 / RING.length;

  useEffect(() => {
    const st = stage.current!, rg = ring.current!;
    let r = 600, raf = 0, visible = false;
    const size = () => {
      const h = st.clientHeight, w = st.clientWidth;
      const ch = Math.max(260, Math.min(h * 0.96, 620));
      const cw = Math.min(ch * 0.74, w * 0.6);
      rg.style.setProperty('--cw', `${cw}px`);
      rg.style.setProperty('--ch', `${ch}px`);
      r = Math.round((RING.length * (cw + 22)) / (2 * Math.PI));
      rg.querySelectorAll<HTMLElement>('.ring-item').forEach((it, i) => (it.style.transform = `rotateY(${i * step}deg) translateZ(${r}px)`));
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(st);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loop = () => {
      if (target.current !== null) {
        angle.current += (target.current - angle.current) * 0.09;
        if (Math.abs(target.current - angle.current) < 0.05) target.current = null;
      } else if (!reduce) {
        angle.current -= vel.current;
        vel.current += (0.05 - vel.current) * 0.04;
      }
      rg.style.transform = `translateZ(${-r}px) rotateY(${angle.current}deg)`;
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
      else rg.style.transform = `translateZ(${-r}px) rotateY(${angle.current}deg)`;
    });
    io.observe(st);
    rg.style.transform = `translateZ(${-r}px) rotateY(0deg)`;

    // drag to spin
    let sx = 0, last = 0, down = false;
    const pd = (e: PointerEvent) => { down = true; dragged.current = false; sx = last = e.clientX; target.current = null; };
    const pm = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - last; last = e.clientX;
      if (Math.abs(e.clientX - sx) > 6) dragged.current = true;
      angle.current += dx * 0.18; vel.current = -dx * 0.18;
    };
    const pu = () => { down = false; };
    st.addEventListener('pointerdown', pd);
    window.addEventListener('pointermove', pm);
    window.addEventListener('pointerup', pu);
    // scroll adds a little spin
    const sc = ScrollTrigger.create({ trigger: st, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { vel.current += s.getVelocity() * 0.00004; } });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); sc.kill(); st.removeEventListener('pointerdown', pd); window.removeEventListener('pointermove', pm); window.removeEventListener('pointerup', pu); };
  }, [step]);

  const spin = (d: number) => { target.current = Math.round(angle.current / step) * step + d * step; };

  useEffect(() => {
    if (lb < 0) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLb(-1);
      if (e.key === 'ArrowRight') setLb((i) => (i + 1) % GALLERY.length);
      if (e.key === 'ArrowLeft') setLb((i) => (i - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [lb]);

  return (
    <section id="gallery" className="frame gallery t-deep">
      <div className="wrap">
        <div className="sec-head">
          <Split text="A glimpse of *paradise*" />
          <div className="ring-ctrl" data-reveal>
            <button aria-label="Spin gallery left" onClick={() => spin(1)}><ArrowL /></button>
            <button aria-label="Spin gallery right" onClick={() => spin(-1)}><Arrow /></button>
          </div>
        </div>
        <div className="ring-stage" ref={stage}>
          <div className="ring" ref={ring}>
            {RING.map((g) => (
              <button key={g.src} className="ring-item" aria-label={`Open photo: ${g.alt}`}
                onClick={() => { if (!dragged.current) setLb(GALLERY.findIndex((x) => x.src === g.src)); }}>
                <Image src={g.src} alt={g.alt} fill quality={85} sizes="(max-width: 1023px) 100vw, 680px" draggable={false} />
              </button>
            ))}
          </div>
          <div className="ring-floor" />
        </div>
      </div>
      <div className={`lightbox ${lb >= 0 ? 'open' : ''}`} role="dialog" aria-modal="true" aria-hidden={lb < 0} onClick={(e) => e.target === e.currentTarget && setLb(-1)}>
        {lb >= 0 && (
          <>
            <figure><Image src={GALLERY[lb].src} alt={GALLERY[lb].alt} fill quality={90} sizes="92vw" /></figure>
            <button className="lb-btn lb-close" aria-label="Close" onClick={() => setLb(-1)}><Close /></button>
            <button className="lb-btn lb-prev" aria-label="Previous" onClick={() => setLb((lb - 1 + GALLERY.length) % GALLERY.length)}><ArrowL /></button>
            <button className="lb-btn lb-next" aria-label="Next" onClick={() => setLb((lb + 1) % GALLERY.length)}><Arrow /></button>
            <span className="lb-count">{lb + 1} / {GALLERY.length}</span>
          </>
        )}
      </div>
    </section>
  );
}

/* ---------------- Contact (last section) ---------------- */
export function Contact() {
  return (
    <section id="contact" className="frame contact last t-cream">
      <div className="wrap">
        <div className="contact-copy">
          <Split text="Plan your *retreat*" />
          <div className="c-rows" data-stagger>
            <div className="c-row"><i><Pin /></i><span>{ADDRESS}</span></div>
            <div className="c-row"><i><Phone /></i><span className="phones">{PHONES.map((p) => <a key={p} href={`tel:${p.replace(/[^+\d]/g, '')}`}>{p}</a>)}</span></div>
            <div className="c-row"><i><Mail /></i><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
          </div>
          <div className="row" data-reveal>
            <a href={waMsg('Hello, I would like to know more about Indrayoga Retreat.')} target="_blank" rel="noopener" className="btn btn-forest"><Whatsapp /> Chat on WhatsApp</a>
            <a href={`mailto:${EMAIL}?subject=Booking%20enquiry`} className="btn btn-line">Email us <Arrow /></a>
          </div>
        </div>
        <div className="map" data-reveal>
          <iframe title="Indrayoga Retreat location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent('Indrayoga Retreat, Megati, Selemadeg Timur, Tabanan, Bali')}&z=14&output=embed`} />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-copy">
          <span>© 2026 Indrayoga Retreat. All rights reserved.</span>
          <small>
            Hero photos: <a href="https://commons.wikimedia.org/wiki/File:Rice_fields_at_Jatiluwih._Bali,_Indonesia.JPG" target="_blank" rel="noopener">Paxson Woelber</a> (CC BY-SA 4.0),{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Jatiluwih_Rice_Terraces_-_2015.02_-_panoramio_(1).jpg" target="_blank" rel="noopener">rheins</a> (CC BY 3.0)
          </small>
        </div>
        <nav className="f-nav" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id); }}>{n.label}</a>
          ))}
        </nav>
        <div className="socials">
          <a href={IG} target="_blank" rel="noopener" aria-label="Instagram"><Insta /></a>
          <a href={FB} target="_blank" rel="noopener" aria-label="Facebook"><Fb /></a>
          <a href={WA} target="_blank" rel="noopener" aria-label="WhatsApp"><Whatsapp /></a>
        </div>
      </div>
    </footer>
  );
}
