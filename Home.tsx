import React, { useState } from "react";
import Navbar from "@/components/suzcare/Navbar";
import Hero from "@/components/suzcare/Hero";
import ProductGallery from "@/components/suzcare/ProductGallery";
import About from "@/components/suzcare/About";
import Footer from "@/components/suzcare/Footer";
import CartDrawer from "@/components/suzcare/CartDrawer";
import CheckoutModal from "@/components/suzcare/CheckoutModal";
import CustomSetForm from "@/components/suzcare/CustomSetForm";
import ChatBot from "@/components/suzcare/ChatBot";
import { CartProvider } from "@/lib/CartContext";

export default function Home() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customFormOpen, setCustomFormOpen] = useState(false);

  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <ProductGallery onCustomCommission={() => setCustomFormOpen(true)} />
          <About />
        </main>
        <Footer />
        <CartDrawer onCheckout={() => setCheckoutOpen(true)} />
        <CheckoutModal open={checkoutOpen} onOpenChange={setCheckoutOpen} />
        <CustomSetForm open={customFormOpen} onOpenChange={setCustomFormOpen} />
        <ChatBot />
      </div>
    </CartProvider>
  );
}
