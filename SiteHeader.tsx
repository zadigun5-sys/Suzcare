import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function SiteHeader({ transparent = true }: { transparent?: boolean }) {
  return (
    <header className={transparent ? "absolute inset-x-0 top-0 z-20" : "border-b border-border bg-background"}>
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5"
        aria-label="Main navigation"
      >
        <Link to="/">
          <Logo variant={transparent ? "light" : "dark"} />
        </Link>
        <div className={`hidden items-center gap-6 text-sm font-medium uppercase tracking-widest md:flex ${transparent ? "text-white" : "text-foreground"}`}>
          <a href="#why" className="transition hover:opacity-70">Why Press-Ons</a>
          <a href="#sizing" className="transition hover:opacity-70">Sizing</a>
          <Link to="/shop" className="transition hover:opacity-70">Shop</Link>
          <a href="#customize" className="transition hover:opacity-70">Customize</a>
          <a href="#order" className="transition hover:opacity-70">Order</a>
          <a href="#follow" className="transition hover:opacity-70">Follow</a>
        </div>
      </nav>
    </header>
  );
}
