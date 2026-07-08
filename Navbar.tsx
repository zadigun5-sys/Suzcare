import React, { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/CartContext";

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16 md:h-20">
        <a href="#top" className="font-heading text-2xl tracking-wide">
          SUZCARE
        </a>

        <div className="hidden md:flex items-center gap-10">
          <a href="#collection" className="text-xs uppercase tracking-wider hover:text-primary transition-colors">
            Collection
          </a>
          <a href="#about" className="text-xs uppercase tracking-wider hover:text-primary transition-colors">
            About
          </a>
          <a href="#contact" className="text-xs uppercase tracking-wider hover:text-primary transition-colors">
            Contact
          </a>
        </div>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative p-2 hover:text-primary transition-colors"
        >
          <ShoppingBag size={22} />
          {totalItems > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}
