export default function About() {
  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <p className="overline text-muted">Our Story</p>
        <h1 className="mt-4 max-w-4xl font-serif text-5xl font-light leading-tight md:text-7xl">
          Wear Your Identity.
        </h1>
        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div className="aspect-[4/5] overflow-hidden bg-ink/5">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-6 text-sm leading-relaxed text-muted">
            <p>VELORA was founded on a simple belief: that clothing should be considered, intentional, and built to last. We design fewer pieces, better made.</p>
            <p>Every garment begins with the fabric. We work with mills in Portugal, Italy and Scotland — family-run operations that share our commitment to quality and responsible production.</p>
            <p>Our collections are designed to live beyond the season. Timeless silhouettes, natural materials, and a quiet palette that layers effortlessly.</p>
            <p>We believe style is personal. It is not about following trends, but about wearing what feels like you. That is why we say: wear your identity.</p>
          </div>
        </div>
      </div>
    </main>
  );
}