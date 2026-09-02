"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export type HeroCard = { image: string; name: string; slug: string };

function RingCard({
  card,
  index,
  total,
  radius,
}: {
  card: HeroCard;
  index: number;
  total: number;
  radius: number;
}) {
  const angle = (360 / total) * index;
  return (
    <div
      className="preserve-3d absolute left-1/2 top-1/2 h-[190px] w-[136px] sm:h-[240px] sm:w-[172px] md:h-[300px] md:w-[215px]"
      style={{
        transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${radius}px)`,
      }}
    >
      <Link
        href={`/product/${card.slug}`}
        className="group block h-full w-full overflow-hidden rounded-xl bg-parchment shadow-[0_30px_60px_-20px_rgba(23,19,14,0.35)] ring-1 ring-ink/10"
      >
        <div className="relative h-full w-full">
          <Image
            src={card.image}
            alt={card.name}
            fill
            sizes="(max-width: 768px) 140px, 220px"
            className="object-cover transition duration-700 group-hover:scale-105"
            priority={index < 3}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/60 to-transparent p-2.5 opacity-0 transition duration-500 group-hover:opacity-100">
            <p className="truncate text-[10px] font-semibold uppercase tracking-[0.15em] text-ivory">
              {card.name}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
}

function RotatingRing({
  cards,
  scrollYProgress,
}: {
  cards: HeroCard[];
  scrollYProgress: MotionValue<number>;
}) {
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <div className="perspective-1600 absolute inset-0 flex items-center justify-center">
      <motion.div
        style={{ scale, opacity }}
        className="relative flex h-full w-full items-center justify-center"
      >
        <motion.div
          className="preserve-3d relative h-[300px] w-[215px] animate-none"
          style={{ rotateX: -6 }}
          animate={{ rotateY: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        >
          {/* radius responsive via CSS var proxy: two rings rendered by breakpoint */}
          <div className="hidden md:contents">
            {cards.map((c, i) => (
              <RingCard key={c.slug} card={c} index={i} total={cards.length} radius={380} />
            ))}
          </div>
          <div className="hidden sm:contents md:hidden">
            {cards.map((c, i) => (
              <RingCard key={`m-${c.slug}`} card={c} index={i} total={cards.length} radius={280} />
            ))}
          </div>
          <div className="contents sm:hidden">
            {cards.map((c, i) => (
              <RingCard key={`s-${c.slug}`} card={c} index={i} total={cards.length} radius={190} />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Hero({ cards }: { cards: HeroCard[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacityText = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* ambient backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sand/60 blur-3xl" />
        <span className="absolute left-1/2 top-[16%] -translate-x-1/2 select-none font-display text-[24vw] font-bold leading-none tracking-tight text-outline opacity-[0.07] md:top-[10%]">
          SMT
        </span>
      </div>

      {/* eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto mt-24 flex items-center gap-3 rounded-full border border-ink/15 bg-ivory/70 px-5 py-2 backdrop-blur md:mt-28"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink/70 md:text-xs">
          Summer Drop '26 — Live Now
        </span>
      </motion.div>

      {/* headline */}
      <motion.div
        style={{ y: yText, opacity: opacityText }}
        className="relative z-10 mx-auto mt-8 max-w-5xl px-4 text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[13vw] font-medium leading-[0.95] tracking-tight sm:text-[10vw] md:text-[6.2vw]"
        >
          Dress like it
          <br />
          <span className="italic text-bronze">means</span> something
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-smoke md:text-base"
        >
          Co-ord sets, uppers and lowers cut from premium fabrics — a wardrobe
          built for Indian summers and everywhere after.
        </motion.p>
      </motion.div>

      {/* 3D ring */}
      <div className="relative z-0 mt-auto h-[46svh] min-h-[320px] w-full md:h-[52svh]">
        <RotatingRing cards={cards} scrollYProgress={scrollYProgress} />

        {/* CTAs over ring */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 bottom-8 z-10 mx-auto flex w-max flex-col items-center gap-3 sm:flex-row md:bottom-12"
        >
          <Link
            href="/shop"
            className="group flex items-center gap-2 bg-ink px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-ivory transition hover:bg-coal"
          >
            Shop the Drop
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <a
            href="https://wa.me/918529201446?text=Hi%20SMT%20FASHION!%20I%20want%20to%20know%20more%20about%20the%20new%20collection."
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-ink/25 bg-ivory/80 px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] backdrop-blur transition hover:border-ink"
          >
            WhatsApp Us
          </a>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          style={{ opacity: opacityText }}
          className="absolute bottom-8 left-8 hidden items-center gap-2 text-ink/50 md:flex"
        >
          <ArrowDown className="h-4 w-4 animate-bounce" strokeWidth={1.5} />
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        </motion.div>
      </div>
    </section>
  );
}
