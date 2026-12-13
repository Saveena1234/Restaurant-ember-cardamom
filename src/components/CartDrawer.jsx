import Icon from './Icon.jsx';
import { MENU } from '../data/menu.js';
import { rs } from '../utils.js';
import { orderUrl, cartTotal } from '../services/whatsapp.js';
export default function CartDrawer({ open, close, cart, change, remove, note, setNote }) {
  const ids = Object.keys(cart);
  return (<>
    <div id="ov" className={open ? 'open' : ''} onClick={close} />
    <aside id="drawer" className={open ? 'open' : ''} aria-label="Your order" aria-hidden={!open}>
      <div className="dh"><h3>Your Order</h3><button className="ib" aria-label="Close cart" onClick={close} style={{ color: 'inherit', borderColor: 'var(--line)' }}><Icon n="close" /></button></div>
      <div id="items">
        {ids.length ? ids.map(i => (
          <div className="ci" key={i}>
            <b>{MENU[i][0]}</b><b>{rs(MENU[i][3] * cart[i])}</b>
            <div className="q"><button aria-label={'Decrease ' + MENU[i][0]} onClick={() => change(i, -1)}>−</button><span>{cart[i]}</span><button aria-label={'Increase ' + MENU[i][0]} onClick={() => change(i, 1)}>+</button></div>
            <button className="rm" style={{ justifySelf: 'end' }} onClick={() => remove(i)}>Remove</button>
          </div>))
          : <p style={{ textAlign: 'center', padding: '50px 10px', opacity: .7 }}>Your order is empty.<br />Add dishes from the menu to begin.</p>}
      </div>
      <div className="df">
        <div className="t"><span>Total</span><span>{rs(cartTotal(cart))}</span></div>
        <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Message for the restaurant (optional)" aria-label="Message for the restaurant" />
        <a className="btn wa" href={ids.length ? orderUrl(cart, note) : undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!ids.length}>Order via WhatsApp</a>
        <p className="note" style={{ margin: 0 }}></p>
      </div>
    </aside>
  </>);
}
