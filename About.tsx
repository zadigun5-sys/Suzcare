import React from "react";
import { Sparkles, HandHeart, Palette } from "lucide-react";

const FEATURES = [
  {
    icon: HandHeart,
    title: "Handcrafted",
    text: "Every set is hand-designed and assembled with precision, ensuring quality.",
  },
  {
    icon: Sparkles,
    title: "Salon Quality",
    text: "Premium materials and a gel-like finish that lasts up to two weeks.",
  },
  {
    icon: Palette,
    title: "Fully Customizable",
    text: "From color to texture to 3D embellishments, your vision becomes reality.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-secondary">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-xs tracking-widest uppercase text-primary mb-2">Our Philosophy</p>
          <h2 className="text-4xl font-heading font-light mb-6">Artistry in Every Detail</h2>
          <p className="text-muted-foreground leading-relaxed">
            Each press-on nail set is hand-designed, blending traditional nail artistry with
            contemporary aesthetics. We believe that self-care is an art form worth perfecting.
          </p>
        </div>

        <div className="space-y-6">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={i} className="flex gap-5 p-6 border border-border bg-background">
                <Icon className="text-primary shrink-0" size={28} />
                <div>
                  <h3 className="font-medium mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
