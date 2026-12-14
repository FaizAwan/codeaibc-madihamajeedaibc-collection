import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Heart, ShoppingBag, X, ChevronRight } from "lucide-react";
import Reveal from "../components/Reveal";
import ProductCard from "../components/ProductCard";
import { PRODUCTS, COLLECTIONS, img, formatPrice } from "../data/products";

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function submit(e) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
  }

  return (
    <form onSubmit={submit} className="mt-8 flex max-w-md mx-auto">
      <label htmlFor="nl-email" className="sr-only">Email address</label>
      <input
        id="nl-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        className="flex-1 bg-transparent border border-black/20 px-5 py-3.5 text-sm tracking-wide placeholder-black/40 focus:outline-none focus:border-black"
      />
      <button
        type="submit"
        className="bg-black text-white px-7 text-xs tracking-[0.2em] uppercase hover:bg-neutral-800 transition-colors"
      >
        Subscribe
      </button>
      {done && (
        <p className="sr-only" role="status">Thank you — welcome to the world of ÉLORA.</p>
      )}
    </form>
  );
}

export default function Home() {
  const bestsellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 4);
  const [quick, setQuick] = useState(null);

  return (
    <main>
      {/* ─── HERO ─── */}
      <section className="relative h-screen min-h-[620px] flex items-center overflow-hidden">
        <img
          src={img("1483985988355-763728e1935b")}
          alt="ÉLORA autumn campaign — model in an ivory tailored ensemble"
          className="absolute inset-0 w-full h-full object-cover"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="max-w-2xl text-white hero-up">
            <p className="text-xs tracking-[0.35em] uppercase mb-6 text-white/80">
              Autumn — Winter Collection
            </p>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.05]">
              Timeless Elegance.
              <br />
              Modern Expression.
            </h1>
            <p className="mt-6 text-base md:text-lg text-white/85 max-w-md">
              Discover a world where luxury meets individuality.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 delay-3">
              <Link
                to="/shop"
                className="bg-white text-black px-9 py-4 text-xs tracking-[0.25em] uppercase hover:bg-neutral-200 transition-colors inline-flex items-center gap-2"
              >
                Explore Collection <ArrowRight size={14} />
              </Link>
              <Link
                to="/about"
                className="border border-white/60 text-white px-9 py-4 text-xs tracking-[0.25em] uppercase hover:bg-white/10 transition-colors"
              >
                Discover More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── COLLECTIONS ─── */}
      <section className="py-24 md:py-32 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal className="text-center mb-16">
            <p className="text-xs tracking-[0.35em] uppercase text-neutral-500 mb-4">Curated</p>
            <h2 className="font-serif text-4xl md:text-5xl">Featured Collections</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COLLECTIONS.map((c, i) => (
              <Reveal key={c.id} delay={i * 80}>
                <Link
                  to={"/shop?collection=" + c.id}
                  className="group relative block overflow-hidden aspect-[3/4]"
                >
                  <img
                    src={c.image}
                    alt={c.name + " — editorial collection imagery"}
                    loading="lazy"
                    className="zoom-img absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h3 className="font-serif text-2xl">{c.name}</h3>
                    <p className="text-sm text-white/80 mt-1">{c.tagline}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase link-underline">
                      Discover <ChevronRight size={14} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BESTSELLERS ─── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-xs tracking-[0.35em] uppercase text-neutral-500 mb-4">Most Loved</p>
              <h2 className="font-serif text-4xl md:text-5xl">Bestsellers</h2>
            </div>
            <Link to="/shop" className="text-xs tracking-[0.25em] uppercase inline-flex items-center gap-2 link-underline">
              View All <ArrowRight size={14} />
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.map((p, i) => (
              <Reveal key={p.id} delay={i * 70}>
                <ProductCard product={p} onQuickView={setQuick} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BRAND STORY ─── */}
      <section className="py-24 md:py-32 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={img("1550614000-4895a10e1bfd")}
                alt="Atelier craftsmanship — hands finishing a garment"
                loading="lazy"
                className="zoom-img w-full h-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xs tracking-[0.35em] uppercase text-neutral-500 mb-4">Our Philosophy</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              The Art of Timeless Fashion
            </h2>
            <p className="mt-6 text-neutral-600 leading-relaxed">
              ÉLORA was founded on a single conviction: true luxury is never loud. Every garment
              begins in our Paris atelier, where master tailors shape natural fibres into
              silhouettes designed to outlive seasons.
            </p>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              We work with heritage mills in Italy and France, favouring craftsmanship over
              speed and quality over quantity — because elegance, like character, is built
              slowly.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase border-b border-black pb-1 hover:opacity-60 transition-opacity"
            >
              Our Story <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ─── CAMPAIGN GALLERY ─── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal className="text-center mb-16">
            <p className="text-xs tracking-[0.35em] uppercase text-neutral-500 mb-4">Editorial</p>
            <h2 className="font-serif text-4xl md:text-5xl">The Campaign</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <Reveal className="md:col-span-7">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={img("1490481651871-ab68de25d43d")} alt="Campaign look one — flowing ivory gown" loading="lazy" className="zoom-img w-full h-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={100} className="md:col-span-5 md:mt-16">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={img("1539109136881-3be0616acf4e")} alt="Campaign look two — camel outerwear" loading="lazy" className="zoom-img w-full h-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={150} className="md:col-span-5 md:-mt-10">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={img("1469334031218-e382a71b716b")} alt="Campaign look three — summer silk" loading="lazy" className="zoom-img w-full h-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={200} className="md:col-span-7">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={img("1509631179647-0177331693ae")} alt="Campaign look four — tailored ivory" loading="lazy" className="zoom-img w-full h-full object-cover" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <section className="py-24 md:py-32 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal className="text-center mb-16">
            <p className="text-xs tracking-[0.35em] uppercase text-neutral-500 mb-4">Testimonials</p>
            <h2 className="font-serif text-4xl md:text-5xl">Words From Our Clients</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Amélie R.", text: "The silk dress I bought two years ago still looks impeccable. ÉLORA understands what timeless truly means.", loc: "Paris" },
              { name: "Sofia M.", text: "Impeccable tailoring and service that feels personal. The blazer is the finest I have ever owned.", loc: "Milan" },
              { name: "Daniel K.", text: "From the unboxing to the first wear — everything whispers quality. My go-to house for eveningwear.", loc: "London" },
            ].map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <figure className="bg-white p-10 h-full flex flex-col">
                  <div className="flex gap-1 text-neutral-900 mb-5" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, s) => <Star key={s} size={14} fill="currentColor" />)}
                  </div>
                  <blockquote className="font-serif text-lg leading-relaxed flex-1">“{t.text}”</blockquote>
                  <figcaption className="mt-6 text-xs tracking-[0.2em] uppercase text-neutral-500">
                    {t.name} — {t.loc}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER ─── */}
      <section className="py-24 md:py-32 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <Reveal>
            <p className="text-xs tracking-[0.35em] uppercase text-neutral-500 mb-4">Newsletter</p>
            <h2 className="font-serif text-3xl md:text-5xl">A World of Elegance, In Your Inbox</h2>
            <NewsletterForm />
          </Reveal>
        </div>
      </section>

      {/* ─── QUICK VIEW ─── */}
      {quick && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={"Quick view: " + quick.name}>
          <button className="absolute inset-0 bg-black/50" aria-label="Close quick view" onClick={() => setQuick(null)} />
          <div className="relative bg-white max-w-3xl w-full grid sm:grid-cols-2 drawer-enter">
            <img src={quick.image} alt={quick.name} className="w-full h-64 sm:h-full object-cover" />
            <div className="p-8">
              <button onClick={() => setQuick(null)} className="absolute top-4 right-4 p-2 hover:opacity-60" aria-label="Close">
                <X size={20} />
              </button>
              <p className="text-xs tracking-[0.25em] uppercase text-neutral-500">{quick.category}</p>
              <h3 className="font-serif text-2xl mt-2">{quick.name}</h3>
              <p className="mt-2 text-lg">{formatPrice(quick.price)}</p>
              <p className="mt-4 text-sm text-neutral-600 leading-relaxed">{quick.description}</p>
              <Link
                to={"/product/" + quick.id}
                className="mt-6 inline-flex items-center gap-2 bg-black text-white px-8 py-3.5 text-xs tracking-[0.25em] uppercase hover:bg-neutral-800 transition-colors"
              >
                <ShoppingBag size={14} /> View Product
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}