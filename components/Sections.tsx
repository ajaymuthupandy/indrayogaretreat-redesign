'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Split, scrollToId, useTilt } from './Shell';
import { ACTIVITIES, ROOMS, waMsg } from './data';
import { Arrow, Compass, Heart, Home, Leaf, Lotus, Temple, Users, Whatsapp } from './icons';

function RoomCard({ r }: { r: (typeof ROOMS)[number] }) {
  const ref = useTilt<HTMLElement>(5);
  return (
    <article className="room" ref={ref}>
      <span className="room-tag">{r.tag}</span>
      <div className="slip" data-slip>
        <Image src={r.img} alt={`${r.name} at Indrayoga Retreat`} fill quality={90} sizes="(max-width: 1023px) 100vw, 50vw" />
      </div>
      <div className="room-body">
        <h3>{r.name}</h3>
        <p>{r.text}</p>
        <div className="room-foot">
          <span><Users /> 2 persons</span>
          <a href={waMsg(`Hello, I would like the price and availability for ${r.name}.`)} target="_blank" rel="noopener">
            Ask for price <Arrow />
          </a>
        </div>
      </div>
    </article>
  );
}

export function Rooms() {
  return (
    <section id="rooms" className="frame rooms t-cream">
      <div className="wrap">
        <div className="sec-head">
          <Split text="Choose your *stay*" />
          <p className="lead" data-reveal>Private rooms above the rice paddies. Rates by phone or email, shared personally.</p>
        </div>
        <div className="room-grid">
          {ROOMS.map((r) => <RoomCard key={r.name} r={r} />)}
        </div>
      </div>
    </section>
  );
}

export function Activities() {
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const hover = useRef(false);

  // gentle auto-advance while the section is on screen and not hovered
  useEffect(() => {
    let id = 0;
    const st = ScrollTrigger.create({
      trigger: wrap.current, start: 'top 75%', end: 'bottom 25%',
      onToggle: (s) => { window.clearInterval(id); if (s.isActive) id = window.setInterval(() => { if (!hover.current) setActive((a) => (a + 1) % ACTIVITIES.length); }, 4800); },
    });
    return () => { st.kill(); window.clearInterval(id); };
  }, []);

  return (
    <section id="activities" className="frame acts t-paper">
      <div className="wrap">
        <div className="sec-head">
          <Split text="Days shaped by *nature*" />
          <p className="lead" data-reveal>Rice-paddy views and cool mountain air in Megati, Tabanan.</p>
        </div>
        <div className="panels" ref={wrap} data-stagger onPointerEnter={() => (hover.current = true)} onPointerLeave={() => (hover.current = false)}>
          {ACTIVITIES.map((a, i) => (
            <button key={a.name} className={`panel ${i === active ? 'on' : ''}`} onClick={() => setActive(i)} onPointerEnter={() => setActive(i)} aria-pressed={i === active} aria-label={a.name}>
              <Image src={a.img} alt="" fill quality={90} sizes="(max-width: 1023px) 100vw, 60vw" />
              <span className="pv">{a.name}</span>
              <span className="pc">
                <strong>{a.name}</strong>
                <small>{a.text}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY = [
  { t: 'Authentic Balinese Experience', p: 'Local culture, ceremonies and healing.', icon: Temple },
  { t: 'Untouched Nature', p: 'Jungle, rivers and rice paddies.', icon: Leaf },
  { t: 'Holistic Wellness', p: 'Yoga, meditation and healing.', icon: Lotus },
  { t: 'Personalized Retreat', p: 'Every programme shaped around you.', icon: Heart },
  { t: 'Hidden Gem Location', p: 'Peaceful Tabanan, away from crowds.', icon: Compass },
  { t: 'Complete Facilities', p: 'Restaurant, gazebos, camping, transport.', icon: Home },
];

export function Why() {
  const photo = useTilt<HTMLDivElement>(4);
  return (
    <section id="advantages" className="frame why t-forest">
      <div className="wrap">
        <div className="why-photo" ref={photo}>
          <div className="slip" data-slip>
            <Image src="/img/aboutbg.webp" alt="Entrance gate of Indrayoga Retreat" fill quality={90} sizes="(max-width: 1023px) 100vw, 45vw" />
          </div>
        </div>
        <div className="why-copy">
          <Split text="Why stay *with us*" />
          <p className="lead" data-reveal>A quiet corner of Bali where nature, culture and healing meet.</p>
          <ul className="reasons" data-stagger>
            {WHY.map((w) => {
              const Icon = w.icon;
              return (
                <li key={w.t}>
                  <i><Icon /></i>
                  <div><h3>{w.t}</h3><p>{w.p}</p></div>
                </li>
              );
            })}
          </ul>
          <div className="row" data-reveal>
            <a href="#contact" className="btn btn-leaf" onClick={(e) => { e.preventDefault(); scrollToId('contact'); }}>Plan your stay <Arrow /></a>
            <a href={waMsg('Hello, I would like to plan a retreat at Indrayoga.')} target="_blank" rel="noopener" className="btn btn-ghost"><Whatsapp /> WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
