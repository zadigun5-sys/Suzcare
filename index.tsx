import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Hero } from "@/components/Hero";
import { Products } from "@/components/Products";
import { AiAssistant } from "@/components/AiAssistant";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Suzcare | Luxury Handmade Press-On Nails" },
      {
        name: "description",
        content:
          "Suzcare handmade luxury press-on nails. Handcrafted, reusable, and uniquely you. Shop best sellers or design your custom set.",
      },
      { property: "og:title", content: "Suzcare | Luxury Handmade Press-On Nails" },
      { property: "og:description", content: "Handcrafted. Reusable. Uniquely You." },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background">
      <AnnouncementBar />
      <div className="relative">
        <SiteHeader />
        <Hero />
      </div>

      <section id="why" className="bg-[#f7f0e8] py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">No salon needed</p>
          <h2 className="mt-4 font-serif text-4xl">Custom nails, no salon needed.</h2>
          <p className="mt-4 text-muted-foreground">Your dream set delivered.</p>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              { icon: "◉", title: "Your Vision", body: "Your dream nail idea can become a real set made just for you." },
              { icon: "♡", title: "Made With Love", body: "Each set is handmade with care, detail, and creativity." },
              { icon: "✦", title: "One Artist, Every Design", body: "Every set is designed by one artist so your order feels personal." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl bg-white p-8 shadow-sm">
                <div className="text-3xl">{f.icon}</div>
                <h3 className="mt-4 font-serif text-xl">{f.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {[
              { title: "Easy", body: "Apply your set at home when you are ready." },
              { title: "Affordable", body: "Get a stylish look without expensive salon prices." },
              { title: "Reusable", body: "With careful removal, some sets can be worn again." },
              { title: "Custom", body: "Choose shape, length, color, charms, chrome, and more." },
            ].map((f) => (
              <div key={f.title} className="text-left">
                <h4 className="font-serif text-lg">{f.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Products />

      <section id="sizing" className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">Sizing guide</p>
            <h2 className="mt-4 font-serif text-4xl">How to size your nails</h2>
            <p className="mt-4 text-muted-foreground">
              Measure every finger because your left and right hand may not be the same size.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-neutral-200 p-8">
              <h3 className="font-serif text-xl">Option 1: Ruler or tape</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                <li>Place tape across the widest part of your natural nail.</li>
                <li>Mark both side walls on the tape.</li>
                <li>Measure the distance in millimeters.</li>
                <li>Record each finger from thumb to pinky.</li>
              </ol>
            </div>
            <div className="rounded-2xl border border-neutral-200 p-8">
              <h3 className="font-serif text-xl">Option 2: Coin photo</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                <li>Place your hand flat with your nails showing clearly.</li>
                <li>Put a coin next to your fingers for scale.</li>
                <li>Take a clear photo from straight above.</li>
                <li>Send the photo with your order information.</li>
              </ol>
            </div>
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            <strong className="text-foreground">Sizing tip:</strong> When between sizes, size up so the nail can be filed down for a better fit.
          </p>
        </div>
      </section>

      <section id="customize" className="bg-[#f7f0e8] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">Customize</p>
            <h2 className="mt-4 font-serif text-4xl">Design your own custom set</h2>
            <p className="mt-4 text-muted-foreground">
              Choose the shape, length, finish, color theme, and details that match your style.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {[
              { title: "Shape", body: "Square, almond, stiletto, coffin, or another requested shape." },
              { title: "Length", body: "Short, medium, long, or extra long." },
              { title: "Topcoat", body: "Choose glossy or matte." },
              { title: "Add-ons", body: "Charms, chrome, 3D details, rhinestones, glitter, or freestyle art." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl bg-white p-6">
                <h3 className="font-serif text-lg">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-white p-8 text-center">
            <h3 className="font-serif text-2xl">$10 Custom Design Deposit</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Your final price is confirmed after the design details are reviewed.
            </p>
            <a
              href="https://square.link/u/oQi0cNy0"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-neutral-900 px-8 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-neutral-700"
            >
              Add $10 Deposit to Cart
            </a>
          </div>
        </div>
      </section>

      <section id="order" className="bg-white py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">Place an order</p>
          <h2 className="mt-4 font-serif text-4xl">Ready for your set?</h2>
          <p className="mt-4 text-muted-foreground">
            Review your cart, enter your information, and tap the button to open a prepared order email.
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            All core sets start at <strong className="text-foreground">$15</strong>. A flat <strong className="text-foreground">$5.90</strong> shipping fee is added to orders.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:zadigun5@gmail.com?subject=Suzcare%20Order"
              className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-8 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-neutral-700"
            >
              Send Order Email
            </a>
            <a
              href="https://www.paypal.me/ZainabAdigun611"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-neutral-900 px-8 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
            >
              Pay with PayPal
            </a>
          </div>
        </div>
      </section>

      <section id="follow" className="bg-[#f7f0e8] py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">Stay connected</p>
          <h2 className="mt-4 font-serif text-4xl">Follow and tag Suzcare</h2>
          <p className="mt-4 text-muted-foreground">
            Tag Suzcare when you wear your set. We would love to see your nail looks!
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
            <a href="https://www.instagram.com/suzcare" target="_blank" rel="noopener noreferrer" className="rounded-full border border-neutral-300 bg-white px-6 py-2 transition hover:bg-neutral-900 hover:text-white">Instagram</a>
            <a href="https://www.tiktok.com/@suzcare" target="_blank" rel="noopener noreferrer" className="rounded-full border border-neutral-300 bg-white px-6 py-2 transition hover:bg-neutral-900 hover:text-white">TikTok</a>
            <a href="mailto:zadigun5@gmail.com" className="rounded-full border border-neutral-300 bg-white px-6 py-2 transition hover:bg-neutral-900 hover:text-white">Email</a>
          </div>
        </div>
      </section>


      <footer className="border-t border-neutral-200 bg-white py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Suzcare. Handmade with love.
      </footer>

      <AiAssistant />
    </div>
  );
}
