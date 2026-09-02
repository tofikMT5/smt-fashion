import { Sparkle } from "lucide-react";

const items = [
  "NEW DROP — SUMMER '26",
  "FREE SHIPPING ACROSS INDIA",
  "CASH ON DELIVERY AVAILABLE",
  "PREMIUM FABRICS ONLY",
  "ORDER DIRECTLY ON WHATSAPP",
];

export function Marquee({ dark = false }: { dark?: boolean }) {
  const row = (
    <>
      {items.map((t) => (
        <span key={t} className="flex items-center gap-8 pr-8 md:gap-12 md:pr-12">
          <span className="whitespace-nowrap text-xs font-bold uppercase tracking-[0.3em] md:text-sm">
            {t}
          </span>
          <Sparkle
            className={dark ? "h-3.5 w-3.5 text-ivory/50" : "h-3.5 w-3.5 text-bronze"}
            strokeWidth={1.5}
          />
        </span>
      ))}
    </>
  );

  return (
    <div
      className={
        (dark ? "border-y border-ivory/10 bg-ink text-ivory " : "border-y border-ink/10 bg-parchment text-ink ") +
        "overflow-hidden py-4"
      }
    >
      <div className="flex w-max animate-marquee">
        <div className="flex">{row}</div>
        <div className="flex" aria-hidden>
          {row}
        </div>
      </div>
    </div>
  );
}
