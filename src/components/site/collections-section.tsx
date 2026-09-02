"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Panel = {
  title: string;
  subtitle: string;
  image: string;
  href: string;
};

export function CollectionsSection({ panels }: { panels: Panel[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0.08, 1], ["4%", "-72%"]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative h-[320vh] bg-ink text-ivory">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-8 w-full max-w-[1600px] px-4 sm:px-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-ivory/40 md:text-xs">
            02 — Collections
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight md:text-6xl">
            Three ways to <span className="italic text-sand">wear us</span>
          </h2>
        </div>

        <motion.div style={{ x }} className="flex w-max gap-5 pl-4 sm:pl-8 md:gap-8">
          {panels.map((p, i) => (
            <Link
              key={p.title}
              href={p.href}
              className="group relative block h-[52vh] w-[80vw] shrink-0 overflow-hidden sm:h-[56vh] md:w-[48vw] lg:w-[42vw]"
            >
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width: 768px) 80vw, 45vw"
                className="object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <span className="absolute right-5 top-5 font-display text-6xl italic text-ivory/25 md:text-7xl">
                0{i + 1}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-9">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-ivory/60">
                  {p.subtitle}
                </p>
                <div className="mt-1 flex items-center justify-between">
                  <h3 className="font-display text-3xl font-medium tracking-tight md:text-5xl">
                    {p.title}
                  </h3>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/40 transition group-hover:bg-ivory group-hover:text-ink">
                    <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </Link>
          ))}

          {/* end card */}
          <Link
            href="/shop"
            className="group relative flex h-[52vh] w-[60vw] shrink-0 flex-col items-center justify-center gap-4 border border-ivory/15 sm:h-[56vh] md:w-[30vw]"
          >
            <span className="font-display text-3xl italic text-ivory/80 md:text-4xl">
              View everything
            </span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-ink transition group-hover:scale-110">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        </motion.div>

        <div className="mx-auto mt-10 w-full max-w-[1600px] px-4 sm:px-8">
          <div className="h-px w-full bg-ivory/15">
            <motion.div style={{ width: progress }} className="h-px bg-ivory" />
          </div>
          <div className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.3em] text-ivory/40">
            <span>Drag the scroll</span>
            <span>SMT FASHION</span>
          </div>
        </div>
      </div>
    </section>
  );
}
