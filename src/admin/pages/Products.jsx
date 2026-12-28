import { useState } from "react";
import { products as seed } from "../../data/products";
import { money } from "../../lib/currency";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default function Products() {
  const [list, setList] = useState(seed);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);
  const [form, setForm] = useState({ name: "", price: "", category: "men", stock: "" });

  const submit = (e) => {
    e.preventDefault();
    const data = {
      name: form.name,
      price: Number(form.price),
      compareAt: 0,
      category: form.category,
      stock: Number(form.stock) || 0,
      available: Number(form.stock) > 0,
    };
    if (edit) {
      setList((l) => l.map((p) => (p.id === edit.id ? { ...p, ...data } : p)));
    } else {
      setList((l) => [
        {
          ...data,
          id: `p${Date.now()}`,
          slug: data.name.toLowerCase().replace(/\s+/g, "-"),
          brand: "VELORA",
          colors: [{ name: "Ink", hex: "#171717" }],
          sizes: ["S", "M", "L"],
          images: ["https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=80"],
          description: "",
          details: [],
        },
        ...l,
      ]);
    }
    setOpen(false);
    setEdit(null);
    setForm({ name: "", price: "", category: "men", stock: "" });
  };

  const startEdit = (p) => {
    setEdit(p);
    setForm({ name: p.name, price: p.price, category: p.category, stock: p.stock });
    setOpen(true);
  };

  const remove = (id) => {
    if (confirm("Delete this product?")) setList((l) => l.filter((p) => p.id !== id));
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl">Products</h1>
          <p className="mt-1 text-sm text-muted">{list.length} items</p>
        </div>
        <button onClick={() => { setOpen(true); setEdit(null); setForm({ name: "", price: "", category: "men", stock: "" }); }} className="btn-primary flex items-center gap-2">
          <Plus size={14} /> Add Product
        </button>
      </div>

      <div className="overflow-x-auto border border-ink/10">
        <table className="w-full text-sm">
          <thead className="border-b border-ink/10 bg-ink/5">
            <tr className="text-left text-xs uppercase tracking-wide text-muted">
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Status</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id} className="border-b border-ink/10">
                <td className="flex items-center gap-3 p-3">
                  <img src={p.images[0]} alt="" className="h-12 w-10 object-cover" />
                  <span>{p.name}</span>
                </td>
                <td className="p-3 capitalize">{p.category}</td>
                <td className="p-3">{money(p.price)}</td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3">
                  <span className={p.available ? "text-olive" : "text-muted"}>{p.available ? "In stock" : "Out"}</span>
                </td>
                <td className="p-3">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => startEdit(p)} className="p-1 hover:text-accent"><Pencil size={14} /></button>
                    <button onClick={() => remove(p.id)} className="p-1 hover:text-red-500"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4" onClick={() => setOpen(false)}>
          <form onClick={(e) => e.stopPropagation()} onSubmit={submit} className="w-full max-w-md bg-canvas p-6">
            <p className="font-serif text-xl">{edit ? "Edit" : "Add"} Product</p>
            <div className="mt-4 space-y-4">
              <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-luxe" />
              <input required type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-luxe" />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-luxe">
                {["men", "women", "shoes", "accessories"].map((c) => <option key={c}>{c}</option>)}
              </select>
              <input required type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="input-luxe" />
            </div>
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={() => setOpen(false)} className="btn-outline flex-1">Cancel</button>
              <button className="btn-primary flex-1">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}