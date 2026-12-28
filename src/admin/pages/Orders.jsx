import { money } from "../../lib/currency";

const ORDERS = [
  { id: "VLR-10012345", customer: "Aarav Sharma", total: 18500, status: "Paid", date: "2025-11-20" },
  { id: "VLR-10012346", customer: "Priya Nair", total: 12800, status: "Pending", date: "2025-11-21" },
  { id: "VLR-10012347", customer: "Rohan Mehta", total: 9600, status: "Shipped", date: "2025-11-22" },
  { id: "VLR-10012348", customer: "Isha Kapoor", total: 16200, status: "Paid", date: "2025-11-23" },
];

export default function Orders() {
  return (
    <div>
      <h1 className="font-serif text-3xl">Orders</h1>
      <p className="mt-1 text-sm text-muted">Mock orders for demo.</p>

      <div className="mt-6 overflow-x-auto border border-ink/10">
        <table className="w-full text-sm">
          <thead className="border-b border-ink/10 bg-ink/5">
            <tr className="text-left text-xs uppercase tracking-wide text-muted">
              <th className="p-3">Order</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Date</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {ORDERS.map((o) => (
              <tr key={o.id} className="border-b border-ink/10">
                <td className="p-3 font-mono text-xs">{o.id}</td>
                <td className="p-3">{o.customer}</td>
                <td className="p-3">{o.date}</td>
                <td className="p-3">{money(o.total)}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 text-xs ${
                    o.status === "Paid" ? "bg-olive/20 text-olive" :
                    o.status === "Shipped" ? "bg-accent/20 text-accent" :
                    "bg-ink/10 text-muted"
                  }`}>{o.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}