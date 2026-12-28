import { Link } from "react-router-dom";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="border-t border-ink/10 bg-canvas">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-24">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <p className="font-serif text-2xl tracking-[0.3em]">VELORA</p>
            <p className="mt-4 max-w-xs text-sm text-muted">
              Wear Your Identity. Considered pieces, intentional design, made to last.
            </p>
          </div>

          <div>
            <p className="overline text-muted">Shop</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/shop?cat=men">Men</Link></li>
              <li><Link to="/shop?cat=women">Women</Link></li>
              <li><Link to="/shop?cat=shoes">Shoes</Link></li>
              <li><Link to="/shop?cat=accessories">Accessories</Link></li>
              <li><Link to="/shop?sort=new">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <p className="overline text-muted">Help</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/track">Track Order</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <p className="overline text-muted">Newsletter</p>
            <p className="mt-4 text-sm text-muted">
              Sign up for early access to new collections and private sales.
            </p>
            {sent ? (
              <p className="mt-4 text-sm text-olive">Thank you — you're subscribed.</p>
            ) : (
              <form className="mt-4" onSubmit={(e) => { e.preventDefault(); if (email) setSent(true); }}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="input-luxe"
                />
                <button className="mt-4 text-[0.7rem] uppercase tracking-wide underline underline-offset-4">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-8 text-xs text-muted md:flex-row">
          <p>© {new Date().getFullYear()} VELORA. All rights reserved.</p>
          <p>Wear Your Identity.</p>
        </div>
      </div>
    </footer>
  );
}