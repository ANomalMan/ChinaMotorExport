import Link from "next/link";
import { CARS } from "@/lib/cars";
import CarCard from "@/components/CarCard";
import SearchBar from "@/components/SearchBar";

export default function HomePage() {
  const featured = CARS.slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900 to-ink-800" />
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 30%, rgba(230,57,70,0.35), transparent 40%), radial-gradient(circle at 80% 70%, rgba(212,162,76,0.25), transparent 45%)",
            }}
          />
        </div>

        <div className="container-x pt-20 pb-12 lg:pt-28 lg:pb-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold mb-5">
              <span className="w-8 h-px bg-accent-500" /> B2B Used Car Export
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
              Source Quality Used Cars{" "}
              <span className="text-accent-500">Direct from China</span>
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-2xl">
              We connect overseas dealers and importers with licensed Chinese
              sellers. Verified inventory, third-party inspection, full export
              paperwork and door-to-port FOB shipping — handled in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cars" className="btn-primary">
                Browse Inventory →
              </Link>
              <Link href="/process" className="btn-ghost">
                How it works
              </Link>
            </div>
          </div>

          <div className="mt-12 lg:mt-16">
            <SearchBar />
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              ["1,200+", "Cars sourced / yr"],
              ["38", "Countries served"],
              ["180+", "Partner dealers"],
              ["7 days", "Avg. port handover"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-lg border border-ink-700 bg-ink-800/60 p-4">
                <p className="text-2xl font-bold text-white">{n}</p>
                <p className="text-xs text-slate-400 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured cars */}
      <section className="container-x py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white">Featured inventory</h2>
            <p className="text-slate-400 mt-1">
              Hand-picked stock from our verified dealer network.
            </p>
          </div>
          <Link href="/cars" className="hidden sm:inline text-sm text-accent-500 hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((c) => (
            <CarCard key={c.id} car={c} />
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="bg-ink-800/60 border-y border-ink-700">
        <div className="container-x py-16">
          <h2 className="text-3xl font-bold text-white text-center">
            Why importers choose us
          </h2>
          <p className="text-slate-400 text-center mt-2 max-w-2xl mx-auto">
            We are not a marketplace — we are your sourcing arm in China.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                t: "Verified inventory",
                d: "Every car is physically inspected by our team and a third-party inspector before listing.",
                i: "🔍",
              },
              {
                t: "Direct dealer pricing",
                d: "Buy at the same level as domestic Chinese dealers, no marketplace markup.",
                i: "💼",
              },
              {
                t: "Export paperwork",
                d: "Customs declaration, export certificate, CIQ — fully handled in-house.",
                i: "📑",
              },
              {
                t: "FOB to your port",
                d: "RoRo or container shipping from Tianjin, Shanghai, Guangzhou to your port.",
                i: "🚢",
              },
            ].map((f) => (
              <div
                key={f.t}
                className="rounded-lg border border-ink-700 bg-ink-900 p-6"
              >
                <div className="text-3xl">{f.i}</div>
                <h3 className="mt-3 font-semibold text-white">{f.t}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-16">
        <div className="rounded-2xl border border-ink-700 bg-gradient-to-r from-ink-800 to-ink-700 p-8 lg:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white">
              Have a specific car in mind?
            </h3>
            <p className="text-slate-300 mt-2">
              Send us your shopping list — we&apos;ll come back with options within 24h.
            </p>
          </div>
          <a
            href="https://wa.me/8613800000000?text=I%27d%20like%20to%20source%20a%20used%20car%20from%20China."
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Talk on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
