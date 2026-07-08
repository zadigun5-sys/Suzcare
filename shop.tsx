import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Products } from "@/components/Products";
import { AiAssistant } from "@/components/AiAssistant";

export const Route = createFileRoute("/shop")({
  component: Shop,
  head: () => ({
    meta: [
      { title: "Shop Best Sellers | Suzcare" },
      { name: "description", content: "Shop Suzcare best-selling handmade press-on nail sets." },
    ],
  }),
});

function Shop() {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <SiteHeader transparent={false} />
      <main className="pt-8">
        <div className="mx-auto max-w-7xl px-6 pt-8 pb-4 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">Collection</p>
          <h1 className="mt-3 font-serif text-5xl">Best Sellers</h1>
        </div>
        <Products />
      </main>
      <AiAssistant />
    </div>
  );
}
