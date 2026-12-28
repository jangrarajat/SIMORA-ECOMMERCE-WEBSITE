import { Link } from "react-router-dom";
import { Heart, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { money } from "../../lib/currency";

export default function ProductCard({ product, onQuickView }) {
  const { dispatch } = useCart();
  const { toggle, has } = useWishlist();
  const [a, b] = product.images;
  const discounted = product.compareAt > product.price;
  const liked = has(product.id);

  return (
    <motion.article whileHover="hover" className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-ink/5">
        <Link to={`/product/${product.slug}`}>
          <img
            src={a}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-luxe group-hover:opacity-0"
          />
          <img
            src={b || a}
            alt=""
            className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-700 ease-luxe group-hover:scale-100 group-hover:opacity-100"
          />
        </Link>

        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            aria-label="Add to wishlist"
            onClick={() => toggle(product.id)}
            className={`grid h-9 w-9 place-items-center bg-canvas/90 hover:bg-accent hover:text-canvas ${liked ? "text-accent" : ""}`}
          >
            <Heart size={15} fill={liked ? "currentColor" : "none"} />
          </button>
          <button
            aria-label="Quick view"
            onClick={() => onQuickView?.(product)}
            className="grid h-9 w-9 place-items-center bg-canvas/90 hover:bg-accent hover:text-canvas"
          >
            <Eye size={15} />
          </button>
        </div>

        <motion.button
          variants={{ hover: { y: 0, opacity: 1 } }}
          initial={{ y: 16, opacity: 0 }}
          onClick={() =>
            dispatch({ type: "ADD", payload: { product, size: product.sizes[0], color: product.colors[0].name } })
          }
          className="absolute inset-x-3 bottom-3 bg-ink py-3 text-[0.68rem] uppercase tracking-wide text-canvas transition-colors hover:bg-accent"
        >
          Add to Bag
        </motion.button>
      </div>

      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <Link to={`/product/${product.slug}`} className="font-serif text-lg hover:text-accent">
            {product.name}
          </Link>
          <p className="mt-1 text-xs text-muted">{product.colors.length} colours</p>
        </div>
        <div className="shrink-0 text-right text-sm">
          <p>{money(product.price)}</p>
          {discounted && <p className="text-xs text-muted line-through">{money(product.compareAt)}</p>}
        </div>
      </div>
    </motion.article>
  );
}