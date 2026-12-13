import { useEffect, useState } from 'react';
import Photo from './Photo.jsx';
import Icon from './Icon.jsx';
import { art, img } from '../utils.js';
import { P, POSTERS, GAL } from '../data/menu.js';
export function Offers() {
  return (
    <section className="dark" id="offers"><div className="wrap">
      <div className="head rv"><div><span className="eyebrow">Special Offers</span><h2>This Season at the Table.</h2></div><p style={{ maxWidth: 340, opacity: .7, margin: 0 }}></p></div>
      <div className="posters rv">{POSTERS.map((p, i) => (
        <article className="poster" key={p[0]}>
          <Photo src={img(`offers/${i + 1}.jpg`)} alt={p[0]} fallback={art(P[p[3]], i * 3 + 2, p[0] + ' placeholder')} />
          <small>Demo offer · {p[1]}</small><h3>{p[0]}</h3><p>{p[2]}</p>
          <div className="offer">Fictional offer — not valid</div>
          <a className="btn gold sm" href="#reserve" style={{ alignSelf: 'flex-start' }}>{p[4]}</a>
        </article>))}
      </div>
    </div></section>
  );
}
export function Gallery() {
  const [li, setLi] = useState(null), n = GAL.length, closed = li === null;
  useEffect(() => {
    if (closed) return;
    const k = e => { if (e.key === 'Escape') setLi(null); if (e.key === 'ArrowLeft') setLi(x => (x + n - 1) % n); if (e.key === 'ArrowRight') setLi(x => (x + 1) % n); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [closed, n]);
  const pic = i => <Photo src={img(`gallery/${i + 1}.jpg`)} alt={GAL[i][0]} fallback={art(P[GAL[i][1]], i * 2 + 1, GAL[i][0] + ' placeholder')} />;
  return (
    <section className="dark" id="gallery"><div className="wrap">
      <div className="head rv"><div><span className="eyebrow">Gallery</span><h2>The Room, the Fire, the Table.</h2></div><p style={{ maxWidth: 340, opacity: .7, margin: 0 }}></p></div>
      <div className="gal rv">{GAL.map((g, i) => <button key={g[0]} onClick={() => setLi(i)} aria-label={'Open ' + g[0]}>{pic(i)}<span>{g[0]}</span></button>)}</div>
    </div>
    {!closed && (
      <div id="lb" className="open" role="dialog" aria-modal="true" aria-label="Gallery viewer">
        <button className="ib" style={{ top: 18, right: 18 }} aria-label="Close" onClick={() => setLi(null)} autoFocus><Icon n="close" /></button>
        <div id="lbi" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>{pic(li)}</div>
        <div style={{ font: '600 1.4rem var(--serif)' }}>{GAL[li][0]}</div>
        <div style={{ display: 'flex', gap: 14 }}>
          <button className="ib" style={{ position: 'static' }} aria-label="Previous image" onClick={() => setLi((li + n - 1) % n)}><Icon n="left" /></button>
          <button className="ib" style={{ position: 'static' }} aria-label="Next image" onClick={() => setLi((li + 1) % n)}><Icon n="right" /></button>
        </div>
      </div>)}
    </section>
  );
}
