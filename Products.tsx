import { SQUARE_CHECKOUT_URL, products } from "@/lib/products";

export function Products() {
  return (
    <section id="shop" className="bg-[#fdfaf6] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">
            Shop core sets
          </p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl">Press-on nails collection</h2>
          <p className="mt-4 text-muted-foreground">
            Handmade with love. Flat $5.90 shipping on all orders.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                <img
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-900 shadow">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-2xl text-neutral-900">{product.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="font-serif text-lg text-neutral-900">{product.price}</span>
                  <a
                    href={SQUARE_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-neutral-700"
                  >
                    Buy Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
