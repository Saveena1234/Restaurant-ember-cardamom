import { useState } from 'react';
import { submitBooking } from '../services/booking.js';
import { CFG } from '../data/settings.js';
import { chatUrl } from '../services/whatsapp.js';
export const vEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const vPhone = v => /^(\+91|91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ''));
const clean = er => Object.fromEntries(Object.entries(er).filter(([, m]) => m));
function Field({ id, label, err, full, children }) {
  return <div className={'f' + (full ? ' full' : '')}><label htmlFor={id}>{label}</label>{children}<span className="err" id={'e-' + id} role="alert">{err}</span></div>;
}
const init = { name: '', phone: '', email: '', date: '', time: '', guests: '2', notes: '' };
export function Reservation() {
  const t = new Date(), iso = new Date(t.getTime() - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const [v, setV] = useState(init), [e, setE] = useState({}), [st, setSt] = useState('idle');
  const set = k => ev => setV({ ...v, [k]: ev.target.value });
  const p = k => ({ id: k, value: v[k], onChange: set(k), 'aria-invalid': !!e[k], 'aria-describedby': 'e-' + k });
  async function submit(ev) {
    ev.preventDefault();
    const g = +v.guests;
    const er = clean({
      name: v.name.trim() ? '' : 'Name is required.',
      phone: !v.phone.trim() ? 'Phone is required.' : vPhone(v.phone) ? '' : 'Enter a valid 10-digit Indian mobile number.',
      email: !v.email.trim() ? 'Email is required.' : vEmail(v.email.trim()) ? '' : 'Enter a valid email address.',
      date: !v.date ? 'Choose a date.' : v.date < iso ? 'Date cannot be in the past.' : '',
      time: v.time ? '' : 'Choose a time.',
      guests: !Number.isInteger(g) || g < 1 || g > 12 ? 'Parties of 1–12 only; contact us for larger groups.' : ''
    });
    setE(er); if (Object.keys(er).length) return;
    setSt('busy'); await submitBooking(v); setSt('done');
  }
  return (
    <section id="reserve"><div className="wrap split">
      <div className="rv"><span className="eyebrow">Reservations</span><h2>Reserve Your Evening.</h2><br />
        <p>Choose your date, time and party size. Large celebrations, private dining and special menus can be noted in the request.</p>
        <p className="note"><code></code>.</p></div>
      <div className="box dark rv">
        {st === 'done' ? (<>
          <span className="eyebrow">Demo booking request</span>
          <h3 style={{ fontSize: '2rem', marginBottom: 16 }}>Thank you, {v.name.trim().split(' ')[0]}.</h3>
          <div className="sum" role="status">{[['Name', v.name], ['Phone', v.phone], ['Email', v.email], ['Date', v.date], ['Time', v.time], ['Guests', v.guests], ['Requests', v.notes]].map(([k, x]) => <div key={k}><span>{k}</span><b>{x || '—'}</b></div>)}</div>
          <p className="note">This is a demonstration. Your request has NOT been sent to any restaurant and no table is reserved.</p><br />
          <button className="btn ghost" onClick={() => { setV(init); setE({}); setSt('idle'); }}>New Request</button>
        </>) : (
          <form onSubmit={submit} noValidate className="form" aria-label="Table reservation request">
            <Field id="name" label="Full name" err={e.name} full><input {...p('name')} autoComplete="name" /></Field>
            <Field id="phone" label="Phone" err={e.phone}><input {...p('phone')} type="tel" autoComplete="tel" placeholder="+91 98765 43210" /></Field>
            <Field id="email" label="Email" err={e.email}><input {...p('email')} type="email" autoComplete="email" /></Field>
            <Field id="date" label="Date" err={e.date}><input {...p('date')} type="date" min={iso} /></Field>
            <Field id="time" label="Time" err={e.time}><select {...p('time')}><option value="">Select time</option>{CFG.times.map(x => <option key={x}>{x}</option>)}</select></Field>
            <Field id="guests" label="Guests (1–12)" err={e.guests} full><input {...p('guests')} type="number" min="1" max="12" /></Field>
            <Field id="notes" label="Special requests" full><textarea {...p('notes')} rows="3" /></Field>
            <div className="f full"><button className="btn gold" type="submit" disabled={st === 'busy'}>{st === 'busy' ? 'Processing…' : 'Request Demo Booking'}</button></div>
          </form>)}
      </div>
    </div></section>
  );
}
export function Contact() {
  const [v, setV] = useState({ name: '', email: '', subject: '', message: '' }), [e, setE] = useState({}), [ok, setOk] = useState(false);
  const p = k => ({ id: k, value: v[k], onChange: ev => setV({ ...v, [k]: ev.target.value }), 'aria-invalid': !!e[k] });
  function submit(ev) {
    ev.preventDefault();
    const er = clean({
      name: v.name.trim() ? '' : 'Name is required.',
      email: !v.email.trim() ? 'Email is required.' : vEmail(v.email.trim()) ? '' : 'Enter a valid email address.',
      subject: v.subject.trim() ? '' : 'Subject is required.',
      message: v.message.trim().length < 10 ? 'Please write at least 10 characters.' : ''
    });
    setE(er); setOk(!Object.keys(er).length);
    if (!Object.keys(er).length) setV({ name: '', email: '', subject: '', message: '' });
  }
  const hrs = CFG.hours.map(h => <li key={h[0]}><span>{h[0]}</span><span>{h[1]}</span></li>);
  return (
    <section id="contact"><div className="wrap split">
      <div className="rv"><span className="eyebrow">Visit &amp; Contact</span><h2>Find Us.</h2><br />
        <div className="info dark" style={{ padding: 32 }}>
          <div><h3>Address</h3>{CFG.addr}<br /><a href={CFG.maps} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold)' }}>Get directions ↗</a></div>
          <div><h3>Hours</h3><ul className="hrs">{hrs}</ul></div>
          <div><h3>Reach us</h3>{CFG.phone}<br />{CFG.email}<br />
            <a href={chatUrl()} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold)' }}>Chat on WhatsApp ↗</a> · <a href="#contact" style={{ color: 'var(--gold)' }}>Instagram (placeholder)</a> · <a href="#contact" style={{ color: 'var(--gold)' }}>Facebook (placeholder)</a></div>
        </div></div>
      <div className="rv"><form onSubmit={submit} noValidate className="form" aria-label="Contact form">
        <Field id="name" label="Name" err={e.name}><input {...p('name')} autoComplete="name" /></Field>
        <Field id="email" label="Email" err={e.email}><input {...p('email')} type="email" /></Field>
        <Field id="subject" label="Subject" err={e.subject} full><input {...p('subject')} /></Field>
        <Field id="message" label="Message" err={e.message} full><textarea {...p('message')} rows="5" /></Field>
        <div className="f full"><button className="btn" type="submit">Send Message</button>
          {ok && <p className="note" role="status">Demo only: your message was validated but not delivered — no backend is connected.</p>}</div>
      </form></div>
    </div></section>
  );
}
