import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Boxes, ShieldCheck, Truck } from "lucide-react";
import { api, Product } from "../lib/api";
import { ProductCard } from "../components/ProductCard";

export default async function Home() {
  let products: Product[] = [];
  let total = 0;
  try {
    const all = await api.products("?limit=1000");
    products = all.products;
    total = all.total;
  } catch {}
  const counts = new Map<string, number>();
  products.forEach((p) => counts.set(p.category, (counts.get(p.category) || 0) + 1));
  const categories = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const featured = products.slice(0, 8);

  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 lg:grid-cols-[1.2fr_.8fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-rust">Mauli Car World</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
              Car accessories and parts, straight from our shop.
            </h1>
            <p className="mt-4 max-w-xl text-base text-muted">
              Every item here is live stock from Mauli Car World. Browse by category, check the price against MRP, and order online.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/catalog" className="inline-flex items-center gap-2 rounded-md bg-rust px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rust-dark">
                Shop all products <ArrowRight size={16} />
              </Link>
              <Link href="/about" className="rounded-md border border-line bg-white px-5 py-2.5 text-sm font-semibold hover:bg-sand">About us</Link>
            </div>
          </div>
          <div className="flex items-center justify-center rounded-lg border border-line bg-surface p-10">
            <Image src="/assets/logo.png" alt="Mauli Car World" width={260} height={180} priority className="h-auto w-56 object-contain" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-12 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            [Boxes, `${total} products`, "Synced from our shop inventory"],
            [ShieldCheck, "Genuine accessories", "Warranty shown where it applies"],
            [Truck, "Order online", "We confirm and dispatch your order"],
          ].map(([Icon, title, text]: any) => (
            <div key={title} className="flex items-start gap-3 rounded-lg border border-line bg-white p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-rust/10 text-rust"><Icon size={18} /></span>
              <div><p className="text-sm font-semibold">{title}</p><p className="text-xs text-muted">{text}</p></div>
            </div>
          ))}
        </div>
      </section>

      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-12 lg:px-8">
          <h2 className="text-xl font-bold">Shop by category</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {categories.map(([name, n]) => (
              <Link key={name} href={`/catalog?category=${encodeURIComponent(name)}`} className="lift flex items-center justify-between rounded-lg bg-white p-4">
                <span className="text-sm font-semibold capitalize">{name.toLowerCase()}</span>
                <span className="rounded-md bg-sand px-2 py-0.5 text-xs text-muted">{n}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-xl font-bold">Featured products</h2>
          <Link href="/catalog" className="text-sm font-semibold text-rust">View all</Link>
        </div>
        {featured.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-line bg-white p-10 text-center text-sm text-muted">
            No products are published yet. In the CRM, open Products and switch on “Show on website” for the items to list here.
          </div>
        )}
      </section>
    </>
  );
}
