import Link from "next/link";

export const metadata = { title: "Export Process · ChinaMotorExport" };

const STEPS = [
  {
    n: "01",
    t: "Select your car",
    d: "Browse our verified inventory or send us your shopping list. We share photos, video walk-around, full spec sheet and inspection report.",
    i: "🔎",
  },
  {
    n: "02",
    t: "Lock with deposit",
    d: "A 30% refundable deposit reserves the car off-market. We hold it for up to 7 days while you complete your transfer.",
    i: "🔒",
  },
  {
    n: "03",
    t: "Balance payment",
    d: "Pay the balance once the car is at our bonded warehouse. T/T, L/C or Alibaba Trade Assurance are all supported.",
    i: "💳",
  },
  {
    n: "04",
    t: "Export & shipping",
    d: "We file customs declaration, obtain the export certificate, complete CIQ inspection and load the car onto RoRo or container.",
    i: "🚢",
  },
  {
    n: "05",
    t: "Arrival at your port",
    d: "We share the bill of lading and tracking. Our team stays on-call until the container clears your customs.",
    i: "🌍",
  },
];

const FAQ = [
  {
    q: "What is FOB and what does the price include?",
    a: "FOB (Free On Board) means the car is delivered onto the vessel at a Chinese port. Our FOB price covers the vehicle, export licence, customs declaration, CIQ inspection and loading. Ocean freight, destination duties and last-mile clearance are not included.",
  },
  {
    q: "How long does shipping take?",
    a: "From the day we receive full payment, the car is typically loaded within 7–14 days. Sea transit is 25–40 days to East Africa, 30–45 days to West Africa, 18–25 days to the Gulf, and 35–55 days to South America.",
  },
  {
    q: "Can you arrange a third-party inspection?",
    a: "Yes — we coordinate independent SGS or CCIC inspections at your cost. Reports are shared before you release the balance payment.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Bank Telegraphic Transfer (T/T), Letter of Credit (L/C), and Alibaba Trade Assurance for first-time customers. We do not accept crypto or third-party payment platforms.",
  },
  {
    q: "Do you ship to landlocked countries?",
    a: "Yes — through partner forwarders we route to inland destinations via Mombasa, Dar es Salaam, Walvis Bay or Durban with onward trucking.",
  },
  {
    q: "What happens if a car arrives damaged?",
    a: "Every shipment is photographed before loading. Damage during transit is covered by marine insurance, which we strongly recommend buyers add to the freight quote.",
  },
];

export default function ProcessPage() {
  return (
    <div>
      <section className="container-x pt-14 pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold">
          Export process
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          From your shopping list to your port — in five steps.
        </h1>
        <p className="mt-5 text-lg text-slate-300 max-w-3xl leading-relaxed">
          A predictable workflow, with clear documentation at every stage. Most
          deals close within 25 days from deposit to vessel.
        </p>
      </section>

      {/* Steps */}
      <section className="container-x py-10">
        <ol className="relative space-y-6">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-5 items-start rounded-xl border border-ink-700 bg-ink-800 p-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{s.i}</span>
                <span className="text-2xl font-extrabold text-accent-500">
                  {s.n}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{s.t}</h3>
                <p className="mt-2 text-slate-300 leading-relaxed">{s.d}</p>
                {i < STEPS.length - 1 && (
                  <div className="mt-4 hidden md:flex items-center text-xs text-slate-500">
                    <span className="w-8 h-px bg-ink-600 mr-2" />
                    next
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="container-x py-12">
        <h2 className="text-2xl font-semibold text-white">Frequently asked questions</h2>
        <div className="mt-6 divide-y divide-ink-700 border border-ink-700 rounded-lg bg-ink-800">
          {FAQ.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                <span className="font-medium text-white">{f.q}</span>
                <span className="text-accent-500 text-xl transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-slate-300 leading-relaxed text-sm">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container-x pb-16">
        <div className="rounded-2xl border border-ink-700 bg-gradient-to-r from-ink-800 to-ink-700 p-8 lg:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h3 className="text-2xl font-bold text-white">Still have questions?</h3>
            <p className="text-slate-300 mt-2">
              Talk to our export team on WhatsApp — replies within hours.
            </p>
          </div>
          <Link href="/contact" className="btn-primary">
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
