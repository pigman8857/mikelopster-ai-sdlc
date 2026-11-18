import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import {
  bullets,
  colorGroups,
  componentGroups,
  componentStyle,
  loadDesign,
  section,
  subsections,
  table,
  typeStyle,
} from "@/lib/design-md";
import { DialogDemo } from "./dialog-demo";
import { ProductCardDemo, ProductDetailDemo } from "./product-demos";

export const metadata: Metadata = {
  title: "Farmart Design System",
  description: "A living preview of the tokens and components in DESIGN.md.",
};

const links = ["Overview", "Colors", "Typography", "Spacing", "Shapes", "Elevation", "Components", "Guidelines", "Responsive"];

// Example content only. All styling comes from the component tokens in DESIGN.md.
const samples: Record<string, ReactNode> = {
  "button-primary": "Add To Cart",
  "button-white": "Shop Now",
  "button-secondary": "Keep Item",
  dialog: "Panel surface",
  "dialog-title": "Remove this item?",
  "dialog-body": "British Beef Mince will be removed from your cart.",
  "dialog-close": "×",
  breadcrumb: "Home › Raw Meats",
  "breadcrumb-current": "British Beef Mince",
  "product-title": "British Beef Mince",
  "product-image": "🥩",
  "product-panel": "Buying panel surface",
  "product-price": "$12.70",
  "product-price-deal": "$18.50",
  rating: "★★★★☆",
  "quantity-button": "+",
  "quantity-value": "2",
  "wishlist-button": "♡",
  "button-shop-category": "☰ Shop By Category",
  "product-card": "Product card surface",
  "category-tile": "🥩 Raw Meats",
  "badge-sale": "Save 27%",
  "badge-count": "10",
  "countdown-timer": "⏱ Expires in: 06:31:57",
  "signup-panel": "For new member sign up at the first time",
  "search-bar": "I'm searching for...",
  "promo-card": "20% SALE OFF",
  "hero-slide": "Active Summer With Juice Milk 300ml",
  "hero-copy": "New arrivals with natural fruits, juice and milks.",
  "product-name": "British Beef Mince (10% Fat)",
  "price-regular": "$39.00",
  "price-deal": "$18.50",
  "caption-text": "500g",
  "filter-tab": "Raw Meats",
  "filter-tab-active": "All",
  "row-arrow": "›",
  "row-arrow-disabled": "‹",
};

function Inline({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|`[^`]+`)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}><Inline text={part.slice(2, -2)} /></strong>;
    if (part.startsWith("`")) return <code key={i} className="rounded-xs bg-(--c-band) px-1 text-[0.9em]">{part.slice(1, -1)}</code>;
    return part;
  });
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id.toLowerCase()} className="scroll-mt-16 py-8">
      <h2 className="mb-5 text-[22px] font-extrabold">{title}</h2>
      {children}
    </section>
  );
}

