import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useReveal from "../hooks/useReveal";
import useMagnetic from "../hooks/useMagnetic";
import ProductCard from "../components/commerce/ProductCard";
import { products } from "../data/products";
import { categories } from "../data/categories";

export default function Home() {
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 800], [0, 160]);
  
  const reveal1 = useReveal();
  const reveal2 = useReveal();
  const reveal3 = useReveal();
  const reveal4 = useReveal(); // For the Luxury Notes section
  
  const ctaRef = useMagnetic(0.2);

  const featured = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);

  return (
    <main>
      {/* HERO */}
      <section className="relative h-[100svh] overflow-hidden">
        <motion.div style={{ y: imgY }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=2000&q=85"
            alt=""
            className="h-full w-full scale-105 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent" />
        </motion.div>

        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 md:px-12 md:pb-28">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="overline text-canvas/80"
          >
            Autumn / Winter 2025
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-4xl font-serif text-[clamp(2.8rem,8vw,7rem)] font-light leading-[0.95] text-canvas"
          >
            DEFINED BY STYLE.<br />MADE FOR YOU.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-6 max-w-md text-sm text-canvas/80"
          >
            Discover timeless essentials and contemporary fashion designed for everyday expression.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              ref={ctaRef}
              to="/shop"
              className="border border-canvas/70 px-8 py-4 text-[0.7rem] uppercase tracking-wide text-canvas transition-colors hover:bg-canvas hover:text-ink"
            >
              Explore Collection
            </Link>
            <Link
              to="/shop?sort=new"
              className="bg-canvas px-8 py-4 text-[0.7rem] uppercase tracking-wide text-ink transition-colors hover:bg-accent hover:text-canvas"
            >
              Shop New Arrivals
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════ */}
      {/* LUXURY IN EVERY NOTE (Moved right below Hero) */}
      {/* ═══════════════════════════════════════ */}
      <LuxuryNotesSection revealRef={reveal4} />

      {/* CATEGORIES */}
      <section ref={reveal1} className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p data-reveal className="overline text-muted">Shop by Category</p>
            <h2 data-reveal className="mt-3 font-serif text-4xl font-light md:text-5xl">
              Considered collections.
            </h2>
          </div>
          <Link to="/shop" className="hidden text-xs uppercase tracking-wide underline underline-offset-4 md:block">
            View All
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {categories.slice(0, 3).map((c) => (
            <Link
              key={c.slug}
              to={`/shop?cat=${c.slug}`}
              data-reveal
              className="group relative aspect-[4/5] overflow-hidden bg-ink/5"
            >
              <img
                src={c.image}
                alt={c.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-canvas">
                <p className="font-serif text-2xl">{c.name}</p>
                <p className="mt-1 text-xs uppercase tracking-wide">Shop Now →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section ref={reveal2} className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12 md:pb-32">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p data-reveal className="overline text-muted">Featured</p>
            <h2 data-reveal className="mt-3 font-serif text-4xl font-light md:text-5xl">
              The essentials.
            </h2>
          </div>
          <Link to="/shop" className="hidden text-xs uppercase tracking-wide underline underline-offset-4 md:block">
            Shop All
          </Link>
        </div>
        <div data-reveal className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* EDITORIAL SPLIT */}
      <section ref={reveal3} className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12 md:pb-32">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div data-reveal className="aspect-[4/5] overflow-hidden bg-ink/5">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80"
              alt="Editorial"
              className="h-full w-full object-cover"
            />
          </div>
          <div data-reveal>
            <p className="overline text-muted">The Philosophy</p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-tight md:text-5xl">
              Less, but better. Made to last beyond the season.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
              Every piece is developed with intention — from the mills we work with to the
              hands that finish each garment. We believe in fewer, better things.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-block border border-ink px-8 py-4 text-[0.7rem] uppercase tracking-wide transition-colors hover:bg-ink hover:text-canvas"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12 md:pb-32">
        <div className="mb-12">
          <p className="overline text-muted">Just In</p>
          <h2 className="mt-3 font-serif text-4xl font-light md:text-5xl">New arrivals.</h2>
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </main>
  );
}

/* ═══════════════════════════════════════ */
/* SUB-COMPONENT: LUXURY NOTES CAROUSEL   */
/* ═══════════════════════════════════════ */

const LUXURY_BRANDS = [
  {
    name: "GIORGIO ARMANI",
    discount: "FLAT 15% OFF",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
  },
  {
    name: "BURBERRY",
    discount: "UP TO 15% OFF",
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80",
  },
  {
    name: "PRADA",
    discount: "FLAT 15% OFF",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80",
  },
  {
    name: "VERSACE",
    discount: "FLAT 15% OFF",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&q=80",
  },
  {
    name: "YVES SAINT LAURENT",
    discount: "FLAT 10% OFF",
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&q=80",
  },
  {
    name: "TOM FORD",
    discount: "FLAT 20% OFF",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80",
  },
];

function LuxuryNotesSection({ revealRef }) {
  const scroll = (direction) => {
    const container = document.getElementById("luxury-carousel");
    if (container) {
      const scrollAmount = direction === "left" ? -320 : 320;
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section 
      ref={revealRef} 
      className="relative w-full overflow-hidden bg-black py-16 md:py-20 border-y border-[#B69A78]/20"
    >
      {/* 
        Wavy Premium Texture Background 
        CSS use karke dark wavy pattern banaya hai jo reference image jaisa feel dega
      */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Base Black Gradient */}
        <div className="absolute inset-0 bg-[#050505]" />
        
        {/* Wavy Pattern (Repeating Radial Gradients) */}
        <div className="absolute inset-0 opacity-60 mix-blend-screen"
             style={{
               backgroundImage: `
                 repeating-radial-gradient(
                   circle at 50% 150%,
                   transparent 0,
                   transparent 15px,
                   rgba(255, 255, 255, 0.04) 15px,
                   rgba(255, 255, 255, 0.04) 16px,
                   transparent 16px,
                   transparent 30px
                 ),
                 repeating-radial-gradient(
                   circle at 50% 150%,
                   transparent 0,
                   transparent 25px,
                   rgba(255, 255, 255, 0.02) 25px,
                   rgba(255, 255, 255, 0.02) 26px,
                   transparent 26px,
                   transparent 50px
                 )
               `
             }}
        />
        
        {/* Golden Glow / Ambient Light */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#B69A78]/10 blur-[100px] rounded-full" />
      </div>
      
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 relative z-10">
        
        {/* Header (Styled like reference image) */}
        <div className="mb-12 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
          {/* Left Line */}
          <div className="hidden md:block h-[1px] w-24 bg-gradient-to-l from-[#ff4d4d] to-transparent opacity-50" />
          
          {/* Heading */}
          <h2 data-reveal className="font-sans text-2xl md:text-4xl font-semibold text-[#F7F4EF] tracking-wider uppercase">
            Luxury In Every Note
          </h2>
          
          {/* Fake Timer (Optional visual detail based on reference) */}
          <div className="flex gap-2 text-xl md:text-2xl font-mono text-[#ff4d4d]">
            <span className="bg-white/10 px-2 py-1 rounded-sm shadow-sm">12</span> H : 
            <span className="bg-white/10 px-2 py-1 rounded-sm shadow-sm">45</span> M : 
            <span className="bg-white/10 px-2 py-1 rounded-sm shadow-sm">30</span> S
          </div>

          {/* Right Line */}
          <div className="hidden md:block h-[1px] w-24 bg-gradient-to-r from-[#ff4d4d] to-transparent opacity-50" />
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          
          {/* Left Arrow */}
          <button 
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 -ml-4 md:-ml-6 h-10 w-10 md:h-12 md:w-12 flex items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md border border-white/20 hover:bg-white hover:text-black transition-all duration-500 opacity-0 group-hover:opacity-100"
            aria-label="Scroll left"
          >
            <ChevronLeft size={24} strokeWidth={1.5} />
          </button>

          {/* Cards Track */}
          <div 
            id="luxury-carousel"
            className="flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-8 pt-4 px-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <style>{`
              #luxury-carousel::-webkit-scrollbar { display: none; }
            `}</style>
            
            {LUXURY_BRANDS.map((brand) => (
              <motion.div 
                key={brand.name}
                data-reveal
                className="flex-shrink-0 w-[240px] md:w-[280px] snap-start relative group/card cursor-pointer overflow-hidden bg-white/5 border-2 border-[#D4AF37]/50 shadow-[0_0_15px_rgba(212,175,55,0.1)]"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Image Container */}
                <div className="aspect-[4/5] overflow-hidden relative bg-white">
                  <img 
                    src={brand.image} 
                    alt={brand.name}
                    className="h-full w-full object-cover transition-transform duration-1000 ease-luxe group-hover/card:scale-110"
                  />
                  
                  {/* Brand Logo Area (Bottom of Image, before text) */}
                  <div className="absolute bottom-0 w-full h-16 bg-[#111]/80 backdrop-blur-sm flex items-center justify-center border-t border-white/10">
                     <h3 className="font-serif text-xl text-white tracking-widest">{brand.name}</h3>
                  </div>
                </div>

                {/* Text Content / Offer */}
                <div className="p-4 text-center bg-black">
                  <p className="text-sm md:text-base text-white font-sans">
                    {brand.discount}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Arrow */}
          <button 
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 -mr-4 md:-mr-6 h-10 w-10 md:h-12 md:w-12 flex items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md border border-white/20 hover:bg-white hover:text-black transition-all duration-500 opacity-0 group-hover:opacity-100"
            aria-label="Scroll right"
          >
            <ChevronRight size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
}