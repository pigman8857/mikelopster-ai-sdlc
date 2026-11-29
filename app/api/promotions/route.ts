import { all } from "@/lib/db";

export async function GET() {
  const banner = "SELECT title, text, emoji, alt, href FROM banners WHERE kind = ? ORDER BY rowid";
  const [slides, [promo], brands] = [
    await all(banner, "slide"),
    await all(banner, "banner"),
    await all("SELECT brand, title, emoji, color, href FROM featured_brands ORDER BY rowid"),
  ];
  return Response.json({ slides, banner: promo, brands });
}
