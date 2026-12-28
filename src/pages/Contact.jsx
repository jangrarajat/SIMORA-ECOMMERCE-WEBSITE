import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto max-w-[1000px] px-6 md:px-12">
        <p className="overline text-muted">Get in Touch</p>
        <h1 className="mt-4 font-serif text-5xl font-light md:text-6xl">Contact</h1>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div className="space-y-8 text-sm">
            <div>
              <p className="overline text-muted">Customer Care</p>
              <p className="mt-2">care@velora.example</p>
              <p>Mon–Fri, 9am–6pm IST</p>
            </div>
            <div>
              <p className="overline text-muted">Press</p>
              <p className="mt-2">press@velora.example</p>
            </div>
            <div>
              <p className="overline text-muted">Studio</p>
              <p className="mt-2">Bengaluru, India</p>
            </div>
          </div>

          {sent ? (
            <div className="flex items-center justify-center border border-ink/10 p-12 text-center text-sm">
              Thank you. We will respond within one business day.
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-6">
              <input required placeholder="Name" className="input-luxe" />
              <input required type="email" placeholder="Email" className="input-luxe" />
              <textarea required placeholder="Message" rows={5} className="input-luxe resize-none" />
              <button className="btn-primary">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}