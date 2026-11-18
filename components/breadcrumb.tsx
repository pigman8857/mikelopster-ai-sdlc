import Link from "next/link";

type Crumb = { label: string; href?: string };

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="ds-breadcrumb flex flex-wrap items-center gap-x-2">
        {items.map(({ label, href }, i) => (
          <li key={label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">›</span>}
            {href ? (
              <Link href={href} prefetch={false} className="hover:underline">{label}</Link>
            ) : (
              <span aria-current="page" className="ds-breadcrumb-current">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
