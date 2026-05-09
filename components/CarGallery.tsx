"use client";

import Image from "next/image";
import { useState } from "react";
import { StatusSticker } from "@/components/CarCard";
import type { Car } from "@/lib/cars";

export default function CarGallery({ car }: { car: Car }) {
  const [idx, setIdx] = useState(0);
  const sold = car.status === "sold";
  const main = car.images[idx] ?? car.images[0];

  return (
    <div>
      <div className="relative aspect-[4/3] bg-ink-700 rounded-lg overflow-hidden">
        <Image
          src={main}
          alt={`${car.brand} ${car.model}`}
          fill
          sizes="(min-width:1024px) 60vw, 100vw"
          className={`object-cover ${sold ? "grayscale" : ""}`}
          priority
        />
        {sold && (
          <>
            <div className="absolute inset-0 bg-black/55" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="rotate-[-12deg] border-4 border-accent-500 text-accent-500 font-extrabold text-5xl tracking-widest px-8 py-2 uppercase bg-black/30">
                Sold
              </span>
            </div>
          </>
        )}
        <StatusSticker status={car.status} />
      </div>

      {car.images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {car.images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setIdx(i)}
              className={`relative aspect-[4/3] rounded-md overflow-hidden border-2 ${
                idx === i ? "border-accent-500" : "border-ink-700"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="20vw"
                className={`object-cover ${sold ? "grayscale" : ""}`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
