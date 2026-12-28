export default function Legal({ title }) {
  const isPrivacy = title === "Privacy Policy";
  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <p className="overline text-muted">Legal</p>
        <h1 className="mt-4 font-serif text-5xl font-light">{title}</h1>
        <div className="mt-12 space-y-6 text-sm leading-relaxed text-muted">
          {isPrivacy ? (
            <>
              <p>We collect only the information needed to fulfil your order: name, contact details, shipping address and payment reference.</p>
              <p>We do not sell your data. Payment card data is never stored on our servers — payments are processed by Razorpay.</p>
              <p>You may request deletion of your data at any time by writing to care@velora.example.</p>
            </>
          ) : (
            <>
              <p>By placing an order you confirm you are 18 years or older and that the information provided is accurate.</p>
              <p>Prices are shown in INR and include applicable taxes. Shipping is calculated at checkout.</p>
              <p>Returns are accepted within 30 days of delivery for unworn items with tags attached.</p>
              <p>These terms are governed by the laws of India.</p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}