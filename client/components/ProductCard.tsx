"use client";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "../lib/api";
import { useCart } from "./CartProvider";
export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <div className="lift group flex h-full flex-col overflow-hidden rounded-2xl bg-white">
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em] text-navy shadow-sm">
            {product.category}
          </span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-1 items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[.14em] text-muted">
              {product.brand}
            </p>
            <Link href={`/product/${product.slug}`}>
              <h3 className="mt-1 line-clamp-2 font-display text-base font-bold leading-snug text-navy transition-colors group-hover:text-rust">
                {product.name}
              </h3>
            </Link>
          </div>
          <p className="font-display text-lg font-extrabold text-navy">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
          <p className="text-xs text-muted">
            {product.stockQuantity > 0
              ? "In stock · Demo availability"
              : "Currently unavailable"}
          </p>
          <button
            disabled={!product.stockQuantity}
            onClick={() => add(product)}
            className="rounded-full bg-rust px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-rust-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
