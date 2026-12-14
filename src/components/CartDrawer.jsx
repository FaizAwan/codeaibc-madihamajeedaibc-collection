import { Link } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice } from '../data/products.js';

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeFromCart, updateQty, cartTotal } = useStore();
  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div className="fade-enter absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
      <aside className="drawer-enter absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        <div className="flex items-center justify-between border-b border-sand px-6 py-5">
          <h2 className="font-serif text-2xl">Your Bag ({cart.reduce((s, l) => s + l.qty, 0)})</h2>
          <button onClick={() => setCartOpen(false)} aria-label="Close bag" className="p-1">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <ShoppingBag size={40} strokeWidth={1} className="text-stone" />
            <p className="font-serif text-2xl">Your bag is empty</p>
            <p className="text-sm text-stone">Beautiful things await. Begin your edit.</p>
            <Link
              to="/shop"
              onClick={() => setCartOpen(false)}
              className="mt-2 border border-ink px-8 py-3 text-[11px] uppercase tracking-widest2 transition-colors hover:bg-ink hover:text-ivory"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6 py-4">
              {cart.map((l) => (
                <li key={l.key} className="flex gap-4 border-b border-sand/70 py-4">
                  <img src={l.image} alt={l.name} width="80" height="104" className="h-26 w-20 flex-none object-cover" style={{ height: 104 }} />
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <p className="font-serif text-lg leading-tight">{l.name}</p>
                      <p className="text-sm">{formatPrice(l.price * l.qty)}</p>
                    </div>
                    <p className="mt-1 text-xs uppercase tracking-wider text-stone">{l.color} · Size {l.size}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center border border-sand">
                        <button className="p-2" aria-label="Decrease quantity" onClick={() => updateQty(l.key, -1)}><Minus size={13} /></button>
                        <span className="w-7 text-center text-sm">{l.qty}</span>
                        <button className="p-2" aria-label="Increase quantity" onClick={() => updateQty(l.key, 1)}><Plus size={13} /></button>
                      </div>
                      <button className="text-xs uppercase tracking-wider text-stone underline-offset-4 hover:text-ink hover:underline" onClick={() => removeFromCart(l.key)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-sand px-6 py-5">
              <div className="flex justify-between text-sm">
                <span className="uppercase tracking-widest2 text-stone">Subtotal</span>
                <span className="font-medium">{formatPrice(cartTotal)}</span>
              </div>
              <p className="mt-1 text-xs text-stone">Complimentary shipping &amp; returns on all orders.</p>
              <Link
                to="/checkout"
                onClick={() => setCartOpen(false)}
                className="mt-4 block bg-ink py-4 text-center text-[11px] uppercase tracking-widest2 text-ivory transition-colors hover:bg-charcoal"
              >
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}