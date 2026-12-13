import { useState } from 'react';
import Icon from './Icon.jsx';
import { REVIEWS } from '../data/menu.js';
export default function Reviews() {
  const [i, setI] = useState(0), n = REVIEWS.length, r = REVIEWS[i];
  return (
    <section className="dark" id="reviews"><div className="wrap">
      <div className="head"><div><span className="eyebrow">Guest Voices</span><h2>Kind Words.</h2></div></div>
      <div className="slide" aria-live="polite">
        <div className="stars" aria-label={`${r[3]} out of 5 stars`}>{'★'.repeat(r[3]) + '☆'.repeat(5 - r[3])}</div>
        <blockquote>“{r[2]}”</blockquote><b>{r[0]}</b> · {r[1]}
      </div>
      <div className="ctl">
        <button className="ib" aria-label="Previous review" onClick={() => setI((i + n - 1) % n)}><Icon n="left" /></button>
        <span style={{ fontSize: '.8rem', letterSpacing: '.2em' }}>{i + 1} / {n}</span>
        <button className="ib" aria-label="Next review" onClick={() => setI((i + 1) % n)}><Icon n="right" /></button>
      </div>
      <p style={{ textAlign: 'center', fontSize: '.78rem', opacity: .6, marginTop: 22 }}></p>
    </div></section>
  );
}
