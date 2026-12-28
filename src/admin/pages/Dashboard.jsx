import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { products } from "../../data/products";
import { money } from "../../lib/currency";

const salesData = [
  { day: "Mon", sales: 42000 }, { day: "Tue", sales: 58000 },
  { day: "Wed", sales: 47000 }, { day: "Thu", sales: 72000 },
  { day: "Fri", sales: 89000 }, { day: "Sat", sales: 95000 }, { day: "Sun", sales: 62000 },
];

const catData = ["men", "women", "shoes", "accessories"].map((c) => ({
  name: c,
  count: products.filter((p) => p.category === c).length,
}));

export default function Dashboard() {
  const total = salesData.reduce((s, d) => s + d.sales, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">Mock analytics for demo purposes.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Revenue (week)", value: money(total) },
          { label: "Orders (week)", value: "142" },
          { label: "Products", value: products.length },
          { label: "Avg. order value", value: money(Math.round(total / 142)) },
        ].map((k) => (
          <div key={k.label} className="border border-ink/10 p-5">
            <p className="overline text-muted">{k.label}</p>
            <p className="mt-3 font-serif text-2xl">{k.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="border border-ink/10 p-5">
          <p className="overline text-muted">Sales this week</p>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <LineChart data={salesData}>
                <XAxis dataKey="day" stroke="#77736D" fontSize={11} />
                <YAxis stroke="#77736D" fontSize={11} />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#171717" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="border border-ink/10 p-5">
          <p className="overline text-muted">Products by category</p>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <BarChart data={catData}>
                <XAxis dataKey="name" stroke="#77736D" fontSize={11} />
                <YAxis stroke="#77736D" fontSize={11} />
                <Tooltip />
                <Bar dataKey="count" fill="#B69A78" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}