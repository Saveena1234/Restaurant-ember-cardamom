export const rs = n => '₹' + n.toLocaleString('en-IN');
export const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const img = p => import.meta.env.BASE_URL + 'images/' + p;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Illustrated placeholder plate, used when a photo file is missing.
export function art(c, seed, label) {
  let d = '';
  for (let i = 0; i < 11; i++) { const a = i * 2.4 + seed, r = 15 + ((i * 37 + seed * 11) % 24); d += `<circle cx="${(50 + Math.cos(a) * r).toFixed(1)}" cy="${(50 + Math.sin(a) * r).toFixed(1)}" r="${1.5 + i % 3}" fill="${c[2]}" opacity=".85"/>`; }
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(label)}"><rect width="100" height="100" fill="${c[3]}"/><circle cx="50" cy="53" r="43" fill="#0005"/><circle cx="50" cy="50" r="42" fill="#f5efe5"/><circle cx="50" cy="50" r="36" fill="none" stroke="#a9b88c" stroke-width=".6"/><circle cx="50" cy="50" r="31" fill="${c[0]}"/><circle cx="50" cy="50" r="22" fill="${c[1]}"/>${d}</svg>`;
}
