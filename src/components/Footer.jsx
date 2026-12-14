import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const cols = [
  {
    title: 'Maison',
    links: [
      { label: 'Our Story', to: '/about' },
      { label: 'Collections', to: '/shop' },
      { label: 'Women', to: '/shop?category=Women' },
      { label: 'Men', to: '/shop?category=Men' },
    ],
  },
  {
    title: 'Client Care',
    links: [
      { label: 'Contact', to: '/contact' },
      { label: 'Shipping & Returns', to: '/contact' },
      { label: 'Size Guide', to: '/contact' },
      { label: 'Care Instructions', to: '/contact' },
    ],
  },
  {
    title: 'Boutiques',
    links: [
      { label: 'Paris — 8 Rue Saint-Honoré', to: '/contact' },
      { label: 'New York — 21 Greene St', to: '/contact' },
      { label: 'Milan — Via Montenapoleone', to: '/contact' },
      { label: 'Tokyo — Omotesandō', to: '/contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="font-serif text-3xl tracking-[0.28em]">ÉLORA</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
              Founded on a single conviction: that true style never announces itself. ÉLORA crafts
              enduring pieces in the great European ateliers — quietly, carefully, and to last a lifetime.
            </p>
            <div className="mt-6 flex gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#/contact" aria-label="ÉLORA on social media" className="border border-ivory/20 p-2.5 transition-colors hover:border-champagne hover:text-champagne">
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
          {cols.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-[11px] uppercase tracking-widest2 text-champagne">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="link-underline text-sm text-ivory/70 hover:text-ivory">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} ÉLORA Maison de Couture. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <span className="inline-flex items-center gap-2"><MapPin size={13} /> Paris · New York · Milan · Tokyo</span>
            <span className="inline-flex items-center gap-2"><Phone size={13} /> +33 1 42 60 00 00</span>
            <span className="inline-flex items-center gap-2"><Mail size={13} /> care@elora.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}