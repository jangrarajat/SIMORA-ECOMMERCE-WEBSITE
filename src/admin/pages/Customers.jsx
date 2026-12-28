import { money } from "../../lib/currency";

const CUSTOMERS = [
  { name: "Aarav Sharma", email: "aarav@example.com", orders: 5, spend: 62000 },
  { name: "Priya Nair", email: "priya@example.com", orders: 3, spend: 34000 },
  { name: "Rohan Mehta", email: "rohan@example.com", orders: 8, spend: 98000 },
  { name: "Isha Kapoor", email: "isha@example.com", orders: 2, spend: 21000 },
];

export default function Customers() {
  return (
    <div>
      <h1 className="font-serif text-3xl">Customers</h1>
      <p className="mt-1 text-sm text-muted">Mock data for demo.</p>

      <div className="mt-6 overflow-x-auto border border-ink/10">
        <table className="w-full text-sm">
          <thead className="border-b border-ink/10 bg-ink/5">
            <tr className="text-left text-xs uppercase tracking-wide text-muted">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Orders</th>
              <th className="p-3">Lifetime spend</th>
            </tr>
          </thead>
          <tbody>
            {CUSTOMERS.map((c) => (
              <tr key={c.email} className="border-b border-ink/10">
                <td className="p-3">{c.name}</td>
                <td className="p-3 text-muted">{c.email}</td>
                <td className="p-3">{c.orders}</td>
                <td className="p-3">{money(c.spend)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}