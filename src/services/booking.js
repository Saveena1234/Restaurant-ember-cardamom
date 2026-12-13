// Demo only. Replace the body with a real call, e.g.
// return fetch('/api/reservations', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) }).then(r => r.json());
export const submitBooking = data => new Promise(res => setTimeout(() => res({ demo: true, data }), 1000));
