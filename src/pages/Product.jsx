import { useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { money } from "../lib/currency";
import ProductCard from "../components/commerce/ProductCard";
import SizeGuide from "../components/commerce/SizeGuide";

export default function Product() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const { dispatch } = useCart();
  const { toggle, has } = useWishlist();

  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(product?.sizes[0]);
  const [color, setColor] = useState(product?.colors[0].name);
  const [qty, setQty] = useState(1);
  const [guideOpen, setGuideOpen] = useState(false);
  const [tab, setTab] = useState("description");
  const [zoom, setZoom] = useState({ active: false, x: 0, y: 0 });
  const imgRef = useRef(null);

  if (!product) return <div className="p-32 text-center">Product not found.</div>;

  const discounted = product.compareAt > product.price;
  const liked = has(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const onMouseMove = (e) => {
    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoom({ active: true, x, y });
  };

  return (
    <main className="pt-28 md:pt-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <p className="text-xs text-muted">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.name}
        </p>

        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <div
              ref={imgRef}
              onMouseMove={onMouseMove}
              onMouseLeave={() => setZoom((z) => ({ ...z, active: false }))}
              className="relative aspect-[3/4] overflow-hidden bg-ink/5"
            >
              <img
                src={product.images[imgIdx]}
                alt={product.name}
                className="h-full w-full object-cover"
                style={zoom.active ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : {}}
              />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`aspect-[3/4] overflow-hidden border ${imgIdx === i ? "border-ink" : "border-transparent"}`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="overline text-muted">{product.brand}</p>
            <h1 className="mt-2 font-serif text-4xl md:text-5xl">{product.name}</h1>
            <div className="mt-4 flex items-baseline gap-3">
              <p className="text-xl">{money(product.price)}</p>
              {discounted && (
                <>
                  <p className="text-sm text-muted line-through">{money(product.compareAt)}</p>
                  <p className="text-xs uppercase text-olive">
                    Save {Math.round(((product.compareAt - product.price) / product.compareAt) * 100)}%
                  </p>
                </>
              )}
            </div>

            <div className="mt-8">
              <p className="overline text-muted">Colour — {color}</p>
              <div className="mt-3 flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    className={`h-8 w-8 rounded-full border ${color === c.name ? "ring-2 ring-ink ring-offset-2 ring-offset-canvas" : ""}`}
                    style={{ background: c.hex }}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <p className="overline text-muted">Size</p>
                <button onClick={() => setGuideOpen(true)} className="text-xs underline underline-offset-4">Size Guide</button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`border px-4 py-2 text-xs ${size === s ? "border-ink bg-ink text-canvas" : "border-ink/20"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-4 border border-ink/20 px-3 py-2">
                <button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={14} /></button>
                <span className="w-6 text-center text-sm">{qty}</span>
                <button onClick={() => setQty(qty + 1)}><Plus size={14} /></button>
              </div>
              <p className="text-xs text-muted">
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <div className="flex gap-3">
                <button
                  onClick={() => dispatch({ type: "ADD", payload: { product, size, color, qty } })}
                  className="flex-1 bg-ink py-4 text-[0.7rem] uppercase tracking-wide text-canvas hover:bg-accent"
                >
                  Add to Bag
                </button>
                <button
                  onClick={() => toggle(product.id)}
                  className={`grid w-14 place-items-center border ${liked ? "border-accent text-accent" : "border-ink/20"}`}
                  aria-label="Wishlist"
                >
                  <Heart size={16} fill={liked ? "currentColor" : "none"} />
                </button>
              </div>
              <Link
                to="/checkout"
                onClick={() => dispatch({ type: "ADD", payload: { product, size, color, qty } })}
                className="border border-ink py-4 text-center text-[0.7rem] uppercase tracking-wide hover:bg-ink hover:text-canvas"
              >
                Buy Now
              </Link>
            </div>

            <div className="mt-10 grid gap-4 border-t border-ink/10 pt-8 text-sm">
              <div className="flex items-start gap-3">
                <Truck size={16} className="mt-0.5 shrink-0 text-muted" />
                <p>Free shipping on orders over ₹5,000. Delivered in 3–5 working days.</p>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw size={16} className="mt-0.5 shrink-0 text-muted" />
                <p>Free returns within 30 days of delivery.</p>
              </div>
              <div className="flex items-start gap-3">
                <Shield size={16} className="mt-0.5 shrink-0 text-muted" />
                <p>Secure checkout. Encrypted payment processing.</p>
              </div>
            </div>

            <div className="mt-10 border-t border-ink/10 pt-6">
              <div className="flex gap-6 border-b border-ink/10">
                {["description", "details", "reviews"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`pb-3 text-[0.7rem] uppercase tracking-wide ${tab === t ? "border-b-2 border-ink text-ink" : "text-muted"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="pt-6 text-sm text-muted">
                {tab === "description" && <p>{product.description}</p>}
                {tab === "details" && (
                  <ul className="list-inside list-disc space-y-1">
                    {product.details.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                )}
                {tab === "reviews" && <p>No reviews yet. Be the first to review this product.</p>}
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="py-24 md:py-32">
            <h2 className="mb-10 font-serif text-3xl font-light md:text-4xl">You may also like</h2>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>

      {guideOpen && <SizeGuide onClose={() => setGuideOpen(false)} />}
    </main>
  );
}