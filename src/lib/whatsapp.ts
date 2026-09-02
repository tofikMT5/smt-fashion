export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918529201446";

export type WhatsAppItem = {
  name: string;
  size: string;
  qty: number;
  price: number;
  image: string;
};

export type WhatsAppOrder = {
  orderNumber: string;
  items: WhatsAppItem[];
  subtotal: number;
  shipping: number;
  total: number;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  accountEmail?: string | null;
  origin: string;
};

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function buildOrderMessage(o: WhatsAppOrder): string {
  const lines: string[] = [];
  lines.push("*NEW ORDER — SMT FASHION*");
  lines.push(`Order No: ${o.orderNumber}`);
  lines.push("——————————————");
  lines.push("*ITEMS*");
  o.items.forEach((item, i) => {
    lines.push(`${i + 1}. ${item.name}`);
    lines.push(`   Size: ${item.size}  |  Qty: ${item.qty}  |  ${inr(item.price * item.qty)}`);
    lines.push(`   Photo: ${o.origin}${item.image}`);
  });
  lines.push("——————————————");
  lines.push(`Subtotal: ${inr(o.subtotal)}`);
  lines.push(`Delivery: ${o.shipping === 0 ? "FREE" : inr(o.shipping)}`);
  lines.push(`*TOTAL: ${inr(o.total)}*`);
  lines.push("——————————————");
  lines.push("*DELIVERY DETAILS*");
  lines.push(`Name: ${o.customerName}`);
  lines.push(`Phone: ${o.phone}`);
  lines.push(`Address: ${o.address}`);
  lines.push(`City: ${o.city}, ${o.state} — ${o.pincode}`);
  if (o.accountEmail) lines.push(`Account: ${o.accountEmail}`);
  lines.push("——————————————");
  lines.push("Please confirm my order. Thank you!");
  return lines.join("\n");
}

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
