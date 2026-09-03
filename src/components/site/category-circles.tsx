"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Category {
  id: number;
  slug: string;
  name: string;
  image: string;
}

export function CategoryCircles({ categories }: { categories: Category[] }) {
  if (!categories || categories.length === 0) return null;

  const visibleCategories = categories.slice(0, 8);
  const hasMore = categories.length > 8;

  return (
    <div className="w-full pt-8 pb-4">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8">
        {hasMore && (
          <div className="mb-4 flex items-center justify-end">
            <Link
              href="/categories"
              className="text-[10px] font-bold uppercase tracking-wider text-ink/60 transition hover:text-ink"
            >
              View All
            </Link>
          </div>
        )}
        <div className="grid grid-cols-4 gap-x-2 gap-y-6 md:flex md:flex-wrap md:justify-center md:gap-8 pb-2">
          {visibleCategories.map((c) => (
            <Link
              key={c.id}
              href={`/shop?category=${c.slug}`}
              className="group flex flex-col items-center gap-3"
            >
              <div className="relative h-16 w-16 md:h-20 md:w-20 overflow-hidden rounded-full ring-1 ring-ink/10 transition-all duration-300 group-hover:ring-ink group-hover:ring-2 p-[2px]">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-parchment">
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(max-width: 768px) 64px, 80px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
              <span className="text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-wider text-ink/80 text-center group-hover:text-ink transition-colors leading-tight">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
