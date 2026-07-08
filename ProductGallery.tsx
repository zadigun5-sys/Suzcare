import React from "react";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/lib/suzcareConfig";

type Props = {
  onCustomCommission: () => void;
};

export default function ProductGallery({ onCustomCommission }: Props) {
  return (
    <section id="collection" className="py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-[10px] md:text-xs tracking-luxe-wide uppercase text-primary mb-4">
            The Collection
          </p>
          <h2 className="text-4xl md:text-6xl font-heading font-light mb-6">Curated Sets</h2>
          <div className="micro-rule w-16 mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onCustomCommission={onCustomCommission}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
