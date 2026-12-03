export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

export function generateOrderNumber() {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `SMT-${rand}`;
}

export function formatDate(d: Date | string) {
  return new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function timeAgo(d: Date | string) {
  const diff = Date.now() - new Date(d).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(d);
}

/** Normalizes offered sizes and filters out-of-stock sizes to only offered ones. */
export function normalizeSizeInventory(
  rawSizes: unknown,
  rawOutOfStock: unknown,
  fallbackSizes: string[] = ["S", "M", "L", "XL"],
) {
  const clean = (val: unknown) =>
    Array.isArray(val)
      ? Array.from(new Set(val.map((s) => String(s).trim()).filter(Boolean)))
      : [];

  const parsedSizes = clean(rawSizes);
  const sizes = parsedSizes.length > 0 ? parsedSizes : fallbackSizes;
  const sizeSet = new Set(sizes);
  const outOfStockSizes = clean(rawOutOfStock).filter((s) => sizeSet.has(s));

  return { sizes, outOfStockSizes };
}

/** Computes consistent storefront/order stock state from product fields. */
export function getProductStockState(product: {
  inStock: boolean;
  sizes: string[];
  outOfStockSizes?: string[] | null;
}) {
  const outSet = new Set(product.outOfStockSizes ?? []);
  const availableSizes = product.sizes.filter((s) => !outSet.has(s));
  const outOfStockSizes = product.sizes.filter((s) => outSet.has(s));
  const allSizesSoldOut = product.sizes.length === 0 || availableSizes.length === 0;
  const isClosed = !product.inStock || allSizesSoldOut;

  return {
    availableSizes,
    outOfStockSizes,
    outSet,
    allSizesSoldOut,
    isClosed,
  };
}
