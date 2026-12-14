import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice } from '../data/products.js';

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const [quickView, setQuickView] = useState(false);
  const saved = wishlist.some((w) => w.id === product.id);

  return (
    <article className="group">
      <div className="zoom-img relative overflow-hidden bg-sand" style={{ aspectRatio: '3 / 4' }}>
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
          <img src={product.images[0]} alt={product.name} loading="lazy"
            className="h-full w-full object-cover"
            onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        </Link>
        {/* Hover actions */}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-3 flex-col gap-2 p-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={() => addToCart(product, product.sizes[1] || product.sizes[0], product.colors[0])}
            className="flex items-center justify-center gap-2 bg-ink/90 py-3 text-[10px] uppercase tracking-widest2 text-ivory backdrop-blur transition-colors hover:bg-ink"
          >
            <ShoppingBag size={13} /> Add to Bag
          </button>
          <button
            onClick={() => setQuickView(true)}
            className="flex items-center justify-center gap-2 bg-ivory/90 py-3 text-[10px] uppercase tracking-widest2 backdrop-blur transition-colors hover:bg-ivory"
          >
            <Eye size={13} /> Quick View
          </button>
        </div>
        <button
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          aria-pressed={saved}
          className="absolute right-3 top-3 bg-ivory/80 p-2 backdrop-blur transition-transform hover:scale-110"
        >
          <Heart size={16} strokeWidth={1.5} className={saved ? 'fill-champagne text-champagne' : ''} />
        </button>
      </div>
      <div className="pt-4 text-center">
        <p className="text-[10px] uppercase tracking-widest2 text-stone">{product.type}</p>
        <Link to={`/product/${product.id}`} className="mt-1 inline-block font-serif text-xl link-underline">
          {product.name}
        </Link>
        <p className="mt-1 text-sm text-charcoal">{formatPrice(product.price)}</p>
      </div>

      {quickView && <QuickView product={product} onClose={() => setQuickView(false)} />}
    </article>
  );
}

function QuickView({ product, onClose }) {
  const { addToCart, toggleWishlist } = useStore();
  const [size, setSize] = useState(product.sizes[1] || product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`Quick view: ${product.name}`}>
      <div className="fade-enter absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div className="fade-enter relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-ivory shadow-2xl md:grid-cols-2">
        <img src={product.images[0]} alt={product.name} className="h-64 w-full object-cover md:h-full" />
        <div className="flex flex-col p-7">
          <div className="flex justify-between">
            <p className="text-[10px] uppercase tracking-widest2 text-stone">{product.category} · {product.type}</p>
            <button onClick={onClose} aria-label="Close quick view" className="p-1"><span aria-hidden="true" className="text-xl leading-none">×</span></button>
          </div>
          <h3 className="mt-2 font-serif text-3xl">{product.name}</h3>
          <p className="mt-2 text-lg">{formatPrice(product.price)}</p>
          <p className="mt-4 text-sm leading-relaxed text-charcoal">{product.description}</p>

          <p className="mt-5 text-[10px] uppercase tracking-widest2 text-stone">Colour — {color}</p>
          <div className="mt-2 flex gap-2">
            {product.colors.map((c) => (
              <button key={c} onClick={() => setColor(c)}
                aria-pressed={color === c}
                className={`border px-3 py-1.5 text-xs transition-colors ${color === c ? 'border-ink bg-ink text-ivory' : 'border-sand hover:border-charcoal'}`}>
                {c}
              </button>
            ))}
          </div>
          <p className="mt-4 text-[10px] uppercase tracking-widest2 text-stone">Size</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button key={s} onClick={() => setSize(s)}
                aria-pressed={size === s}
                className={`min-w-[44px] border px-3 py-2 text-xs transition-colors ${size === s ? 'border-ink bg-ink text-ivory' : 'border-sand hover:border-charcoal'}`}>
                {s}
              </button>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => { addToCart(product, size, color); onClose(); }}
              className="flex-1 bg-ink py-3.5 text-[11px] uppercase tracking-widest2 text-ivory transition-colors hover:bg-charcoal">
              Add to Bag
            </button>
            <button onClick={() => toggleWishlist(product)} aria-label="Save to wishlist"
              className="border border-sand px-4 transition-colors hover:border-ink">
              <Heart size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}