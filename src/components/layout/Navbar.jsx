import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, User, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const NAV = [
  { label: "New Arrivals", to: "/shop?sort=new" },
  { label: "Men", to: "/shop?cat=men", mega: "men" },
  { label: "Women", to: "/shop?cat=women", mega: "women" },
  { label: "Collections", to: "/shop" },
  { label: "About", to: "/about" },
];

const MEGA = {
  men: [
    { name: "Outerwear", img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&q=80" },
    { name: "Knitwear", img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80" },
    { name: "Shirts", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80" },
  ],
  women: [
    { name: "Dresses", img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80" },
    { name: "Tailoring", img: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=500&q=80" },
    { name: "Knitwear", img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500&q=80" },
  ],
};

export default function Navbar({ onCartOpen }) {
  const { count } = useCart();
  const { ids } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    const q = new FormData(e.target).get("q");
    if (q) { navigate(`/shop?q=${encodeURIComponent(q)}`); setSearchOpen(false); }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500
      ${scrolled ? "bg-canvas/90 backdrop-blur border-b border-ink/10" : "bg-transparent"}`}
    >
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-12">
        <button className="md:hidden" onClick={() => setMobile(true)} aria-label="Menu">
          <Menu size={20} />
        </button>

        <Link to="/" className="font-serif text-2xl tracking-[0.3em]">SIMORA</Link>

        <ul className="hidden items-center gap-9 md:flex">
          {NAV.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.mega && setMega(item.mega)}
              onMouseLeave={() => setMega(null)}
            >
              <Link
                to={item.to}
                className="text-[0.72rem] uppercase tracking-wide text-ink/80 hover:text-ink transition-colors duration-300"
              >
                {item.label}
              </Link>
              <AnimatePresence>
                {mega === item.mega && item.mega && (
                  <MegaMenu items={MEGA[item.mega]} side={item.mega} />
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <button onClick={() => setSearchOpen(true)} aria-label="Search">
            <Search size={18} className="hover:text-accent transition-colors" />
          </button>
          <Link to="/login" aria-label="Account">
            <User size={18} className="hover:text-accent transition-colors" />
          </Link>
          <Link to="/wishlist" className="relative" aria-label="Wishlist">
            <Heart size={18} className="hover:text-accent transition-colors" />
            {ids.length > 0 && (
              <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-ink text-[0.6rem] text-canvas">
                {ids.length}
              </span>
            )}
          </Link>
          <button onClick={onCartOpen} className="relative" aria-label="Open cart">
            <ShoppingBag size={18} className="hover:text-accent transition-colors" />
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-ink text-[0.6rem] text-canvas"
              >
                {count}
              </motion.span>
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] bg-canvas p-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-2xl tracking-[0.3em]">SIMORA</span>
              <button onClick={() => setMobile(false)} aria-label="Close"><X size={20} /></button>
            </div>
            <ul className="mt-16 space-y-6">
              {NAV.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} onClick={() => setMobile(false)} className="font-serif text-3xl">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-canvas/98 backdrop-blur p-6 md:p-12"
          >
            <div className="mx-auto max-w-3xl pt-32">
              <div className="flex items-center justify-between">
                <p className="overline text-muted">Search</p>
                <button onClick={() => setSearchOpen(false)}><X size={20} /></button>
              </div>
              <form onSubmit={onSearch} className="mt-8">
                <input
                  name="q"
                  autoFocus
                  placeholder="What are you looking for?"
                  className="w-full border-b border-ink/20 bg-transparent py-4 font-serif text-3xl placeholder:text-muted focus:border-ink focus:outline-none"
                />
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MegaMenu({ items, side }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-1/2 top-full w-[min(90vw,760px)] -translate-x-1/2 border border-ink/10 bg-canvas shadow-soft"
    >
      <div className="grid grid-cols-3 gap-6 p-8">
        {items.map((c) => (
          <Link key={c.name} to={`/shop?cat=${side}&sub=${c.name.toLowerCase()}`} className="group block">
            <div className="aspect-[4/5] overflow-hidden bg-ink/5">
              <img
                src={c.img}
                alt={c.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
              />
            </div>
            <p className="mt-3 font-serif text-lg">{c.name}</p>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}