import { CFG } from '../data/settings.js';
import { MENU } from '../data/menu.js';
import { rs } from '../utils.js';
export const cartTotal = cart => Object.keys(cart).reduce((s, i) => s + MENU[i][3] * cart[i], 0);
export function orderUrl(cart, note) {
  const ids = Object.keys(cart);
  const lines = ids.map(i => `• ${cart[i]} × ${MENU[i][0]} — ${rs(MENU[i][3] * cart[i])}`).join('\n');
  const n = note.trim();
  const msg = `Hello ${CFG.name}! I’d like to place an order:\n\n${lines}\n\nTotal: ${rs(cartTotal(cart))}${n ? '\n\nNote: ' + n : ''}\n\n(Sent from the website demo)`;
  return `https://wa.me/${CFG.wa}?text=${encodeURIComponent(msg)}`;
}
export const chatUrl = () => `https://wa.me/${CFG.wa}?text=${encodeURIComponent('Hello ' + CFG.name + '!')}`;
