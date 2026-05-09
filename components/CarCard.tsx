import Link from "next/link";
import Image from "next/image";
import { Car, formatMileage, formatPrice, statusLabel } from "@/lib/cars";

export default function CarCard({ car }: { car: Car }) {
  const sold = car.status === "sold";
  return (
    <Link
      href={`/cars/${car.id}`}
      className="card group block relative"
    >
      <div className="relative aspect-[4/3] bg-ink-700 overflow-hidden">
        <Image
          src={car.images[0]}
          alt={`${car.brand} ${car.model}`}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className={`object-cover transition duration-500 group-hover:scale-105 ${sold ? "grayscale" : ""}`}
        />

        {sold && (
          <>
            <div className="absolute inset-0 bg-black/55" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="rotate-[-12deg] border-4 border-accent-500 text-accent-500 font-extrabold text-3xl tracking-widest px-6 py-1.5 uppercase bg-black/30">
                Sold
              </span>
            </div>
          </>
        )}

        <StatusSticker status={car.status} />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider">
              {car.brand} · {car.year}
            </p>
            <h3 className="font-semibold text-white mt-0.5 leading-tight">
              {car.model}
            </h3>
          </div>
          <p className="text-accent-500 font-bold whitespace-nowrap">
            {formatPrice(car.priceFob)}
          </p>
        </div>
        <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
          <span>{formatMileage(car.mileage)}</span>
          <span className="w-1 h-1 rounded-full bg-slate-600" />
          <span>{car.engine}</span>
          <span className="w-1 h-1 rounded-full bg-slate-600" />
          <span>{car.transmission === "Automatic" ? "AT" : "MT"}</span>
        </div>
      </div>
    </Link>
  );
}

export function StatusSticker({ status }: { status: Car["status"] }) {
  const styles =
    status === "available"
      ? "bg-emerald-500/95 text-white"
      : status === "deposit-locked"
      ? "bg-amber-500/95 text-black"
      : "bg-slate-600/95 text-white";
  return (
    <span
      className={`absolute right-3 bottom-3 z-10 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded ${styles}`}
    >
      {statusLabel(status)}
    </span>
  );
}
