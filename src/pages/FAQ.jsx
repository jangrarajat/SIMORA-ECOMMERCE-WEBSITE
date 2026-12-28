const ITEMS = [
  { q: "How long does delivery take?", a: "Standard delivery is 3–5 working days. Express delivery is 1–2 working days." },
  { q: "Do you offer free returns?", a: "Yes — returns are free within 30 days of delivery, provided items are unworn with tags attached." },
  { q: "How do I find my size?", a: "Each product page has a size guide with body measurements in centimetres." },
  { q: "Are your materials responsibly sourced?", a: "We work with family-run mills in Portugal, Italy and Scotland that share our commitment to responsible production." },
  { q: "Which payment methods do you accept?", a: "We accept cards, UPI and netbanking via Razorpay. Payment is verified server-side before your order is confirmed." },
];

export default function FAQ() {
  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <p className="overline text-muted">Help</p>
        <h1 className="mt-4 font-serif text-5xl font-light">FAQ</h1>
        <div className="mt-12 divide-y divide-ink/10">
          {ITEMS.map((it) => (
            <details key={it.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-medium">
                {it.q}
                <span className="text-muted group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </main>
  );
}