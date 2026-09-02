import { CartProvider } from "@/components/cart-provider";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { getSession } from "@/lib/session";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  return (
    <CartProvider>
      <Nav userName={session ? session.name : null} />
      <main>{children}</main>
      <Footer />
    </CartProvider>
  );
}
