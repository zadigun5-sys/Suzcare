import React from "react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <p className="text-xs tracking-widest uppercase text-primary mb-4">
          Bespoke Press-On Artistry
        </p>

        <h1 className="text-5xl md:text-7xl font-heading font-light tracking-wide mb-6">
          Nail Art Collection
        </h1>

        <a
          href="#collection"
          className="inline-block px-10 py-4 bg-primary text-primary-foreground font-medium uppercase text-xs tracking-wider hover:bg-primary/90 transition-colors"
        >
          Discover
        </a>
      </div>
    </section>
  );
}
