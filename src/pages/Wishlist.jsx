import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";
import ProductCard from "../components/commerce/ProductCard";
import { Link } from "react-router-dom";

export default function Wishlist() {
  const { ids } = useWishlist();
  const items = products.filter((p) => ids.includes(p.id));

  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <p className="overline text-muted">Saved</p>
        <h1 className="mt-4 font-serif text-5xl font-light">Wishlist</h1>

        {items.length === 0 ? (
          <div className="mt-16 text-center">
            <p className="text-sm text-muted">Your wishlist is empty.</p>
            <Link to="/shop" className="mt-8 inline-block btn-outline">Discover Products</Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </main>
  );
}