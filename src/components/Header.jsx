import { useEffect, useState } from 'react';
import { CFG } from '../data/settings.js';
import Icon from './Icon.jsx';
const L = [['home', 'Home'], ['story', 'Our Story'], ['menu', 'Menu'], ['gallery', 'Gallery'], ['reserve', 'Reservations'], ['contact', 'Contact']];
export default function Header({ solid, active, count, openCart }) {
  const [o, setO] = useState(false);
  useEffect(() => { const h = e => e.key === 'Escape' && setO(false); addEventListener('keydown', h); return () => removeEventListener('keydown', h); }, []);
  return (
    <header className={solid ? 'solid' : ''}>
      <div className="demo"></div>
      <div className="wrap bar">
        <a className="logo" href="#home" aria-label={CFG.name + ' home'}>
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M16 3c1 5 6 7 6 13a6 6 0 0 1-12 0c0-3 2-4 3-7 1 1 2 2 2 4 1-3 1-6 1-10z" /><path d="M8 28h16" strokeLinecap="round" /></svg>
          {CFG.brand[0]} <em>&amp;</em> {CFG.brand[1]}
        </a>
        <nav id="nav" className={o ? 'open' : ''} aria-label="Primary">
          <ul>{L.map(([id, t]) => <li key={id}><a href={'#' + id} className={active === id ? 'on' : ''} onClick={() => setO(false)}>{t}</a></li>)}</ul>
        </nav>
        <div className="acts">
          <a className="btn gold sm" href="#reserve">Book a Table</a>
          <button className="ib" onClick={openCart} aria-label="Open order cart"><Icon n="cart" /><span className="cnt">{count}</span></button>
          <button id="burger" className="ib" aria-label="Toggle menu" aria-expanded={o} aria-controls="nav" onClick={() => setO(!o)}><Icon n="menu" /></button>
        </div>
      </div>
    </header>
  );
}
