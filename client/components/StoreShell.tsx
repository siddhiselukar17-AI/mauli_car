"use client";
import Link from "next/link";
import { useState } from "react";
import { Search, ShoppingBag, UserRound, Menu, X, Mail, MapPin, Phone, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { CartProvider } from "./CartProvider";
export function StoreShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  return (
    <CartProvider>
      <>
        <header className="sticky top-0 z-20 border-b border-line/60 bg-white/55 text-navy backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-tight"
            >
              FORGE<span className="text-rust">&</span>FORM
            </Link>
            <nav className="hidden items-center gap-8 text-sm font-medium text-main md:flex [&>a:hover]:text-rust">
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
            <nav id="mobile-navigation" className="grid gap-4 border-t border-line px-5 py-5 text-sm font-medium md:hidden">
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
        <footer className="mt-20 bg-navy text-white">
          <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 lg:px-8">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.4fr]">
              <div>
                <Link href="/" className="font-display text-2xl font-extrabold tracking-tight text-white">
                  FORGE<span className="text-rust">&</span>FORM
                </Link>
                <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">
                  Thoughtful automotive essentials for the work between the road and the workshop.
                </p>
                <div className="mt-6 flex gap-3">
                  {[
                    { Icon: Facebook, label: "Facebook" },
                    { Icon: Instagram, label: "Instagram" },
                    { Icon: Twitter, label: "Twitter" },
                    { Icon: Youtube, label: "YouTube" },
                  ].map(({ Icon, label }) => (
                    <a key={label} href="#" aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-rust hover:bg-rust hover:text-white">
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-white/45">Shop Parts</p>
                <div className="grid gap-3 text-sm text-white/75 [&>a:hover]:text-rust">
                  <Link href="/catalog">All parts</Link>
                  <Link href="/catalog?category=Brake+System">Brake system</Link>
                  <Link href="/catalog?category=Filters">Filters</Link>
                  <Link href="/catalog?category=Lubricants">Lubricants</Link>
                  <Link href="/catalog?category=Batteries">Batteries</Link>
                </div>
              </div>
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-white/45">Customer Support</p>
                <div className="grid gap-3 text-sm text-white/75 [&>a:hover]:text-rust">
                  <Link href="/account">My account</Link>
                  <Link href="/cart">Cart</Link>
                  <Link href="/account">Order history</Link>
                  <span className="text-white/50">Demo checkout only</span>
                </div>
              </div>
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-white/45">Company</p>
                <div className="grid gap-3 text-sm text-white/75 [&>a:hover]:text-rust">
                  <Link href="/about">About us</Link>
                  <Link href="/about">Our standards</Link>
                </div>
                <div className="mt-6 grid gap-3 text-sm text-white/75">
                  <span className="flex items-center gap-2"><Mail size={15} className="text-rust" />hello@forgeform.demo</span>
                  <span className="flex items-center gap-2"><Phone size={15} className="text-rust" />+91 00000 00000</span>
                  <span className="flex items-center gap-2"><MapPin size={15} className="text-rust" />India (demo address)</span>
                </div>
              </div>
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-white/45">Newsletter</p>
                <p className="text-sm leading-6 text-white/65">Parts news and workshop tips. Demo form, nothing is sent.</p>
                <form onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }} className="mt-4 flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                  <input id="newsletter-email" type="email" required placeholder="you@email.com" className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rust" />
                  <button type="submit" className="rounded-full bg-rust px-5 py-2.5 text-sm font-bold text-white transition hover:bg-rust-dark">Subscribe</button>
                </form>
                {subscribed && <p role="status" className="mt-2 text-xs text-white/70">Thanks, you are on the list (demo).</p>}
              </div>
            </div>
            <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
              <span>© 2026 Forge & Form · Independent demo catalogue</span>
              <span className="flex gap-5">
                <Link href="/about" className="hover:text-rust">Privacy Policy</Link>
                <Link href="/about" className="hover:text-rust">Terms & Conditions</Link>
              </span>
            </div>
          </div>
        </footer>
      </>
    </CartProvider>
  );
}
