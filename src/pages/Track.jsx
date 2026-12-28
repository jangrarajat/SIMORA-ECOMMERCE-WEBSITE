import { useState } from "react";

export default function Track() {
  const [id, setId] = useState("");
  const [result, setResult] = useState(null);

  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto max-w-md px-6">
        <p className="overline text-muted">Order Tracking</p>
        <h1 className="mt-4 font-serif text-4xl">Track your order</h1>

        <form onSubmit={(e) => { e.preventDefault(); setResult({ id }); }} className="mt-10">
          <input
            required
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Order reference (e.g. VLR-12345678)"
            className="input-luxe"
          />
          <button className="btn-primary mt-6 w-full">Track</button>
        </form>

        {result && (
          <div className="mt-8 border border-ink/10 p-6 text-sm">
            <p>Order <span className="font-mono">{result.id}</span></p>
            <p className="mt-2 text-muted">
              Tracking is a placeholder in this demo. Connect a backend to enable live status.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}