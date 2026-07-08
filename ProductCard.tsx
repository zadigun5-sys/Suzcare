import React, { useState } from "react";
import { useCart } from "@/lib/CartContext";
import { SIZES, type SuzcareProduct } from "@/lib/suzcareConfig";

type Props = {
  product: SuzcareProduct;
  onCustomCommission: () => void;
};

export default function ProductCard({ product, onCustomCommission }: Props) {
  const [selectedSize, setSelectedSize] = useState<(typeof SIZES)[number]>("M");
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(product, selectedSize);
  };

  return (
    <div className="group flex flex-col">
      <div className="relative overflow-hidden bg-secondary aspect-[4/5] mb-8">
        <img
          src={product.image}
          alt={`${product.name} - ${product.tagline}`}
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        {product.isCustom && (
          <div className="absolute top-4 left-4 px-3 py-1.5 bg-background/90 backdrop-blur-sm">
            <span className="text-[10px] tracking-luxe-wide uppercase font-medium text-primary">
              Bespoke
            </span>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl md:text-3xl font-heading font-medium">{product.name}</h3>
          <span className="text-[10px] tracking-luxe-wide uppercase text-muted-foreground whitespace-nowrap">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <div className="micro-rule w-full" />

        <p className="text-sm text-muted-foreground leading-relaxed pt-1">{product.description}</p>

        <div className="pt-5">
          <p className="text-[10px] tracking-luxe-wide uppercase text-muted-foreground mb-3">
            Select Size
          </p>

          <div className="flex gap-2">
            {SIZES.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`w-12 h-12 border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center ${
                  selectedSize === size
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-transparent border-border hover:border-primary text-foreground"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-5">
          {product.isCustom ? (
            <button
              onClick={onCustomCommission}
              className="w-full py-4 bg-primary text-primary-foreground text-xs tracking-luxe-wide uppercase hover:bg-primary/90 transition-colors"
            >
              Initiate Bespoke Commission
            </button>
          ) : (
            <button
              onClick={handleAdd}
              className="w-full py-4 bg-primary text-primary-foreground text-xs tracking-luxe-wide uppercase hover:bg-primary/90 transition-colors"
            >
              Add to Collection
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
