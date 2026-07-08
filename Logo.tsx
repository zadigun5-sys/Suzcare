// Logo component. To replace the logo:
// 1. Upload a new logo asset via Lovable (or run `lovable-assets create --file <path>`)
// 2. Save the resulting pointer at src/assets/suzcare-logo.png.asset.json
// 3. Uncomment the import below to use the image instead of the wordmark.
//
// import logoAsset from "@/assets/suzcare-logo.png.asset.json";

export interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "light", className = "" }: LogoProps) {
  const color = variant === "light" ? "text-white" : "text-neutral-900";

  // When a logo image asset exists, render it instead:
  // return <img src={logoAsset.url} alt="Suzcare" className={`h-8 w-auto ${className}`} />;

  return (
    <span
      className={`font-serif text-2xl tracking-[0.35em] ${color} ${className}`}
      aria-label="Suzcare"
    >
      SUZCARE
    </span>
  );
}
