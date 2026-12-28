import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

const SEED = [
  { code: "VELORA10", type: "percent", value: 10, active: true },
  { code: "WELCOME", type: "flat", value: 500, active: true },
];

export default function Coupons() {
  const [list, setList] = useState(SEED);
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [value, setValue] = useState(10);

  const add = (e) => {
    e.preventDefault();
    if (!code) return;
    setList((l) => [...l, { code: code.toUpperCase(), type: "percent", value: Number(value), active: true }]);
    setCode("");
    setValue(10);
    setOpen(false);
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl">Coupons</h1>
          <p className="mt-1 text-sm text-muted">Discount codes</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-primary flex items-center gap-2">
          <Plus size={14} /> New Coupon
        </button>
      </div>

      <div className="overflow-x-auto border border-ink/10">
        <table className="w-full text-sm">
          <thead className="border-b border-ink/10 bg-ink/5">
            <tr className="text-left text-xs uppercase tracking-wide text-muted">
              <th className="p-3">Code</th>
              <th className="p-3">Type</th>
              <th className="p-3">Value</th>
              <th className="p-3">Status</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.code} className="border-b border-ink/10">
                <td className="p-3 font-mono">{c.code}</td>
                <td className="p-3">{c.type}</td>
                <td className="p-3">{c.type === "percent" ? `${c.value}%` : `₹${c.value}`}</td>
                <td className="p-3"><span className={c.active ? "text-olive" : "text-muted"}>{c.active ? "Active" : "Inactive"}</span></td>
                <td className="p-3 text-right">
                  <button onClick={() => setList((l) => l.filter((x) => x.code !== c.code))} className="p-1 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4" onClick={() => setOpen(false)}>
          <form onClick={(e) => e.stopPropagation()} onSubmit={add} className="w-full max-w-sm bg-canvas p-6">
            <p className="font-serif text-xl">New Coupon</p>
            <div className="mt-4 space-y-4">
              <input required placeholder="Code (e.g. SAVE15)" value={code} onChange={(e) => setCode(e.target.value)} className="input-luxe" />
              <input required type="number" placeholder="Percent off" value={value} onChange={(e) => setValue(e.target.value)} className="input-luxe" />
            </div>
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={() => setOpen(false)} className="btn-outline flex-1">Cancel</button>
              <button className="btn-primary flex-1">Create</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}