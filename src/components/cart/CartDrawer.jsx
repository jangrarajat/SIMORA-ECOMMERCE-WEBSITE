import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { money } from "../../lib/currency";

export default function CartDrawer({ open, onClose }) {
  const { lines, subtotal, discount, total, coupon, dispatch } = useCart();
  const [code, setCode] = useState("");

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-ink/40"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-[61] flex h-full w-full max-w-md flex-col bg-canvas shadow-soft"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <p className="text-xs uppercase tracking-wide">Shopping Bag ({lines.length})</p>
              <button onClick={onClose} aria-label="Close"><X size={18} /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {lines.length === 0 && (
                <div className="mt-16 text-center">
                  <p className="text-sm text-muted">Your bag is empty.</p>
                  <Link
                    to="/shop"
                    onClick={onClose}
                    className="mt-6 inline-block border border-ink px-6 py-3 text-[0.7rem] uppercase tracking-wide hover:bg-ink hover:text-canvas"
                  >
                    Continue Shopping
                  </Link>
                </div>
              )}
              {lines.map((l) => (
                <div key={l.key} className="flex gap-4 border-b border-ink/10 py-5">
                  <img src={l.image} alt={l.name} className="h-28 w-20 object-cover" />
                  <div className="flex flex-1 flex-col">
                    <p className="font-serif text-lg leading-tight">{l.name}</p>
                    <p className="mt-1 text-xs text-muted">{l.color} · {l.size}</p>
                    <p className="mt-2 text-sm">{money(l.price)}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-3 border border-ink/15 px-2 py-1">
                        <button onClick={() => dispatch({ type: "SET_QTY", key: l.key, qty: l.qty - 1 })} aria-label="Decrease">
                          <Minus size={12} />
                        </button>
                        <span className="text-xs">{l.qty}</span>
                        <button onClick={() => dispatch({ type: "SET_QTY", key: l.key, qty: l.qty + 1 })} aria-label="Increase">
                          <Plus size={12} />
                        </button>
                      </div>
                      <button onClick={() => dispatch({ type: "REMOVE", key: l.key })} className="text-muted hover:text-ink" aria-label="Remove">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-ink/10 px-6 py-5">
              {lines.length > 0 && (
                <>
                  <form
                    onSubmit={(e) => { e.preventDefault(); dispatch({ type: "COUPON", code: code.trim().toUpperCase() }); }}
                    className="mb-4 flex gap-2"
                  >
                    <input
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="Discount code (try VELORA10)"
                      className="input-luxe flex-1"
                    />
                    <button className="text-[0.7rem] uppercase tracking-wide underline underline-offset-4">Apply</button>
                  </form>
                  {coupon && (
                    <p className="mb-2 text-xs text-olive">
                      {coupon === "VELORA10" ? "Code applied — 10% off" : "Invalid code"}
                    </p>
                  )}
                </>
              )}

              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="mt-1 flex justify-between text-sm text-olive">
                  <span>Discount</span>
                  <span>−{money(discount)}</span>
                </div>
              )}
              <div className="mt-3 flex justify-between border-t border-ink/10 pt-3 font-serif text-lg">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
              <Link
                to="/checkout"
                onClick={onClose}
                className={`mt-5 block bg-ink py-4 text-center text-[0.72rem] uppercase tracking-wide text-canvas transition-colors hover:bg-accent ${lines.length === 0 ? "pointer-events-none opacity-40" : ""}`}
              >
                Proceed to Checkout
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}