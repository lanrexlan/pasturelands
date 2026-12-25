import Link from "next/link";
import { LogoMark } from "./LogoMark";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      aria-label="Pasturelands home"
      className={`inline-flex shrink-0 items-center gap-3 font-serif text-[1.875rem] leading-none tracking-tight max-[359px]:gap-2.5 max-[359px]:text-2xl ${tone === "light" ? "text-sand" : "text-green-900"}`}
    >
      <LogoMark tone={tone} height={42} className="shrink-0" />
      <span>pasturelands</span>
    </Link>
  );
}
