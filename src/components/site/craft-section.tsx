"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Truck, ShieldCheck, Ruler } from "lucide-react";
import { Reveal } from "@/components/site/reveal";

export function CraftSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative overflow-hidden py-24 md:py-40">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-4 sm:px-8 md:grid-cols-2 md:gap-20">
        {/* parallax image */}
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <motion.div style={{ y }} className="absolute -inset-y-[12%] inset-x-0">
              <Image
                src="https://res.cloudinary.com/hczhsfgv/image/upload/v1788356573/4eca75a4-f763-4a3f-bf8a-5792733163ee.png"
                alt="SMT FASHION premium co-ord set editorial"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>
          <Reveal
            delay={0.2}
            className="absolute -bottom-8 -right-4 bg-ink p-6 text-ivory sm:-right-8 md:p-8"
          >
            <p className="font-display text-4xl font-semibold md:text-5xl">4.9</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-ivory/60">
              Avg. customer rating
            </p>
          </Reveal>
        </div>

        {/* copy */}
        <div>
          <Reveal>
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-bronze md:text-xs">
              03 — The SMT Standard
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
              Made slowly,
              <br />
              <span className="italic text-bronze">worn daily.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-smoke md:text-base">
              Every SMT piece starts in the fabric mill, not the mood board.
              Breathable cottons, washed linens and dense knits — pre-shrunk,
              bio-washed and stitched to survive a hundred wears. No logos
              shouting. Just quiet quality.
            </p>
          </Reveal>

          <div className="mt-10 space-y-6">
            {[
              {
                icon: Truck,
                title: "Free nationwide shipping",
                text: "Dispatched in 24 hours, delivered in 2–6 working days across India.",
              },
              {
                icon: ShieldCheck,
                title: "Quality-checked twice",
                text: "Each order is inspected before packing — loose threads don't ship.",
              },
              {
                icon: Ruler,
                title: "True Indian sizing",
                text: "Cuts built on real Indian measurements, not imported size charts.",
              },
            ].map((f, i) => (
              <Reveal key={f.title} delay={0.1 + i * 0.08}>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15">
                    <f.icon className="h-5 w-5 text-bronze" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{f.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-smoke">
                      {f.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
