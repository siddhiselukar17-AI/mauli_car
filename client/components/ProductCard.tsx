"use client";
import Link from "next/link";
import { ImageIcon } from "lucide-react";
import type { Product } from "../lib/api";
import { useCart } from "./CartProvider";
export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const image = product.images?.[0];
  const off = product.compareAtPrice && product.compareAtPrice > product.price ? Math.round((1 - product.price / product.compareAtPrice) * 100) : 0;
  const stock = product.stockQuantity;
  return (
    <div className="lift group flex h-full flex-col overflow-hidden rounded-lg bg-white">
      <Link href={`/product/${product.slug}`}>
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-sand">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <ImageIcon className="text-muted/50" size={40} aria-hidden="true" />
          )}
          {off > 0 && <span className="absolute left-3 top-3 rounded-md bg-moss px-2 py-0.5 text-[11px] font-semibold text-white">{off}% OFF</span>}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">{product.brand}</p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug transition-colors group-hover:text-rust">{product.name}</h3>
        </Link>
        <p className="mt-1 text-xs capitalize text-muted">{product.category?.toLowerCase()}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            {off > 0 && <p className="text-xs text-muted line-through">₹{product.compareAtPrice!.toLocaleString("en-IN")}</p>}
            <p className="text-lg font-bold leading-none">₹{product.price.toLocaleString("en-IN")}</p>
          </div>
          <button
            disabled={!stock}
            onClick={() => add(product)}
            className="rounded-md bg-rust px-4 py-2 text-xs font-semibold text-white transition hover:bg-rust-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            {stock ? "Add to cart" : "Out of stock"}
          </button>
        </div>
        {stock > 0 && stock <= 5 && <p className="mt-2 text-xs text-amber-600">Only {stock} left</p>}
      </div>
    </div>
  );
}
