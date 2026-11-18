import { formatPrice, savingPercent, type Product } from "@/lib/products";

export function Price({ product, large = false }: { product: Product; large?: boolean }) {
  const { price, was } = product;
  const tone = was ? "deal" : large ? "" : "regular";
  const name = [large ? "product-price" : "price", tone].filter(Boolean).join("-");

  return (
    <p>
      <span className={`ds-${name}`}>{formatPrice(price)}</span>
      {was && (
        <s className="ds-caption-text ml-2">
          <span className="sr-only">Was </span>
          {formatPrice(was)}
        </s>
      )}
    </p>
  );
}

export function SaleBadge({ product, className = "" }: { product: Product; className?: string }) {
  const saving = savingPercent(product);
  return saving > 0 ? <span className={`ds-badge-sale ${className}`}>Save {saving}%</span> : null;
}
