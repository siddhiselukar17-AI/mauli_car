import Link from "next/link";
import { ArrowLeft, Check, Info } from "lucide-react";
import { api } from "../../../lib/api";
import { ProductPurchase } from "../../../components/ProductPurchase";
import { ProductGallery } from "../../../components/ProductGallery";
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let p;
  try {
    p = await api.product(slug);
  } catch {
    return (
      <div className="mx-auto max-w-7xl px-5 py-24 text-center">
        Product unavailable.
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <Link href="/catalog" className="text-sm text-muted">
        <ArrowLeft className="mr-2 inline" size={15} />
        Back to catalogue
      </Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <ProductGallery product={p} />
        <div className="flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-rust">
            {p.category} · {p.brand}
          </p>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {p.name}
          </h1>
          <p className="mt-6 font-display text-3xl font-extrabold text-navy">
            ₹{p.price.toLocaleString("en-IN")}
          </p>
          <p className="mt-6 max-w-xl leading-7 text-muted">
            {p.description}
          </p>
          <div className="mt-7 flex items-center gap-2 text-sm text-moss">
            <Check size={17} />{" "}
            {p.stockQuantity > 0
              ? "In stock · demo availability"
              : "Unavailable"}
          </div>
          <ProductPurchase product={p} />
          <div className="mt-8 rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-[.16em]">
              Product notes
            </p>
            <div className="mt-4 grid gap-3 text-sm text-muted">
              <span>SKU: {p.sku}</span>
              <span className="flex gap-2">
                <Info size={16} /> Vehicle compatibility is not available in
                this demo catalogue.
              </span>
              <span className="flex gap-2">
                <Info size={16} /> Warranty, delivery, and payment terms are not
                yet defined.
              </span>
            </div>
          </div>
          <div className="mt-8">
            <h2 className="font-display text-lg font-bold">Specifications</h2>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {Object.entries(p.specifications || {}).map(([k, v]) => (
                <div key={k} className="rounded-xl border border-line bg-white p-3">
                  <p className="text-[10px] uppercase tracking-widest text-muted">
                    {k}
                  </p>
                  <p className="mt-1 text-sm">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
