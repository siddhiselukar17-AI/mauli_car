import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck, Wrench, PackageCheck } from "lucide-react";
import { api, Product } from "../lib/api";
import { ProductCard } from "../components/ProductCard";

const cats = [
  {
    name: "Engine Parts",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Brake System",
    image:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Filters",
    image:
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
  },
];
export default async function Home() {
  let products: Product[] = [];
  try {
    products = (await api.products("?limit=4&sort=featured")).products;
  } catch {}
  return (
    <>
      <section className="grain mx-auto grid max-w-7xl gap-8 px-5 pb-16 pt-12 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-24 lg:pt-20">
        <div className="flex flex-col justify-center">
          <p className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[.24em] text-rust">
            <span className="h-px w-8 bg-rust" /> The independent parts counter
          </p>
          <h1 className="max-w-2xl font-display text-5xl font-bold leading-[.98] tracking-[-.04em] sm:text-7xl">
            Better parts.
            <br />
            <span className="text-black/35">Fewer maybes.</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-black/60">
            A considered catalogue of automotive essentials, built around
            clarity. Find what you need, understand what it is, and keep moving.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/catalog"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-rust"
            >
              Explore the catalogue{" "}
              <ArrowUpRight className="ml-2 inline" size={16} />
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-black/15 px-6 py-3 text-sm font-semibold"
            >
              Our standard
            </Link>
          </div>
          <p className="mt-8 text-xs text-black/40">
            Demo catalogue · Product details and policies are intentionally
            marked where unavailable.
          </p>
        </div>
        <div className="relative min-h-[440px] overflow-hidden rounded-[2rem] bg-ink">
          <Image
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=90"
            alt="Classic car on an open road"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <div className="absolute bottom-7 left-7 text-white">
            <p className="text-xs uppercase tracking-[.2em] text-white/60">
              Field note 01
            </p>
            <p className="mt-2 max-w-xs font-display text-2xl font-semibold">
              Keep the machine honest.
            </p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-rust">
              Start somewhere
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Shop by system
            </h2>
          </div>
          <Link
            href="/catalog"
            className="hidden text-sm font-semibold md:block"
          >
            View all parts <ArrowUpRight className="ml-1 inline" size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {cats.map((c) => (
            <Link
              key={c.name}
              href={`/catalog?category=${encodeURIComponent(c.name === 'Accessories' ? 'Automotive Accessories' : c.name)}`}
              className="group relative aspect-[.9] overflow-hidden rounded-2xl bg-ink"
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="25vw"
                className="object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
              <div className="absolute bottom-5 left-5 right-3 font-display text-xl font-semibold text-white">
                {c.name}
                <ArrowUpRight className="ml-2 inline opacity-70" size={17} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-[#eeeae3]">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-rust">
                The edit
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold">
                Featured essentials
              </h2>
              <p className="mt-2 text-sm text-black/50">
                Demo products for exploring the experience.
              </p>
            </div>
            <Link
              href="/catalog"
              className="hidden text-sm font-semibold md:block"
            >
              Browse catalogue{" "}
              <ArrowUpRight className="ml-1 inline" size={15} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.length ? (
              products.map((p) => <ProductCard key={p._id} product={p} />)
            ) : (
              <p className="text-sm text-black/50">
                Connect the API or run the seed script to load demo products.
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-rust">
            Why Forge & Form
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight">
            Useful, clear,
            <br />
            and no louder
            <br />
            than it needs to be.
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <ShieldCheck className="text-rust" />
            <h3 className="mt-5 font-display text-lg font-bold">
              Clear by default
            </h3>
            <p className="mt-2 text-sm leading-6 text-black/55">
              No invented fitment, ratings, warranties, or delivery claims.
            </p>
          </div>
          <div>
            <Wrench className="text-rust" />
            <h3 className="mt-5 font-display text-lg font-bold">
              Workshop-minded
            </h3>
            <p className="mt-2 text-sm leading-6 text-black/55">
              A focused catalogue for the parts that keep a vehicle in motion.
            </p>
          </div>
          <div>
            <PackageCheck className="text-rust" />
            <h3 className="mt-5 font-display text-lg font-bold">
              Ready to extend
            </h3>
            <p className="mt-2 text-sm leading-6 text-black/55">
              Built for a future inventory connection without tying the UI to a
              database.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
