import Image from "next/image";
import { AuthForm } from "@/components/site/auth-form";

export const metadata = { title: "Log in — SMT FASHION" };

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center px-4 pb-16 pt-28 sm:px-10 lg:pt-16">
        <AuthForm mode="login" />
      </div>
      <div className="relative hidden overflow-hidden lg:block">
        <Image
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80"
          alt="SMT FASHION editorial"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <blockquote className="absolute bottom-12 left-10 right-10 text-ivory">
          <p className="font-display text-3xl font-medium italic leading-snug">
            “Clothes mean nothing until someone lives in them.”
          </p>
          <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-ivory/70">
            SMT FASHION — Est. 2026
          </p>
        </blockquote>
      </div>
    </div>
  );
}
