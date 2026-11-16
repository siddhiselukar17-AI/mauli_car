"use client";
import Link from "next/link";
import { useState } from "react";
import { Search, ShoppingBag, UserRound, Menu, X } from "lucide-react";
import { CartProvider } from "./CartProvider";
export function StoreShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <CartProvider>
      <>
        <header className="sticky top-0 z-20 border-b border-black/10 bg-[#fbfaf8]/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-tight"
            >
              FORGE<span className="text-rust">&</span>FORM
            </Link>
            <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
              <Link href="/catalog">Shop parts</Link>
              <Link href="/catalog?category=Brake+System">Brake system</Link>
              <Link href="/catalog?category=Filters">Filters</Link>
              <Link href="/about">Our standard</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/catalog" aria-label="Search">
                <Search size={19} />
              </Link>
              <Link href="/account" aria-label="Account">
                <UserRound size={19} />
              </Link>
              <Link href="/cart" aria-label="Cart">
                <ShoppingBag size={19} />
              </Link>
              <button
                className="md:hidden"
                onClick={() => setOpen(!open)}
                aria-label="Menu"
                aria-expanded={open}
                aria-controls="mobile-navigation"
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </div>
          {open && (
            <nav id="mobile-navigation" className="grid gap-4 border-t border-black/10 px-5 py-5 text-sm md:hidden">
              <Link href="/catalog" onClick={() => setOpen(false)}>
                Shop parts
              </Link>
              <Link
                href="/catalog?category=Brake+System"
                onClick={() => setOpen(false)}
              >
                Brake system
              </Link>
              <Link
                href="/catalog?category=Filters"
                onClick={() => setOpen(false)}
              >
                Filters
              </Link>
              <Link href="/about" onClick={() => setOpen(false)}>
                Our standard
              </Link>
            </nav>
          )}
        </header>
        <main>{children}</main>
        <footer className="mt-20 border-t border-black/10 bg-ink text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
            <div>
              <div className="font-display text-xl font-bold">
                FORGE<span className="text-[#e1774e]">&</span>FORM
              </div>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">
                Thoughtful automotive essentials for the work between the road
                and the workshop. Demo storefront content for now.
              </p>
            </div>
            <div>
              <p className="mb-4 text-xs uppercase tracking-[.2em] text-white/40">
                Explore
              </p>
              <div className="grid gap-3 text-sm text-white/75">
                <Link href="/catalog">All parts</Link>
                <Link href="/about">Our standard</Link>
                <Link href="/account">Account</Link>
              </div>
            </div>
            <div>
              <p className="mb-4 text-xs uppercase tracking-[.2em] text-white/40">
                Support
              </p>
              <div className="grid gap-3 text-sm text-white/75">
                <span>Support policies coming soon</span>
                <span>Demo checkout only</span>
                <span>hello@forgeform.demo</span>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/40">
            © 2026 Forge & Form · Independent demo catalogue
          </div>
        </footer>
      </>
    </CartProvider>
  );
}
