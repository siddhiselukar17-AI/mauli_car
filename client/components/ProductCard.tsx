"use client";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "../lib/api";
import { useCart } from "./CartProvider";
export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <div className="lift group overflow-hidden rounded-2xl bg-white">
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-[1.15] overflow-hidden bg-sand">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em]">
            {product.category}
          </span>
        </div>
      </Link>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[.14em] text-black/45">
              {product.brand}
            </p>
            <Link href={`/product/${product.slug}`}>
              <h3 className="mt-1 font-display text-lg font-semibold leading-tight">
                {product.name}
              </h3>
            </Link>
          </div>
          <p className="font-display font-bold">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xs text-black/50">
            {product.stockQuantity > 0
              ? "In stock · Demo availability"
              : "Currently unavailable"}
          </p>
          <button
            disabled={!product.stockQuantity}
            onClick={() => add(product)}
            className="rounded-full bg-ink px-3 py-2 text-xs font-semibold text-white disabled:opacity-40"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
