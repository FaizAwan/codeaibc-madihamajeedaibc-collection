import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Client Care', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email.';
    if (form.message.trim().length < 10) errs.message = 'Please tell us a little more (10+ characters).';
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  };

  const inputCls = 'w-full border-b border-sand bg-transparent py-3 text-sm outline-none transition-colors focus:border-ink placeholder:text-stone';

  return (
    <>
      <header className="bg-ink pb-16 pt-36 text-center text-ivory md:pb-20 md:pt-44">
        <p className="text-[11px] uppercase tracking-widest2 text-champagneLight">Client Care</p>
        <h1 className="mt-3 font-serif text-5xl font-light md:text-6xl">Contact ÉLORA</h1>
      </header>

      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 md:grid-cols-5 md:px-10 md:py-24">
        <Reveal className="md:col-span-2">
          <h2 className="font-serif text-3xl font-light">We Are at Your Service</h2>
          <p className="mt-4 text-sm leading-relaxed text-charcoal">
            Our client advisors reply within one business day, in English, French, Italian or Japanese.
          </p>
          <ul className="mt-8 space-y-5 text-sm text-charcoal">
            <li className="flex gap-4"><MapPin size={18} className="mt-0.5 flex-none text-champagne" /> 8 Rue Saint-Honoré, 75001 Paris, France</li>
            <li className="flex gap-4"><Phone size={18} className="mt-0.5 flex-none text-champagne" /> +33 1 42 60 00 00</li>
            <li className="flex gap-4"><Mail size={18} className="mt-0.5 flex-none text-champagne" /> care@elora.com</li>
            <li className="flex gap-4"><Clock size={18} className="mt-0.5 flex-none text-champagne" /> Mon–Sat, 10:00–19:00 CET</li>
          </ul>
        </Reveal>

        <Reveal className="md:col-span-3" delay={120}>
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center border border-sand bg-cream p-12 text-center">
              <p className="font-serif text-3xl">Merci, {form.name.split(' ')[0]}.</p>
              <p className="mt-3 max-w-sm text-sm text-stone">
                Your message has been received. A client advisor will write to you within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="border border-sand bg-cream p-8 md:p-10">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="text-[11px] uppercase tracking-widest2 text-stone">Name</label>
                  <input id="c-name" className={inputCls} value={form.name} onChange={set('name')} placeholder="Your full name" />
                  {errors.name && <p className="mt-1 text-xs text-red-700" role="alert">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="text-[11px] uppercase tracking-widest2 text-stone">Email</label>
                  <input id="c-email" type="email" className={inputCls} value={form.email} onChange={set('email')} placeholder="you@example.com" />
                  {errors.email && <p className="mt-1 text-xs text-red-700" role="alert">{errors.email}</p>}
                </div>
              </div>
              <div className="mt-6">
                <label htmlFor="c-topic" className="text-[11px] uppercase tracking-widest2 text-stone">Topic</label>
                <select id="c-topic" className={inputCls} value={form.topic} onChange={set('topic')}>
                  <option>Client Care</option>
                  <option>Orders &amp; Shipping</option>
                  <option>Returns &amp; Repairs</option>
                  <option>Private Appointments</option>
                  <option>Press</option>
                </select>
              </div>
              <div className="mt-6">
                <label htmlFor="c-message" className="text-[11px] uppercase tracking-widest2 text-stone">Message</label>
                <textarea id="c-message" rows="5" className={`${inputCls} resize-none`} value={form.message} onChange={set('message')} placeholder="How may we help you?" />
                {errors.message && <p className="mt-1 text-xs text-red-700" role="alert">{errors.message}</p>}
              </div>
              <button className="mt-8 w-full bg-ink py-4 text-[11px] uppercase tracking-widest2 text-ivory transition-colors hover:bg-charcoal sm:w-auto sm:px-12">
                Send Message
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </>
  );
}