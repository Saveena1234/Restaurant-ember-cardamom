import { useState } from 'react';
import { CFG } from '../data/settings.js';
import { vEmail } from './Forms.jsx';
export default function Footer() {
  const [em, setEm] = useState(''), [msg, setMsg] = useState(null);
  const hrs = CFG.hours.map(h => <li key={h[0]}><span>{h[0]}</span><span>{h[1]}</span></li>);
  return (
    <footer><div className="wrap">
      <div className="fg">
        <div><a className="logo" href="#home">{CFG.brand[0]} <em>&amp;</em> {CFG.brand[1]}</a><p style={{ marginTop: 14, opacity: .75, maxWidth: 300 }}>Where Tradition Meets the Art of Fire. A fictional restaurant brand created as a website demonstration.</p></div>
        <div><h4>Explore</h4><ul><li><a href="#story">Our Story</a></li><li><a href="#menu">Menu</a></li><li><a href="#offers">Offers</a></li><li><a href="#gallery">Gallery</a></li><li><a href="#reserve">Reservations</a></li></ul></div>
        <div><h4>Hours</h4><ul className="hrs">{hrs}</ul><div style={{ marginTop: 12, opacity: .8 }}>{CFG.email}</div></div>
        <div><h4>Newsletter</h4>
          <form className="nl" noValidate onSubmit={e => { e.preventDefault(); setMsg(vEmail(em.trim())); }}>
            <label className="sr" htmlFor="nm">Email</label><input id="nm" type="email" value={em} onChange={e => setEm(e.target.value)} placeholder="Your email" />
            <button className="btn gold sm" type="submit">Join</button>
          </form>
          <p className="err" role="status" style={{ marginTop: 8, color: msg ? 'var(--gold)' : undefined }}>{msg === null ? '' : msg ? 'Demo: not subscribed — no mailing list is connected.' : 'Enter a valid email address.'}</p></div>
      </div>
      <div className="legal"><span>© {new Date().getFullYear()} {CFG.name} — fictional demo, not a real business.</span><a href="#home">Back to top ↑</a></div>
    </div></footer>
  );
}
