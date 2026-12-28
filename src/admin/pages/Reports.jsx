import { money } from "../../lib/currency";
import { products } from "../../data/products";

export default function Reports() {
  const byCategory = ["men", "women", "shoes", "accessories"].map((c) => {
    const items = products.filter((p) => p.category === c);
    const value = items.reduce((s, p) => s + p.price * p.stock, 0);
    return { c, count: items.length, value };
  });

  return (
    <div>
      <h1 className="font-serif text-3xl">Reports</h1>
      <p className="mt-1 text-sm text-muted">Inventory value by category (mock).</p>

      <div className="mt-6 overflow-x-auto border border-ink/10">
        <table className="w-full text-sm">
          <thead className="border-b border-ink/10 bg-ink/5">
            <tr className="text-left text-xs uppercase tracking-wide text-muted">
              <th className="p-3">Category</th>
              <th className="p-3">Products</th>
              <th className="p-3">Inventory value</th>
            </tr>
          </thead>
          <tbody>
            {byCategory.map((r) => (
              <tr key={r.c} className="border-b border-ink/10">
                <td className="p-3 capitalize">{r.c}</td>
                <td className="p-3">{r.count}</td>
                <td className="p-3">{money(r.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}