import Link from "next/link";

export const metadata = { title: "About · ChinaMotorExport" };

export default function AboutPage() {
  return (
    <div className="container-x py-14">
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold">
          About us
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          A sourcing arm for overseas car importers.
        </h1>
        <p className="mt-5 text-lg text-slate-300 leading-relaxed">
          ChinaMotorExport works directly with licensed Chinese used-car dealers
          to give overseas buyers transparent prices, verified vehicles and
          fully-handled paperwork. We are not a marketplace — we are a buying
          desk for serious importers.
        </p>
      </header>

      {/* Stats */}
      <section className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ["180+", "Partner dealers"],
          ["38", "Countries served"],
          ["1,200+", "Cars exported / yr"],
          ["7 yrs", "In the export business"],
        ].map(([n, l]) => (
          <div key={l} className="rounded-lg border border-ink-700 bg-ink-800 p-5">
            <p className="text-3xl font-bold text-white">{n}</p>
            <p className="text-xs text-slate-400 mt-1">{l}</p>
          </div>
        ))}
      </section>

      {/* Credentials */}
      <section className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-semibold text-white">Export credentials</h2>
          <ul className="mt-5 space-y-4 text-slate-300">
            {[
              ["Customs Export Licence", "Registered with the General Administration of Customs of China for used vehicle export."],
              ["AEO Authorized Operator", "Streamlined customs processing and lower inspection rates."],
              ["CCIC Inspection Partner", "Pre-shipment inspections issued by China Certification & Inspection Group."],
              ["Bonded warehouse access", "Inventory staging at Tianjin, Shanghai and Guangzhou ports."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <span className="mt-1 inline-flex w-6 h-6 shrink-0 items-center justify-center rounded-full bg-accent-500 text-white text-xs font-bold">
                  ✓
                </span>
                <div>
                  <p className="font-medium text-white">{t}</p>
                  <p className="text-sm text-slate-400 mt-0.5">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-ink-700 bg-ink-800 p-6">
          <h2 className="text-2xl font-semibold text-white">Markets we serve</h2>
          <p className="mt-2 text-slate-400 text-sm">
            We have shipped to 38 countries. Our strongest channels:
          </p>
          <div className="mt-5 space-y-4">
            {[
              ["Africa", "Kenya, Tanzania, Uganda, Nigeria, Ghana, Mozambique", 45],
              ["Middle East", "UAE, Saudi Arabia, Iraq, Jordan, Yemen", 30],
              ["South America", "Bolivia, Chile, Peru, Paraguay", 18],
              ["South-East Asia", "Myanmar, Cambodia, Sri Lanka", 7],
            ].map(([region, places, pct]) => (
              <div key={region as string}>
                <div className="flex justify-between text-sm">
                  <span className="text-white font-medium">{region}</span>
                  <span className="text-slate-400">{pct}% of volume</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{places}</p>
                <div className="mt-2 h-1.5 rounded-full bg-ink-700 overflow-hidden">
                  <div
                    className="h-full bg-accent-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="mt-16">
        <h2 className="text-2xl font-semibold text-white">Why buyers trust us</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              t: "Escrow-friendly payments",
              d: "TT, LC and Alibaba Trade Assurance accepted. Deposits held until export documents are issued.",
            },
            {
              t: "Independent inspection",
              d: "Pay extra for a third-party SGS or CCIC inspection report — we coordinate it before payment.",
            },
            {
              t: "On-the-ground team",
              d: "Bilingual staff in Guangzhou, Tianjin and Shanghai handle viewings, photos and shipment supervision.",
            },
          ].map((b) => (
            <div key={b.t} className="rounded-lg border border-ink-700 bg-ink-800 p-6">
              <h3 className="font-semibold text-white">{b.t}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-2xl border border-ink-700 bg-gradient-to-r from-ink-800 to-ink-700 p-8 lg:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <h3 className="text-2xl font-bold text-white">Ready to start sourcing?</h3>
          <p className="text-slate-300 mt-2">
            Tell us your shopping list, target market and budget — we&apos;ll respond within 24h.
          </p>
        </div>
        <Link href="/contact" className="btn-primary">
          Contact us →
        </Link>
      </section>
    </div>
  );
}
