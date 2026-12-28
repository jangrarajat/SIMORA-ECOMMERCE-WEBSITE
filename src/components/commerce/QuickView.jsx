import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { money } from "../../lib/currency";

export default function QuickView({ product, onClose }) {
  const { dispatch } = useCart();
  const [size, setSize] = useState(product?.sizes[0]);
  const [color, setColor] = useState(product?.colors[0].name);

  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[90] grid place-items-center bg-ink/50 p-4"
      >
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative grid w-full max-w-4xl gap-6 bg-canvas p-6 md:grid-cols-2 md:p-8"
        >
          <button onClick={onClose} className="absolute right-4 top-4 z-10" aria-label="Close">
            <X size={20} />
          </button>
          <div className="aspect-[3/4] overflow-hidden bg-ink/5">
            <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col">
            <p className="overline text-muted">{product.brand}</p>
            <h3 className="mt-2 font-serif text-3xl">{product.name}</h3>
            <p className="mt-3 text-lg">{money(product.price)}</p>
            <p className="mt-4 text-sm text-muted line-clamp-3">{product.description}</p>

            <div className="mt-6">
              <p className="overline text-muted">Colour — {color}</p>
              <div className="mt-2 flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    className={`h-6 w-6 rounded-full border ${color === c.name ? "ring-2 ring-ink ring-offset-2 ring-offset-canvas" : ""}`}
                    style={{ background: c.hex }}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="overline text-muted">Size</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`border px-3 py-1.5 text-xs ${size === s ? "border-ink bg-ink text-canvas" : "border-ink/20"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto flex gap-3 pt-6">
              <button
                onClick={() => {
                  dispatch({ type: "ADD", payload: { product, size, color } });
                  onClose();
                }}
                className="flex-1 bg-ink py-3 text-[0.7rem] uppercase tracking-wide text-canvas hover:bg-accent"
              >
                Add to Bag
              </button>
              <Link
                to={`/product/${product.slug}`}
                onClick={onClose}
                className="flex-1 border border-ink py-3 text-center text-[0.7rem] uppercase tracking-wide hover:bg-ink hover:text-canvas"
              >
                View Details
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}