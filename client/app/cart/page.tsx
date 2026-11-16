"use client";
import Link from "next/link";
import { useCart } from "../../components/CartProvider";
export default function Cart() {
  const { items, remove, setQuantity, subtotal } = useCart();
  return (
    <div className="mx-auto max-w-3xl px-5 py-20">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-rust">
        Your cart
      </p>
      <h1 className="mt-3 font-display text-5xl font-bold">
        Ready when you are.
      </h1>
      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl bg-white p-8 text-center">
          <p className="font-display text-2xl font-bold">Your cart is empty</p>
          <p className="mt-2 text-sm text-black/50">
            Browse the demo catalogue to add your first part.
          </p>
          <Link
            href="/catalog"
            className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white"
          >
            Browse parts
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-4">
          {items.map((i) => (
            <div
              key={i.product._id}
              className="flex items-center justify-between gap-4 rounded-2xl bg-white p-5"
            >
              <div>
                <p className="font-display font-bold">{i.product.name}</p>
                <p className="mt-1 text-sm text-black/50">
                  ₹{i.product.price.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  aria-label="Quantity"
                  type="number"
                  min="1"
                  value={i.quantity}
                  onChange={(e) =>
                    setQuantity(i.product._id, Number(e.target.value))
                  }
                  className="w-16 rounded-lg border border-black/15 px-2 py-2"
                />
                <button
                  onClick={() => remove(i.product._id)}
                  className="text-sm text-rust"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between rounded-2xl bg-ink p-6 text-white">
            <span>Subtotal</span>
            <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
          </div>
          <Link
            href="/checkout"
            className="rounded-full bg-rust px-6 py-3 text-center text-sm font-semibold text-white"
          >
            Continue to demo checkout
          </Link>
        </div>
      )}
    </div>
  );
}
