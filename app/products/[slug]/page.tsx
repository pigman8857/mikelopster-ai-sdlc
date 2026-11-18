import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumb } from "@/components/breadcrumb";
import { BuyControls } from "@/components/buy-controls";
import { Price, SaleBadge } from "@/components/price";
import { ProductRow } from "@/components/product-card";
import { Rating } from "@/components/rating";
import { WishlistButton } from "@/components/wishlist-button";
import { findProduct, products, relatedProducts } from "@/lib/products";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = findProduct((await params).slug);
  return { title: product ? `${product.name} | Farmart` : "Product not found | Farmart", description: product?.description };
}

// params needs a Suspense boundary even with generateStaticParams, or instant navigation validation fails
export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-[1200px] px-4 py-8">Loading product…</p>}>
      <Product params={params} />
    </Suspense>
  );
}

async function Product({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  // Cache Components keeps visited routes in the DOM, hidden, so ids must differ per product
  const titleId = `title-${product.slug}`;
  const relatedId = `related-${product.slug}`;

  return (
    <>
      <div className="bg-(--c-band)">
        <div className="mx-auto grid max-w-[1200px] gap-4 px-4 py-8">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: product.category, href: "/#categories" }, { label: product.name }]} />

          <div className="grid gap-4 min-[1025px]:grid-cols-2">
            <div className="ds-product-image relative grid place-items-center max-[641px]:h-[280px]">
              <SaleBadge product={product} className="absolute top-4 left-4" />
              <span className="emoji text-[160px] leading-none" role="img" aria-label={product.name}>{product.emoji}</span>
            </div>

            <section className="ds-product-panel grid content-start gap-2" aria-labelledby={titleId}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="t-label-strong text-(--c-ink-soft)">{product.brand}</p>
                  <h1 id={titleId} className="ds-product-title">{product.name}</h1>
                </div>
                <WishlistButton name={product.name} className="shrink-0" />
              </div>
              <Rating rating={product.rating} reviews={product.reviews} />
              <p className="ds-caption-text">{product.unit}</p>
              <div className="my-2"><Price product={product} large /></div>
              <div className="border-t border-(--c-hairline) pt-4"><BuyControls product={product} /></div>
            </section>
          </div>

          <section className="ds-product-panel grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="t-heading-section mb-2">Description</h2>
              <p className="text-(--c-ink-soft)">{product.description}</p>
            </div>
            <div>
              <h2 className="t-heading-section mb-2">Details</h2>
              <dl className="divide-y divide-(--c-hairline)">
                {Object.entries(product.details).map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-2">
                    <dt className="t-label-strong">{label}</dt>
                    <dd className="t-body-sm text-right text-(--c-ink-soft)">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </div>
      </div>

      <section className="mx-auto max-w-[1200px] px-4 py-8" aria-labelledby={relatedId}>
        <h2 id={relatedId} className="t-heading-section mb-5">You May Also Like</h2>
        <ProductRow key={product.slug} products={relatedProducts(product)} />
      </section>
    </>
  );
}
