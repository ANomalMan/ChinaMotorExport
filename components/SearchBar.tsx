"use client";

import { BRANDS } from "@/lib/cars";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");
  const [mileage, setMileage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (brand) q.set("brand", brand);
    if (model) q.set("model", model);
    if (price) q.set("price", price);
    if (mileage) q.set("mileage", mileage);
    router.push(`/cars${q.toString() ? `?${q}` : ""}`);
  };

  return (
    <form
      onSubmit={submit}
      className={`bg-ink-800/80 backdrop-blur border border-ink-700 rounded-xl p-3 sm:p-4 grid grid-cols-2 lg:grid-cols-5 gap-3 ${compact ? "" : "shadow-2xl"}`}
    >
      <div>
        <label className="block text-[11px] text-slate-400 mb-1">Brand</label>
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="input-dark"
        >
          <option value="">All brands</option>
          {BRANDS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-[11px] text-slate-400 mb-1">Model</label>
        <input
          value={model}
          onChange={(e) => setModel(e.target.value)}
          placeholder="e.g. Camry"
          className="input-dark"
        />
      </div>
      <div>
        <label className="block text-[11px] text-slate-400 mb-1">Max price</label>
        <select
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="input-dark"
        >
          <option value="">Any</option>
          <option value="10000">≤ $10,000</option>
          <option value="15000">≤ $15,000</option>
          <option value="20000">≤ $20,000</option>
          <option value="25000">≤ $25,000</option>
        </select>
      </div>
      <div>
        <label className="block text-[11px] text-slate-400 mb-1">Max mileage</label>
        <select
          value={mileage}
          onChange={(e) => setMileage(e.target.value)}
          className="input-dark"
        >
          <option value="">Any</option>
          <option value="50000">≤ 50,000 km</option>
          <option value="80000">≤ 80,000 km</option>
          <option value="120000">≤ 120,000 km</option>
        </select>
      </div>
      <div className="col-span-2 lg:col-span-1 flex items-end">
        <button type="submit" className="btn-primary w-full">
          Search
        </button>
      </div>
    </form>
  );
}
