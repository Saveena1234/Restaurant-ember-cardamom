import { useState } from 'react';
import Photo from './Photo.jsx';
import { art, img } from '../utils.js';
import { P } from '../data/menu.js';
export function Hero() {
  const [ok, setOk] = useState(true);
  return (
    <section id="home">
      {ok
        ? <img className="herobg" src={img('hero.jpg')} alt="" onError={() => setOk(false)} />
        : <div className="plate" role="img" aria-label="Illustrated biryani plate — add public/images/hero.jpg" dangerouslySetInnerHTML={{ __html: art(P.y, 3, 'Biryani') }} />}
      <div className="wrap">
        <span className="eyebrow" style={{ color: 'var(--gold)' }}>Contemporary Indian Dining · Hyderabad</span>
        <h1>An Unforgettable Journey Through <i>Indian</i> Flavours.</h1>
        <p className="lead">Discover the soul of Indian cuisine, thoughtfully reimagined through exceptional ingredients, timeless recipes and the art of fire.</p>
        <div className="ctas"><a className="btn gold" href="#menu">Explore Our Menu</a><a className="btn ghost" href="#reserve">Reserve Your Table</a></div>
      </div>
      <a className="scroll" href="#story">Scroll</a>
    </section>
  );
}
export function Story() {
  return (
    <section id="story"><div className="wrap split">
      <div className="frame rv"><Photo src={img('story.jpg')} alt="Chefs at the tandoor" fallback={art(P.o, 5, 'Tandoor — placeholder')} /></div>
      <div className="rv">
        <span className="eyebrow">Our Story</span><h2>A Story Told Through Flavour.</h2><br />
        <p>Ember &amp; Cardamom began with a simple conviction: the grandest Indian meals are built on patience. Slow dum pots sealed with dough, tandoors fed with charcoal, spice blends ground each morning.</p>
        <p>We source Kashmiri saffron, aged basmati and dairy from small farms, then let the fire do what it has always done best. Service follows the same philosophy — unhurried, generous and quietly attentive, like being a guest in a family home.</p>
        <div className="facts"><div><b>12 hr</b><span>Slow-set dal</span></div><div><b>100%</b><span>Charcoal tandoor</span></div><div><b>Daily</b><span>Hand-ground masalas</span></div></div>
        <a className="btn" href="#chef">Meet the Chef</a>
      </div>
    </div></section>
  );
}
export function Chef() {
  return (
    <section className="chef" id="chef"><div className="wrap split">
      <div className="portrait rv" role="img" aria-label="Chef portrait placeholder">A</div>
      <div className="rv">
        <span className="eyebrow">The Chef</span><h2>Chef Aarav Menon.</h2><br />
        <p><i>Fictional demo biography — replace with the real chef’s story.</i></p>
        <p>“Fire is an ingredient. Respect it, and the rest of the dish follows.” Chef Aarav cooks from memory of home kitchens across India, balancing heat, sweetness and smoke rather than chasing spice for its own sake.</p>
        <div className="tech"><div><b>Dum</b>Sealed, slow-steamed</div><div><b>Tandoor</b>Charcoal, 480°C</div><div><b>Tadka</b>Spices bloomed to order</div></div>
      </div>
    </div></section>
  );
}
