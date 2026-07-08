import React from "react";
import { Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 border-b border-background/10 pb-12 mb-8">
        <div>
          <h3 className="font-heading text-3xl tracking-wider mb-3">SUZCARE</h3>
          <p className="text-sm text-background/60">
            Bespoke press-on nail sets crafted with artistry. Self-care, perfected.
          </p>
        </div>

        <div>
          <p className="text-xs tracking-wider uppercase text-background/40 mb-4">Quick Links</p>
          <ul className="space-y-2 text-sm text-background/80">
            <li>
              <a href="#collection" className="hover:text-background">
                Collection
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-background">
                About Philosophy
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-wider uppercase text-background/40 mb-4">Connect</p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 border border-background/20 flex items-center justify-center text-background/80 hover:text-background transition-all"
          >
            <Instagram size={18} />
          </a>
        </div>
      </div>

      <p className="text-center text-xs text-background/40">
        &copy; {new Date().getFullYear()} SUZCARE. All rights reserved.
      </p>
    </footer>
  );
}
