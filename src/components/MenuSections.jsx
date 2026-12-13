import { useState } from 'react';
import Dish from './Dish.jsx';
import { MENU, SIG } from '../data/menu.js';
const CATS = ['All Items', 'Starters', 'Vegetarian', 'Non-Vegetarian', 'Main Course', 'Biryani', 'Breads', 'Desserts', 'Beverages'];
export function Signature({ add }) {
  return (
    <section className="dark" id="signature"><div className="wrap">
      <div className="head rv"><div><span className="eyebrow">Signature Dishes</span><h2>Plates We Are Known For.</h2></div><a className="btn ghost" href="#menu">View Full Menu</a></div>
      <div className="sig rv">{SIG.map(n => { const i = MENU.findIndex(m => m[0] === n); return <Dish key={n} m={MENU[i]} i={i} add={add} />; })}</div>
    </div></section>
  );
}
export function Menu({ add }) {
  const [cat, setCat] = useState('All Items'), [q, setQ] = useState('');
  const s = q.trim().toLowerCase();
  const list = MENU.map((m, i) => [m, i]).filter(([m]) =>
    (cat === 'All Items' || (cat === 'Vegetarian' ? m[2] : cat === 'Non-Vegetarian' ? !m[2] : m[1] === cat)) && (!s || (m[0] + ' ' + m[6]).toLowerCase().includes(s)));
  return (
    <section id="menu"><div className="wrap">
      <div className="head"><div><span className="eyebrow">The Menu</span><h2>From Tandoor to Dum Pot.</h2></div><p style={{ maxWidth: 360, opacity: .75, margin: 0 }}><code></code></p></div>
      <div className="filters" role="group" aria-label="Menu categories">{CATS.map(c => <button key={c} className="chip" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
      <label className="sr" htmlFor="q">Search menu</label>
      <input id="q" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search dishes, e.g. paneer, biryani…" />
      <div className="grid" id="mgrid" aria-live="polite">
        {list.length ? list.map(([m, i]) => <Dish key={m[0]} m={m} i={i} add={add} />) : <div className="empty"><h3>No dishes found</h3><p>Try another search or category.</p></div>}
      </div>
    </div></section>
  );
}
