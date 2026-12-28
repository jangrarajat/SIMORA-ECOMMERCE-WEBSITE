import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { money } from "../lib/currency";

export default function Checkout() {
  const { lines, subtotal, discount, total, dispatch } = useCart();
  const [step, setStep] = useState(1);
  const [placed, setPlaced] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", pincode: "", state: "",
    delivery: "standard", payment: "razorpay",
  });
  const navigate = useNavigate();
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const shipping = form.delivery === "express" ? 199 : subtotal > 5000 ? 0 : 99;
  const grandTotal = total + shipping;

  const submit = (e) => {
    e.preventDefault();
    if (step === 1) return setStep(2);
    if (step === 2) return setStep(3);
    // No fake payment success — this is a demo confirmation only.
    setPlaced(true);
    dispatch({ type: "CLEAR" });
  };

  if (lines.length === 0 && !placed) {
    return (
      <main className="pt-32 pb-24 text-center">
        <h1 className="font-serif text-4xl">Your bag is empty.</h1>
        <Link to="/shop" className="mt-8 inline-block btn-outline">Continue Shopping</Link>
      </main>
    );
  }

  if (placed) {
    return (
      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-lg px-6 text-center">
          <p className="overline text-muted">Order Placed</p>
          <h1 className="mt-4 font-serif text-4xl">Thank you for your order.</h1>
          <p className="mt-6 text-sm text-muted">
            Your order has been received. In a live store this would await payment
            verification — no charge has been taken in this demo.
          </p>
          <p className="mt-4 text-xs text-muted">
            Order reference: <span className="font-mono">VLR-{Date.now().toString().slice(-8)}</span>
          </p>
          <button onClick={() => navigate("/")} className="mt-10 btn-primary">Back to Home</button>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-24 md:pt-32">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <h1 className="font-serif text-4xl md:text-5xl">Checkout</h1>

        <div className="mt-12 grid gap-12 md:grid-cols-[1fr_380px]">
          <form onSubmit={submit} className="space-y-10">
            <div className="flex gap-6 text-xs uppercase tracking-wide">
              {["Details", "Delivery", "Payment"].map((s, i) => (
                <span key={s} className={step > i ? "text-ink" : "text-muted"}>{i + 1}. {s}</span>
              ))}
            </div>

            {step === 1 && (
              <div className="space-y-6">
                <p className="overline text-muted">Customer Details</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <input required placeholder="First name" value={form.firstName} onChange={(e) => set("firstName", e.target.value)} className="input-luxe" />
                  <input required placeholder="Last name" value={form.lastName} onChange={(e) => set("lastName", e.target.value)} className="input-luxe" />
                  <input required type="email" placeholder="Email" value={form.email} onChange={(e) => set("email", e.target.value)} className="input-luxe md:col-span-2" />
                  <input required placeholder="Phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} className="input-luxe md:col-span-2" />
                </div>

                <p className="overline text-muted">Shipping Address</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <input required placeholder="Address" value={form.address} onChange={(e) => set("address", e.target.value)} className="input-luxe md:col-span-2" />
                  <input required placeholder="City" value={form.city} onChange={(e) => set("city", e.target.value)} className="input-luxe" />
                  <input required placeholder="State" value={form.state} onChange={(e) => set("state", e.target.value)} className="input-luxe" />
                  <input required placeholder="PIN code" value={form.pincode} onChange={(e) => set("pincode", e.target.value)} className="input-luxe" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <p className="overline text-muted">Delivery Method</p>
                {[
                  { id: "standard", label: "Standard — 3–5 days", price: subtotal > 5000 ? "Free" : "₹99" },
                  { id: "express", label: "Express — 1–2 days", price: "₹199" },
                ].map((d) => (
                  <label
                    key={d.id}
                    className={`flex cursor-pointer items-center justify-between border p-4 text-sm ${form.delivery === d.id ? "border-ink" : "border-ink/20"}`}
                  >
                    <span className="flex items-center gap-3">
                      <input type="radio" checked={form.delivery === d.id} onChange={() => set("delivery", d.id)} className="accent-ink" />
                      {d.label}
                    </span>
                    <span>{d.price}</span>
                  </label>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <p className="overline text-muted">Payment Method</p>
                <label className={`flex cursor-pointer items-center gap-3 border p-4 text-sm ${form.payment === "razorpay" ? "border-ink" : "border-ink/20"}`}>
                  <input type="radio" checked={form.payment === "razorpay"} onChange={() => set("payment", "razorpay")} className="accent-ink" />
                  Razorpay (Card / UPI / Netbanking)
                </label>
                <p className="text-xs text-muted">
                  Demo only — placing the order here does not take any payment.
                </p>
              </div>
            )}

            <div className="flex justify-between gap-4">
              {step > 1 && (
                <button type="button" onClick={() => setStep(step - 1)} className="btn-outline">Back</button>
              )}
              <button type="submit" className="btn-primary ml-auto">
                {step < 3 ? "Continue" : "Place Order"}
              </button>
            </div>
          </form>

          <aside className="h-fit border border-ink/10 p-6 md:sticky md:top-28">
            <p className="overline text-muted">Order Summary</p>
            <ul className="mt-4 space-y-4">
              {lines.map((l) => (
                <li key={l.key} className="flex gap-3 text-sm">
                  <img src={l.image} alt="" className="h-16 w-12 object-cover" />
                  <div className="flex-1">
                    <p className="font-serif">{l.name}</p>
                    <p className="text-xs text-muted">{l.color} · {l.size} · Qty {l.qty}</p>
                  </div>
                  <p>{money(l.price * l.qty)}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2 border-t border-ink/10 pt-4 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              {discount > 0 && (
                <div className="flex justify-between text-olive"><span>Discount</span><span>−{money(discount)}</span></div>
              )}
              <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? "Free" : money(shipping)}</span></div>
              <div className="flex justify-between border-t border-ink/10 pt-3 font-serif text-lg">
                <span>Total</span><span>{money(grandTotal)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}