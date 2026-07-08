import React from "react";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/CartContext";

type Props = {
  onCheckout: () => void;
};

export default function CartDrawer({ onCheckout }: Props) {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeItem } = useCart();
  const subtotal = items.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);

  if (!isCartOpen) return null;

  return (
    <>
      <button
        aria-label="Close cart"
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
      />
      <div className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-background z-50 flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-6 border-b">
          <h2 className="text-xl font-heading">Your Collection ({items.length})</h2>
          <button onClick={() => setIsCartOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
              <ShoppingBag size={40} className="mb-4" />
              <p className="text-sm">Your collection is empty</p>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex gap-4 border-b pb-4">
                  <div className="flex-1">
                    <div className="flex justify-between font-medium text-sm">
                      <h4>{item.name}</h4>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>

                    <p className="text-xs text-muted-foreground mt-1">Size {item.size}</p>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          className="p-1"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 text-xs">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="p-1"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id, item.size)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t p-6 bg-secondary/30">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium">Subtotal</span>
              <span className="text-lg font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <button
              onClick={() => {
                setIsCartOpen(false);
                onCheckout();
              }}
              className="w-full py-4 bg-primary text-primary-foreground font-medium uppercase text-xs tracking-wider"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