function Table({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows;
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr>{head.map((cell) => <th key={cell} className="border-b-2 border-(--c-hairline) p-2 font-extrabold">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => <td key={i} className="border-b border-(--c-hairline) p-2 align-top"><Inline text={cell} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Notes({ items }: { items: string[] }) {
  return (
    <ul className="grid list-disc gap-1 pl-5 text-xs text-(--c-ink-soft)">
      {items.map((item) => <li key={item}><Inline text={item} /></li>)}
    </ul>
  );
}

export default function DesignPage() {
  const { tokens, body } = loadDesign();

  const colorsMd = section(body, "Colors");
  const componentsMd = section(body, "Components");
  const guidelines = subsections(section(body, "Do's and Don'ts"));
  const responsive = subsections(section(body, "Responsive Behavior"));
  const hierarchy = table(subsections(section(body, "Typography")).find((s) => s.title === "Hierarchy")?.body ?? "");
  const contrast = subsections(colorsMd).find((s) => s.title === "Contrast");
  const elevation = table(section(body, "Elevation & Depth")).slice(1);
  const raised = elevation.find(([level]) => level === "Raised")?.[1].replaceAll("`", "");
  const characteristics = bullets(section(body, "Overview"));

  const style = (name: string) => componentStyle(tokens, tokens.components[name]);
  const counts = (["colors", "typography", "rounded", "spacing", "components"] as const).map((key) => [key, Object.keys(tokens[key]).length] as const);

  function preview(name: string) {
    const css: CSSProperties = style(name);
    if (name === "hero-slide") css.background = `linear-gradient(120deg, ${tokens.colors["hero-start"]}, ${tokens.colors["hero-end"]})`;
    if (name === "search-divider") css.height = 24;
    if (name === "dialog") css.width = "100%";
    if (name === "product-image") return <div style={{ ...css, height: 96 }} className="emoji grid w-full place-items-center text-5xl">{samples[name]}</div>;
    if (name === "dialog-scrim") return <div style={css} className="h-16 w-full" />;
    if (name.startsWith("brand-tile")) return <div style={css} className="grid w-full place-items-center text-5xl">🛒</div>;
    if (name === "text-input") return <input style={css} className="w-full" placeholder="Email address" aria-label="Example input" />;
    if (name === "search-bar" || name === "category-tile" || name === "signup-panel" || name === "product-card" || name === "hero-slide" || name === "promo-card" || name === "dialog" || name === "product-panel") {
      return <div style={css} className="w-full">{samples[name]}</div>;
    }
    if (name.startsWith("button") || name.startsWith("row-arrow") || name.startsWith("filter-tab") || name === "dialog-close" || name === "quantity-button" || name === "wishlist-button") {
      return <button type="button" style={css} disabled={name.endsWith("disabled")}>{samples[name]}</button>;
    }
    return <span style={css}>{samples[name]}</span>;
  }

  return (
    <div className="w-full flex-1 bg-(--c-canvas) text-sm text-(--c-ink)">
      <nav aria-label="Design system" className="sticky top-0 z-10 border-b border-(--c-hairline) bg-(--c-canvas)">
        <div className="mx-auto flex max-w-[1200px] items-center gap-5 overflow-x-auto px-4 py-3 text-[13px] font-bold whitespace-nowrap">
          {links.map((link) => <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-(--c-accent)">{link}</a>)}
          <Link href="/products/british-beef-mince" className="ml-auto text-(--c-muted) hover:text-(--c-accent)">Product Page ↗</Link>
          <Link href="/" prefetch={false} className="text-(--c-muted) hover:text-(--c-accent)">Storefront ↗</Link>
        </div>
      </nav>

      <header className="bg-(--c-primary) text-(--c-on-primary)">
        <div className="mx-auto max-w-[1200px] px-4 py-12">
          <p className="text-xs font-extrabold tracking-widest">DESIGN.md · {tokens.version}</p>
          <h1 className="mt-2 text-[34px] leading-tight font-extrabold">Farmart Design System</h1>
          <p className="mt-3 max-w-3xl">{tokens.description}</p>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4">
        <Section id="Overview" title="Overview">
          <dl className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {counts.map(([key, count]) => (
              <div key={key} className="rounded-sm bg-(--c-band) p-4">
                <dd className="text-[22px] font-extrabold">{count}</dd>
                <dt className="text-xs capitalize text-(--c-ink-soft)">{key}</dt>
              </div>
            ))}
          </dl>
          <Notes items={characteristics} />
        </Section>

        <Section id="Colors" title="Colors">
          {colorGroups(tokens, colorsMd).map((group) => (
            <div key={group.title} className="mb-8">
              <h3 className="mb-3 text-[13px] font-extrabold">{group.title}</h3>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {group.colors.map(({ name, label, role }) => (
                  <div key={name} className="overflow-hidden rounded-sm border border-(--c-hairline)">
                    <div className="h-20" style={{ backgroundColor: tokens.colors[name] }} />
                    <div className="p-3 text-xs">
                      <div className="font-extrabold">{label}</div>
                      <code className="text-(--c-ink-soft)">{name} · {tokens.colors[name]}</code>
                      <p className="mt-1 text-(--c-ink-soft)"><Inline text={role} /></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {contrast && (
            <>
              <h3 className="mb-3 text-[13px] font-extrabold">Contrast</h3>
              <Table rows={table(contrast.body)} />
            </>
          )}
        </Section>

        <Section id="Typography" title="Typography">
          <div className="divide-y divide-(--c-hairline)">
            {Object.entries(tokens.typography).map(([name, type]) => (
              <div key={name} className="grid items-baseline gap-2 py-3 md:grid-cols-[220px_1fr]">
                <div className="text-xs">
                  <div className="font-extrabold">{name}</div>
                  <div className="text-(--c-ink-soft)">{type.fontSize} / {type.fontWeight} / {type.lineHeight}</div>
                  <div className="text-(--c-ink-soft)">{hierarchy.find((row) => row[0].includes(`.${name}}`))?.[4]}</div>
                </div>
                <div style={typeStyle(type)}>Fresh groceries delivered every day</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="Spacing" title="Spacing">
          <div className="grid gap-2">
            {Object.entries(tokens.spacing).map(([name, value]) => (
              <div key={name} className="flex items-center gap-3 text-xs">
                <code className="w-20">{name} · {value}</code>
                <div className="h-4 bg-(--c-primary)" style={{ width: value }} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="Shapes" title="Shapes">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {Object.entries(tokens.rounded).map(([name, value]) => (
              <div key={name} className="text-xs">
                <div className="mb-2 h-20 bg-(--c-band)" style={{ borderRadius: value, border: "2px solid var(--c-primary)" }} />
                <code>{name} · {value}</code>
              </div>
            ))}
          </div>
        </Section>

        <Section id="Elevation" title="Elevation">
          <div className="grid gap-6 rounded-sm bg-(--c-band) p-6 sm:grid-cols-2">
            {elevation.map(([level, treatment, use]) => (
              <div key={level} className="rounded-sm bg-(--c-canvas) p-4 text-xs" style={{ boxShadow: level === "Raised" ? raised : undefined }}>
                <div className="font-extrabold">{level}</div>
                <p className="mt-1"><Inline text={treatment} /></p>
                <p className="mt-1 text-(--c-ink-soft)">{use}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="Components" title="Components">
          <h3 className="mb-3 text-[13px] font-extrabold">Product card, active and resting</h3>
          <ProductCardDemo />

          {componentGroups(tokens, componentsMd).map((group) => (
            <div key={group.title} className="mb-8">
              <h3 className="mb-3 text-[13px] font-extrabold">{group.title}</h3>
              {group.notes.length > 0 && <div className="mb-4"><Notes items={group.notes} /></div>}
              {group.title === "Dialogs" && <DialogDemo />}
              {group.title === "Product Detail" && <ProductDetailDemo />}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {group.names.map((name) => (
                  <figure key={name} className="m-0 overflow-hidden rounded-sm border border-(--c-hairline)">
                    {/* Grey components sit on white, so the stage must not match them */}
                    <div className={`flex min-h-28 items-center justify-center p-4 ${tokens.components[name].backgroundColor === "{colors.band}" ? "" : "bg-(--c-band)"}`}>{preview(name)}</div>
                    <figcaption className="p-3 text-xs">
                      <div className="font-extrabold">{name}</div>
                      <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3 text-(--c-ink-soft)">
                        {Object.entries(tokens.components[name]).map(([key, value]) => (
                          <div key={key} className="contents"><dt>{key}</dt><dd className="break-all"><code>{value}</code></dd></div>
                        ))}
                      </dl>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </Section>

        <Section id="Guidelines" title="Do's and Don'ts">
          <div className="grid gap-4 md:grid-cols-2">
            {guidelines.map(({ title, body: md }) => (
              <div key={title} className="rounded-sm border-t-4 bg-(--c-band) p-4" style={{ borderColor: title === "Do" ? tokens.colors.price : tokens.colors.accent }}>
                <h3 className="mb-2 text-[13px] font-extrabold">{title}</h3>
                <Notes items={bullets(md)} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="Responsive" title="Responsive Behavior">
          {responsive.map(({ title, body: md }) => (
            <div key={title} className="mb-6">
              <h3 className="mb-2 text-[13px] font-extrabold">{title}</h3>
              {md.includes("|") ? <Table rows={table(md)} /> : bullets(md).length ? <Notes items={bullets(md)} /> : <p className="text-xs text-(--c-ink-soft)"><Inline text={md.trim()} /></p>}
            </div>
          ))}
        </Section>
      </main>
    </div>
  );
}
