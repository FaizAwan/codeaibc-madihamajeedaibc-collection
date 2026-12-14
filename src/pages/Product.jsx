import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, ChevronLeft, Check, Truck, RefreshCw, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { products, formatPrice } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';

export default function Product() {
  const { id } = useParams();
  const product = useMemo(() => products.find((p) => p.id === id), [id]);
  const { addToCart, toggleWishlist, wishlist, showToast } = useStore();
  const [imgIndex, setImgIndex] = useState(0);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setImgIndex(0);
    setSize(null);
    setColor(null);
    setError('');
  }, [id]);

  if (!product) {
    return (
      <section className="mx-auto max-w-xl px-5 pb-24 pt-40 text-center">
        <h1 className="font-serif text-4xl">Piece not found</h1>
        <Link to="/shop" className="mt-6 inline-block border border-ink px-8 py-3 text-[11px] uppercase tracking-widest2 hover:bg-ink hover:text-ivory">
          Back to Collections
        </Link>
      </section>
    );
  }

  const saved = wishlist.some((w) => w.id === product.id);
  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleAdd = () => {
    if (!size || !color) {
      setError('Please select a size and colour.');
      return;
    }
    setError('');
    addToCart(product, size, color);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-20 pt-28 md:px-10 md:pt-36">
      <Link to="/shop" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-stone hover:text-ink">
        <ChevronLeft size={14} /> Back to Collections
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="zoom-img overflow-hidden bg-sand" style={{ aspectRatio: '3 / 4' }}>
            <img src={product.images[imgIndex]} alt={`${product.name} — view ${imgIndex + 1}`}
              className="h-full w-full object-cover"
              onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {product.images.map((src, i) => (
              <button key={i} onClick={() => setImgIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-pressed={imgIndex === i}
                className={`overflow-hidden border-2 transition-colors ${imgIndex === i ? 'border-ink' : 'border-transparent'}`}
                style={{ aspectRatio: '3 / 4' }}>
                <img src={src} alt="" className="h-full w-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <p className="text-[11px] uppercase tracking-widest2 text-champagne">{product.category} · {product.type}</p>
          <h1 className="mt-3 font-serif text-4xl font-light md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-2xl">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-lg leading-relaxed text-charcoal">{product.description}</p>

          <div className="mt-8">
            <p className="text-[11px] uppercase tracking-widest2 text-stone">Colour — {color || 'select'}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button key={c} onClick={() => setColor(c)} aria-pressed={color === c}
                  className={`border px-4 py-2.5 text-xs transition-colors ${color === c ? 'border-ink bg-ink text-ivory' : 'border-sand hover:border-charcoal'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-widest2 text-stone">Size — {size || 'select'}</p>
              <button onClick={() => showToast('Size guide: our pieces cut true to size.')} className="text-xs text-stone underline underline-offset-4 hover:text-ink">
                Size guide
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)} aria-pressed={size === s}
                  className={`min-w-[52px] border px-4 py-2.5 text-xs transition-colors ${size === s ? 'border-ink bg-ink text-ivory' : 'border-sand hover:border-charcoal'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="mt-4 text-sm text-red-700" role="alert">{error}</p>}

          <div className="mt-8 flex gap-3">
            <button onClick={handleAdd}
              className="flex-1 bg-ink py-4 text-[11px] uppercase tracking-widest2 text-ivory transition-colors hover:bg-charcoal">
              Add to Bag — {formatPrice(product.price)}
            </button>
            <button onClick={() => toggleWishlist(product)} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={saved}
              className="border border-sand px-5 transition-colors hover:border-ink">
              <Heart size={18} strokeWidth={1.5} className={saved ? 'fill-champagne text-champagne' : ''} />
            </button>
          </div>

          <ul className="mt-8 space-y-2 border-t border-sand pt-6 text-sm text-charcoal">
            {product.details.map((d) => (
              <li key={d} className="flex items-center gap-3"><Check size={14} className="text-champagne" /> {d}</li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-sand pt-6 text-center text-xs text-stone">
            <div className="flex flex-col items-center gap-2"><Truck size={18} strokeWidth={1.5} /> Free worldwide shipping</div>
            <div className="flex flex-col items-center gap-2"><RefreshCw size={18} strokeWidth={1.5} /> 30-day returns</div>
            <div className="flex flex-col items-center gap-2"><ShieldCheck size={18} strokeWidth={1.5} /> Lifetime repairs</div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-24">
          <Reveal>
            <h2 className="font-serif text-3xl font-light md:text-4xl">You May Also Admire</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}><ProductCard product={p} /></Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}