import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CARS,
  formatMileage,
  formatPrice,
  getCarById,
  statusLabel,
} from "@/lib/cars";
import CarGallery from "@/components/CarGallery";

export function generateStaticParams() {
  return CARS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const car = getCarById(id);
  if (!car) return { title: "Car not found" };
  return {
    title: `${car.brand} ${car.model} (${car.year}) · ChinaMotorExport`,
    description: `${car.brand} ${car.model}, ${car.year}, ${formatMileage(
      car.mileage,
    )}, FOB ${formatPrice(car.priceFob)}.`,
  };
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const car = getCarById(id);
  if (!car) notFound();

  const wa = `https://wa.me/8613800000000?text=${encodeURIComponent(
    `I'm interested in ${car.brand} ${car.model} (ID: ${car.id}), please contact me.`,
  )}`;

  const sold = car.status === "sold";
  const locked = car.status === "deposit-locked";

  const specs: [string, string][] = [
    ["Brand", car.brand],
    ["Model", car.model],
    ["Year", String(car.year)],
    ["Mileage", formatMileage(car.mileage)],
    ["Engine", car.engine],
    ["Transmission", car.transmission],
    ["Color", car.color],
    ["Status", statusLabel(car.status)],
  ];

  return (
    <div className="container-x py-10">
      <nav className="text-sm text-slate-400 mb-6">
        <Link href="/cars" className="hover:text-white">
          Inventory
        </Link>{" "}
        / <span className="text-slate-200">{car.brand} {car.model}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3">
          <CarGallery car={car} />
        </div>

        <div className="lg:col-span-2">
          <p className="text-xs uppercase tracking-wider text-slate-400">
            {car.brand} · {car.year}
          </p>
          <h1 className="text-3xl font-bold text-white mt-1">{car.model}</h1>

          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-accent-500">
              {formatPrice(car.priceFob)}
            </span>
            <span className="text-sm text-slate-400">FOB China port</span>
          </div>

          {locked && (
            <div className="mt-4 rounded-md border border-amber-500/40 bg-amber-500/10 text-amber-300 text-sm px-3 py-2">
              Deposit locked — secondary buyers may join the waiting list.
            </div>
          )}
          {sold && (
            <div className="mt-4 rounded-md border border-slate-500/40 bg-slate-500/10 text-slate-300 text-sm px-3 py-2">
              This car has been sold. Browse similar inventory below.
            </div>
          )}

          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {specs.map(([k, v]) => (
              <div key={k} className="border-b border-ink-700 pb-2">
                <p className="text-slate-400 text-xs">{k}</p>
                <p className="text-slate-100 mt-0.5">{v}</p>
              </div>
            ))}
          </div>

          {car.highlights.length > 0 && (
            <div className="mt-6">
              <p className="text-sm font-semibold text-white mb-2">Highlights</p>
              <ul className="grid grid-cols-2 gap-2 text-sm text-slate-300">
                {car.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="text-accent-500">✓</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className={`btn-primary text-base py-3 ${sold ? "opacity-60 pointer-events-none" : ""}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1s-.7.9-.9 1.1c-.2.2-.3.2-.6.1-1.5-.7-2.4-1.3-3.4-3.1-.3-.5.3-.5.8-1.5.1-.2.1-.4 0-.5-.1-.1-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.2 3.4 5.4 4.7 2 .8 2.8.9 3.8.7.6-.1 1.7-.7 2-1.4.3-.7.3-1.3.2-1.4l-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.4c1.4.8 3.1 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
              </svg>
              {sold ? "Sold — find similar" : "Inquire on WhatsApp"}
            </a>
            <a href="mailto:sales@chinamotorexport.com" className="btn-ghost">
              Email sales team
            </a>
          </div>
        </div>
      </div>

      {/* Description block */}
      <section className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold text-white">About this car</h2>
          <p className="mt-3 text-slate-300 leading-relaxed">
            This {car.year} {car.brand} {car.model} comes from a verified
            domestic-market dealer in China. Our team has performed a 120-point
            inspection covering engine, transmission, electronics and bodywork.
            Full maintenance records are available on request. Export
            paperwork (export certificate, customs declaration, CIQ) is
            included with the FOB price.
          </p>
        </div>
        <aside className="rounded-lg border border-ink-700 bg-ink-800 p-5 h-fit">
          <p className="text-sm font-semibold text-white">FOB price includes</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>✓ Vehicle at China port</li>
            <li>✓ Export licence & customs declaration</li>
            <li>✓ CIQ pre-shipment inspection</li>
            <li>✓ Loading on RoRo / container</li>
          </ul>
          <p className="mt-4 text-xs text-slate-500">
            Ocean freight, destination duties and clearance not included.
          </p>
        </aside>
      </section>
    </div>
  );
}
