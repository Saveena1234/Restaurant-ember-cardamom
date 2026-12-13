const D = { cart: 'M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0', menu: 'M4 7h16M4 12h16M4 17h16', close: 'M6 6l12 12M18 6L6 18', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7', up: 'M6 15l6-6 6 6', wa: 'M4 20l1.3-4.2A8 8 0 1 1 8.3 18.8z' };
export default function Icon({ n }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={D[n]} /></svg>;
}
