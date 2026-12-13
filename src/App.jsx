import { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import { Hero, Story, Chef } from './components/Intro.jsx';
import { Signature, Menu } from './components/MenuSections.jsx';
import { Offers, Gallery } from './components/Showcase.jsx';
import { Reservation, Contact } from './components/Forms.jsx';
import Reviews from './components/Reviews.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Icon from './components/Icon.jsx';
import { MENU } from './data/menu.js';
import { chatUrl } from './services/whatsapp.js';

export default function App() {
  const [cart, setCart] = useState({}), [open, setOpen] = useState(false), [note, setNote] = useState(''), [toast, setToast] = useState('');
  const [solid, setSolid] = useState(false), [prog, setProg] = useState(0), [top, setTop] = useState(false), [active, setActive] = useState('home');
  const tt = useRef();
  const add = i => { setCart(c => ({ ...c, [i]: (c[i] || 0) + 1 })); setToast(MENU[i][0] + ' added to order'); clearTimeout(tt.current); tt.current = setTimeout(() => setToast(''), 2200); };
  const change = (i, d) => setCart(c => { const n = (c[i] || 0) + d, x = { ...c }; if (n < 1) delete x[i]; else x[i] = n; return x; });
  const remove = i => setCart(c => { const x = { ...c }; delete x[i]; return x; });
  useEffect(() => {
    const on = () => { const y = scrollY, h = document.documentElement; setSolid(y > 60); setProg(y / Math.max(1, h.scrollHeight - innerHeight) * 100); setTop(y > 700); };
    on(); addEventListener('scroll', on, { passive: true });
    const k = e => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k);
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[id]').forEach(s => io.observe(s));
    const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll('.rv').forEach(x => ro.observe(x));
    return () => { removeEventListener('scroll', on); removeEventListener('keydown', k); io.disconnect(); ro.disconnect(); };
  }, []);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  return (<>
    <div id="prog" style={{ width: prog + '%' }} />
    <a className="sr" href="#menu">Skip to menu</a>
    <Header solid={solid} active={active} count={count} openCart={() => setOpen(true)} />
    <main><Hero /><Story /><Signature add={add} /><Menu add={add} /><Offers /><Reservation /><Gallery /><Chef /><Reviews /><Contact /></main>
    <Footer />
    <div className="fab">
      <button id="top" className={top ? 'show' : ''} aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}><Icon n="up" /></button>
      <a href={chatUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><Icon n="wa" /></a>
    </div>
    <div id="sticky"><a className="btn gold" href="#reserve">Book a Table</a></div>
    <CartDrawer open={open} close={() => setOpen(false)} cart={cart} change={change} remove={remove} note={note} setNote={setNote} />
    <div id="toast" role="status" className={toast ? 'show' : ''}>{toast}</div>
  </>);
}
