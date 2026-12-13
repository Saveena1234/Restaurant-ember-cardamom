import Photo from './Photo.jsx';
import { art, rs, slug, img } from '../utils.js';
import { P } from '../data/menu.js';
export default function Dish({ m, i, add }) {
  const [name, , veg, price, spice, best, desc, pal] = m;
  return (
    <article className="dish">
      <div className="pic">
        <Photo src={img('dishes/' + slug(name) + '.jpg')} alt={name} fallback={art(P[pal], i + 1, name + ' — placeholder, add a photo')} />
        {best ? <div className="tags"><span className="tag">Bestseller</span></div> : null}
      </div>
      <div className="body">
        <div className="top"><h3><span className={'vg ' + (veg ? 'v' : 'n')} role="img" aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'} />{name}</h3><span className="price">{rs(price)}</span></div>
        <p>{desc}</p>
        <div className="foot">
          <span className="chil" aria-label={`Spice level ${spice} of 3`}>{spice ? '●'.repeat(spice) + '○'.repeat(3 - spice) : 'Mild'}</span>
          <button className="btn sm" onClick={() => add(i)}>Add to order</button>
        </div>
      </div>
    </article>
  );
}
