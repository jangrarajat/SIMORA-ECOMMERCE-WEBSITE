import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../components/commerce/ProductCard";
import QuickView from "../components/commerce/QuickView";
import { products } from "../data/products";
import { money } from "../lib/currency";

const CATS = ["men", "women", "shoes", "accessories"];
const SIZES = ["XS", "S", "M", "L", "XL", "39", "40", "41", "42", "43", "44", "One Size"];
const COLORS = [
  { name: "Camel", hex: "#B69A78" },
  { name: "Ink", hex: "#171717" },
  { name: "Ivory", hex: "#EFE8DD" },
  { name: "Olive", hex: "#777B5B" },
];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [quick, setQuick] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const cat = params.get("cat") || "";
  const sort = params.get("sort") || "featured";
  const q = params.get("q") || "";

  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [maxPrice, setMaxPrice] = useState(25000);
  const [availableOnly, setAvailableOnly] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [cat, sort, q]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (cat) list = list.filter((p) => p.category === cat);
    if (q) {
      const lq = q.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(lq));
    }
    if (selectedSizes.length) list = list.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    if (selectedColors.length) list = list.filter((p) => p.colors.some((c) => selectedColors.includes(c.name)));
    if (availableOnly) list = list.filter((p) => p.available);
    list = list.filter((p) => p.price <= maxPrice);

    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "new": list.reverse(); break;
      default: break;
    }
    return list;
  }, [cat, q, sort, selectedSizes, selectedColors, maxPrice, availableOnly]);

  const toggle = (val, arr, setter) =>
    setter(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);

  const FilterPanel = (
    <div className="space-y-8">
      <div>
        <p className="overline text-muted">Category</p>
        <div className="mt-3 space-y-2 text-sm">
          <button onClick={() => { params.delete("cat"); setParams(params); }} className={!cat ? "text-ink" : "text-muted"}>All</button>
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => { params.set("cat", c); setParams(params); }}
              className={`block capitalize ${cat === c ? "text-ink" : "text-muted"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="overline text-muted">Size</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => toggle(s, selectedSizes, setSelectedSizes)}
              className={`border px-2.5 py-1 text-xs ${selectedSizes.includes(s) ? "border-ink bg-ink text-canvas" : "border-ink/20"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="overline text-muted">Colour</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c.name}
              onClick={() => toggle(c.name, selectedColors, setSelectedColors)}
              className={`h-7 w-7 rounded-full border ${selectedColors.includes(c.name) ? "ring-2 ring-ink ring-offset-2 ring-offset-canvas" : ""}`}
              style={{ background: c.hex }}
              aria-label={c.name}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="overline text-muted">Max Price — {money(maxPrice)}</p>
        <input
          type="range"
          min={2000}
          max={25000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-ink"
        />
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={availableOnly} onChange={(e) => setAvailableOnly(e.target.checked)} className="accent-ink" />
        In stock only
      </label>

      <button
        onClick={() => { setSelectedSizes([]); setSelectedColors([]); setMaxPrice(25000); setAvailableOnly(false); }}
        className="text-xs uppercase tracking-wide underline underline-offset-4"
      >
        Clear All
      </button>
    </div>
  );

  return (
    <main className="pt-28 md:pt-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-12">
          <p className="overline text-muted">{q ? `Search: "${q}"` : "Shop"}</p>
          <h1 className="mt-3 font-serif text-4xl font-light md:text-6xl">
            {cat ? cat.charAt(0).toUpperCase() + cat.slice(1) : "All Products"}
          </h1>
          <p className="mt-3 text-sm text-muted">{filtered.length} items</p>
        </div>

        <div className="grid gap-10 md:grid-cols-[220px_1fr]">
          <aside className="hidden md:block">{FilterPanel}</aside>

          <div>
            <div className="mb-6 flex items-center justify-between gap-4">
              <button onClick={() => setFiltersOpen(true)} className="flex items-center gap-2 text-xs uppercase tracking-wide md:hidden">
                <SlidersHorizontal size={14} /> Filters
              </button>
              <select
                value={sort}
                onChange={(e) => { params.set("sort", e.target.value); setParams(params); }}
                className="border border-ink/20 bg-transparent px-3 py-2 text-xs uppercase tracking-wide focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="new">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 md:gap-8">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={setQuick} />
              ))}
            </div>
            {filtered.length === 0 && (
              <p className="py-24 text-center text-sm text-muted">No products match your filters.</p>
            )}
          </div>
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[80] flex md:hidden">
          <div className="flex-1 bg-ink/50" onClick={() => setFiltersOpen(false)} />
          <div className="w-80 overflow-y-auto bg-canvas p-6">
            <div className="mb-6 flex items-center justify-between">
              <p className="overline">Filters</p>
              <button onClick={() => setFiltersOpen(false)}><X size={18} /></button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}

      {quick && <QuickView product={quick} onClose={() => setQuick(null)} />}
    </main>
  );
}