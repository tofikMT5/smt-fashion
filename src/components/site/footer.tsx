import Link from "next/link";
import { MessageCircle, MapPin } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <div className="mx-auto max-w-[1600px] px-4 pb-10 pt-16 sm:px-8 md:pt-24">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-3xl font-semibold tracking-[0.15em]">
              SMT FASHION
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
              Premium co-ord sets, uppers and lowers — designed for the modern
              Indian wardrobe. Quality fabric, honest pricing.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://wa.me/918529201446"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="rounded-full border border-ivory/20 p-2.5 transition hover:border-ivory hover:bg-ivory hover:text-ink"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="rounded-full border border-ivory/20 p-2.5 transition hover:border-ivory hover:bg-ivory hover:text-ink"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="rounded-full border border-ivory/20 p-2.5 transition hover:border-ivory hover:bg-ivory hover:text-ink"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-ivory/40">
              Shop
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/shop" className="text-ivory/75 transition hover:text-ivory">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=co-ord-sets"
                  className="text-ivory/75 transition hover:text-ivory"
                >
                  Co-ord Sets
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=uppers"
                  className="text-ivory/75 transition hover:text-ivory"
                >
                  Uppers
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=lowers"
                  className="text-ivory/75 transition hover:text-ivory"
                >
                  Lowers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-ivory/40">
              Help
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/account" className="text-ivory/75 transition hover:text-ivory">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/account" className="text-ivory/75 transition hover:text-ivory">
                  Track Order
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/918529201446"
                  target="_blank"
                  rel="noreferrer"
                  className="text-ivory/75 transition hover:text-ivory"
                >
                  Contact on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-ivory/40">
              Reach Us
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>India — shipping nationwide, 2–6 working days</span>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>+91 85292 01446 (WhatsApp orders)</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-16 select-none text-center font-display text-[18vw] font-bold leading-none tracking-tight text-ivory/5 md:text-[11vw]">
          SMT FASHION
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-[11px] uppercase tracking-[0.22em] text-ivory/40 sm:flex-row">
          <span>© {new Date().getFullYear()} SMT Fashion. All rights reserved.</span>
          <span>Cash on Delivery · WhatsApp Checkout</span>
        </div>
      </div>
    </footer>
  );
}
