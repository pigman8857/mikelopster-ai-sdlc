import Link from "next/link";
import { CartSummary } from "./cart";

const links = [
  { label: "⚡ Deals Today", href: "/#saver" },
  { label: "Best Sellers", href: "/#best" },
];

// ponytail: /index.html is a static page, so prefetching it as a Next route would only fail.
export function SiteHeader() {
  return (
    <header className="mx-auto w-full max-w-[1200px] px-4">
      <div className="flex items-center justify-between gap-6 py-5">
        <Link href="/" prefetch={false} className="flex items-center gap-2">
          <span className="emoji text-[32px] leading-none" aria-hidden="true">🧺</span>
          <span>
            <strong className="t-heading-logo block">Farmart</strong>
            <span className="ds-caption-text block tracking-widest">GROCERY</span>
          </span>
        </Link>
        <CartSummary />
      </div>
      <nav aria-label="Main" className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-3">
        <Link href="/#categories" prefetch={false} className="ds-button-shop-category">☰ Shop By Category</Link>
        {links.map(({ label, href }) => (
          <Link key={href} href={href} prefetch={false} className="t-nav-link hover:text-(--c-accent)">{label}</Link>
        ))}
      </nav>
    </header>
  );
}
