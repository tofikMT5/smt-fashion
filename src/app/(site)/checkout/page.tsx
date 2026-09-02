import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getSession } from "@/lib/session";
import { CheckoutForm } from "@/components/site/checkout-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout — SMT FASHION" };

export default async function CheckoutPage() {
  const session = await getSession();
  if (!session) redirect("/login?next=/checkout");

  // For Demo: Use session data since db mock doesn't process .where()
  const user = {
    name: session.name,
    email: session.email,
    phone: session.phone,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-28 sm:px-8 md:pt-36">
      <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-bronze">
        Secure checkout
      </p>
      <h1 className="mt-2 font-display text-4xl font-medium tracking-tight md:text-6xl">
        Almost <span className="italic">yours.</span>
      </h1>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-smoke">
        Confirm your delivery details — your order summary (with product photos)
        will open in WhatsApp, ready to send to our team.
      </p>

      <CheckoutForm
        user={{
          name: user?.name ?? "",
          email: user?.email ?? "",
          phone: user?.phone ?? "",
        }}
      />
    </div>
  );
}
