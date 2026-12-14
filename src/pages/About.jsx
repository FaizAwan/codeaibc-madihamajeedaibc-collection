import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { aboutImage, heroImage } from '../data/products.js';

const values = [
  { title: 'Craftsmanship', copy: 'Every ÉLORA piece passes through the hands of artisans whose skills took decades to master. Nothing is rushed; everything is considered.' },
  { title: 'Timeless Design', copy: 'We design for the decade, not the season. Our silhouettes are edited ruthlessly until only the essential remains.' },
  { title: 'Responsible Luxury', copy: 'Traceable materials, family-run mills and ateliers, and a lifetime repair service — luxury that respects its origins.' },
];

export default function About() {
  return (
    <>
      <header className="relative flex min-h-[70vh] items-center overflow-hidden">
        <img src={heroImage} alt="ÉLORA atelier campaign" className="absolute inset-0 h-full w-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative mx-auto max-w-7xl px-5 text-ivory md:px-10">
          <p className="hero-up text-[11px] uppercase tracking-widest2 text-champagneLight">The Maison</p>
          <h1 className="hero-up delay-1 mt-3 max-w-3xl font-serif text-5xl font-light md:text-7xl">The Art of Timeless Fashion</h1>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-10 md:py-28">
        <Reveal>
          <p className="text-[11px] uppercase tracking-widest2 text-champagne">Our Philosophy</p>
          <h2 className="mt-3 font-serif text-4xl font-light leading-tight md:text-5xl">Quiet Luxury, Loud Craft</h2>
          <p className="mt-6 leading-relaxed text-charcoal">
            ÉLORA began in a small Parisian atelier with three sewing machines and one belief: elegance
            is a discipline. Today the maison works with forty-one family-run workshops across France,
            Italy and Scotland — each chosen not for scale, but for soul.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal">
            We release two collections a year. Each garment is prototyped up to nine times before it
            earns the ÉLORA label, and each is made to be repaired, re-tailored and ultimately passed on.
          </p>
        </Reveal>
        <Reveal className="zoom-img overflow-hidden" delay={120}>
          <img src={aboutImage} alt="ÉLORA fitting session in the Paris atelier" loading="lazy"
            className="w-full object-cover" style={{ aspectRatio: '4 / 5' }}
            onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        </Reveal>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Reveal className="text-center">
            <h2 className="font-serif text-4xl font-light md:text-5xl">What We Stand For</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 120}>
                <div className="h-full border border-sand bg-ivory p-9">
                  <span className="font-serif text-4xl text-champagne">0{i + 1}</span>
                  <h3 className="mt-4 font-serif text-2xl">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal">{v.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 text-center md:py-28">
        <Reveal>
          <h2 className="font-serif text-4xl font-light md:text-5xl">Begin Your Edit</h2>
          <p className="mt-4 text-stone">Discover the pieces defining the house this season.</p>
          <Link to="/shop" className="mt-8 inline-flex items-center gap-3 bg-ink px-9 py-4 text-[11px] uppercase tracking-widest2 text-ivory transition-colors hover:bg-charcoal">
            Explore Collections <ArrowRight size={14} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}