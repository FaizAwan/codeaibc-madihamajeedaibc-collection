import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CreditCard, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice } from '../data/products.js';

export default function Checkout() {
  const { cart, cartTotal, removeFromCart } = useStore();
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', zip: '', country: 'France', card: '' });
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const shipping = cartTotal >= 500 || cartTotal === 0 ? 0 : 25;
  const total = cartTotal + shipping;

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email required';
    if (form.address.trim().length < 5) errs.address = 'Required';
    if (form.city.trim().length < 2) errs.city = 'Required';
    if (!/^\d{4,10}$/.test(form.zip.replace(/\s/g, ''))) errs.zip = 'Valid postcode required';
    if (form.card.replace(/\s/g, '').length < 12) errs.card = 'Valid card number required';
    setErrors(errs);
    if (Object.keys(errs).length === 0) setPlaced(true);
  };

  const inputCls = (err) =>
    `w-full border-b bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-stone ${err ? 'border-red-600' : 'border-sand focus:border-ink'}`;

  if (placed) {
    return (
      <section className="mx-auto flex min-h-[80vh] max-w-xl flex-col items-center justify-center px-5 pt-24 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-champagne text-champagne">
          <Check size={26} />
        </span>
        <h1 className="mt-6 font-serif text-4xl font-light">Thank You for Your Order</h1>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          Order confirmation has been sent to {form.email}. Your pieces will be hand-wrapped in our
          signature ivory box and delivered within 3–5 business days.
        </p>
        <Link to="/shop" className="mt-8 border border-ink px-9 py-3.5 text-[11px] uppercase tracking-widest2 transition-colors hover:bg-ink hover:text-ivory">
          Continue Exploring
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 pt-24 text-center">
        <h1 className="font-serif text-4xl font-light">Your bag is empty</h1>
        <p className="mt-4 text-sm text-stone">Add a piece to your bag before proceeding to checkout.</p>
        <Link to="/shop" className="mt-8 bg-ink px-9 py-3.5 text-[11px] uppercase tracking-widest2 text-ivory hover:bg-charcoal">
          Explore Collections
        </Link>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-10 md:pt-40">
      <h1 className="font-serif text-4xl font-light md:text-5xl">Checkout</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-5">
        {/* Form */}
        <form onSubmit={submit} noValidate className="lg:col-span-3">
          <h2 className="text-[11px] uppercase tracking-widest2 text-champagne">Delivery Details</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="k-name" className="text-[11px] uppercase tracking-widest2 text-stone">Full name</label>
              <input id="k-name" className={inputCls(errors.name)} value={form.name} onChange={set('name')} placeholder="Jeanne Dupont" />
              {errors.name && <p className="mt-1 text-xs text-red-700" role="alert">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="k-email" className="text-[11px] uppercase tracking-widest2 text-stone">Email</label>
              <input id="k-email" type="email" className={inputCls(errors.email)} value={form.email} onChange={set('email')} placeholder="you@example.com" />
              {errors.email && <p className="mt-1 text-xs text-red-700" role="alert">{errors.email}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="k-address" className="text-[11px] uppercase tracking-widest2 text-stone">Address</label>
              <input id="k-address" className={inputCls(errors.address)} value={form.address} onChange={set('address')} placeholder="12 Rue de la Paix" />
              {errors.address && <p className="mt-1 text-xs text-red-700" role="alert">{errors.address}</p>}
            </div>
            <div>
              <label htmlFor="k-city" className="text-[11px] uppercase tracking-widest2 text-stone">City</label>
              <input id="k-city" className={inputCls(errors.city)} value={form.city} onChange={set('city')} placeholder="Paris" />
              {errors.city && <p className="mt-1 text-xs text-red-700" role="alert">{errors.city}</p>}
            </div>
            <div>
              <label htmlFor="k-zip" className="text-[11px] uppercase tracking-widest2 text-stone">Postcode</label>
              <input id="k-zip" className={inputCls(errors.zip)} value={form.zip} onChange={set('zip')} placeholder="75002" />
              {errors.zip && <p className="mt-1 text-xs text-red-700" role="alert">{errors.zip}</p>}
            </div>
            <div>
              <label htmlFor="k-country" className="text-[11px] uppercase tracking-widest2 text-stone">Country</label>
              <select id="k-country" className="w-full border-b border-sand bg-transparent py-3 text-sm outline-none focus:border-ink" value={form.country} onChange={set('country')}>
                {['France', 'United Kingdom', 'United States', 'Italy', 'Japan', 'Other'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <h2 className="mt-10 flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-champagne">
            <CreditCard size={14} /> Payment
          </h2>
          <div className="mt-5">
            <label htmlFor="k-card" className="text-[11px] uppercase tracking-widest2 text-stone">Card number (demo — no charge is made)</label>
            <input id="k-card" inputMode="numeric" className={inputCls(errors.card)} value={form.card} onChange={set('card')} placeholder="4242 4242 4242 4242" />
            {errors.card && <p className="mt-1 text-xs text-red-700" role="alert">{errors.card}</p>}
          </div>
          <button className="mt-10 flex w-full items-center justify-center gap-3 bg-ink py-4 text-[11px] uppercase tracking-widest2 text-ivory transition-colors hover:bg-charcoal">
            <Lock size={13} /> Place Order — {formatPrice(total)}
          </button>
          <p className="mt-3 text-center text-xs text-stone">This is a demonstration checkout. No payment is processed.</p>
        </form>

        {/* Summary */}
        <aside className="h-fit border border-sand bg-cream p-7 lg:col-span-2" aria-label="Order summary">
          <h2 className="text-[11px] uppercase tracking-widest2 text-champagne">Order Summary</h2>
          <ul className="mt-5 divide-y divide-sand">
            {cart.map((l) => (
              <li key={l.key} className="flex gap-4 py-4">
                <img src={l.image} alt={l.name} width="64" height="84" className="w-16 flex-none object-cover" style={{ height: 84 }} />
                <div className="flex-1 text-sm">
                  <p className="font-serif text-base leading-tight">{l.name}</p>
                  <p className="mt-1 text-xs text-stone">{l.color} · {l.size} · ×{l.qty}</p>
                  <button onClick={() => removeFromCart(l.key)} className="mt-1 text-xs text-stone underline underline-offset-4 hover:text-ink">Remove</button>
                </div>
                <p className="text-sm">{formatPrice(l.price * l.qty)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-sand pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-stone">Subtotal</dt><dd>{formatPrice(cartTotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-stone">Shipping</dt><dd>{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</dd></div>
            <div className="flex justify-between border-t border-sand pt-3 text-base font-medium"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  );
}