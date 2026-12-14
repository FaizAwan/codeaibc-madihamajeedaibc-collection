import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import Reveal from "../components/Reveal";
import ProductCard from "../components/ProductCard";
import { PRODUCTS, COLLECTIONS, CATEGORIES } from "../data/products";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const collectionParam = searchParams.get("collection") || "all";

  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Sync category filter when arriving from a collection card (?collection=…)
  useEffect(() => {
    setCategory("all");
  }, [collectionParam]);

  const collection = COLLECTIONS.find((c) => c.id === collectionParam) || null;

  let items = PRODUCTS.filter(
    (p) =>
      (collectionParam === "all" || p.collection === collectionParam) &&
      (category === "all" || p.category === category)
  );

  if (sort === "price-asc") items = [...items].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") items = [...items].sort((a, b) => b.price - a.price);
  if (sort === "name") items = [...items].sort((a, b) => a.name.localeCompare(b.name));

  function setCollection(id) {
    setSearchParams(id === "all" ? {} : { collection: id });
  }

  const filterPanel = (
    <div className="space-y-8">
      <div>
        <h3 className="text-xs tracking-[0.25em] uppercase mb-4">Collection</h3>
        <ul className="space-y-2 text-sm">
          <li>
            <button
              onClick={() => setCollection("all")}
              className={"hover:opacity-60 transition-opacity " + (collectionParam === "all" ? "border-b border-black pb-0.5" : "")}
            >
              All Collections
            </button>
          </li>
          {COLLECTIONS.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => setCollection(c.id)}
                className={"hover:opacity-60 transition-opacity " + (collectionParam === c.id ? "border-b border-black pb-0.5" : "")}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-xs tracking-[0.25em] uppercase mb-4">Category</h3>
        <ul className="space-y-2 text-sm">
          <li>
            <button
              onClick={() => setCategory("all")}
              className={"hover:opacity-60 transition-opacity " + (category === "all" ? "border-b border-black pb-0.5" : "")}
            >
              All
            </button>
          </li>
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => setCategory(cat)}
                className={"hover:opacity-60 transition-opacity " + (category === cat ? "border-b border-black pb-0.5" : "")}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <main className="pt-28 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <header className="mb-12">
          <p className="text-xs tracking-[0.35em] uppercase text-neutral-500 mb-4">
            {collection ? "Collection" : "The Boutique"}
          </p>
          <h1 className="font-serif text-4xl md:text-6xl">
            {collection ? collection.name : "Shop All"}
          </h1>
          {collection && <p className="mt-3 text-neutral-600">{collection.tagline}</p>}
        </header>

        <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-12">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">{filterPanel}</aside>

          {/* Toolbar */}
          <div>
            <div className="flex items-center justify-between mb-8 gap-4">
              <button
                onClick={() => setFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase border border-black/20 px-4 py-3"
              >
                <SlidersHorizontal size={14} /> Filters
              </button>
              <p className="text-sm text-neutral-500 hidden lg:block">
                {items.length} {items.length === 1 ? "piece" : "pieces"}
              </p>
              <label className="inline-flex items-center gap-2 text-sm">
                <span className="sr-only">Sort products</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="border border-black/20 px-4 py-3 text-xs tracking-[0.15em] uppercase bg-transparent focus:outline-none focus:border-black"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name: A–Z</option>
                </select>
              </label>
            </div>

            {/* Grid */}
            {items.length === 0 ? (
              <div className="text-center py-24 border border-black/10">
                <p className="font-serif text-2xl">No pieces found</p>
                <p className="mt-2 text-sm text-neutral-500">
                  Try a different collection or category.
                </p>
                <button
                  onClick={() => { setCollection("all"); setCategory("all"); }}
                  className="mt-6 text-xs tracking-[0.25em] uppercase border-b border-black pb-1"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((p, i) => (
                  <Reveal key={p.id} delay={Math.min(i, 5) * 60}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button className="absolute inset-0 bg-black/50" aria-label="Close filters" onClick={() => setFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white p-8 overflow-y-auto drawer-enter">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-2xl">Filters</h2>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close" className="p-2 hover:opacity-60">
                <X size={20} />
              </button>
            </div>
            {filterPanel}
          </div>
        </div>
      )}
    </main>
  );
}