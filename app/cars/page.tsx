import { CARS } from "@/lib/cars";
import CarCard from "@/components/CarCard";
import SearchBar from "@/components/SearchBar";

export const metadata = { title: "Inventory · ChinaMotorExport" };

type SP = Promise<{
  brand?: string;
  model?: string;
  price?: string;
  mileage?: string;
  page?: string;
}>;

const PAGE_SIZE = 9;

export default async function CarsPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;

  let list = CARS;
  if (sp.brand) list = list.filter((c) => c.brand === sp.brand);
  if (sp.model)
    list = list.filter((c) =>
      c.model.toLowerCase().includes(sp.model!.toLowerCase()),
    );
  if (sp.price) list = list.filter((c) => c.priceFob <= Number(sp.price));
  if (sp.mileage) list = list.filter((c) => c.mileage <= Number(sp.mileage));

  const page = Math.max(1, Number(sp.page || "1"));
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const paged = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const buildHref = (p: number) => {
    const q = new URLSearchParams();
    if (sp.brand) q.set("brand", sp.brand);
    if (sp.model) q.set("model", sp.model);
    if (sp.price) q.set("price", sp.price);
    if (sp.mileage) q.set("mileage", sp.mileage);
    q.set("page", String(p));
    return `/cars?${q.toString()}`;
  };

  return (
    <div className="container-x py-12">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white">Inventory</h1>
        <p className="text-slate-400 mt-1">
          {list.length} cars matching — verified, ready for export.
        </p>
      </header>

      <SearchBar compact />

      {paged.length === 0 ? (
        <div className="mt-12 text-center text-slate-400 border border-dashed border-ink-700 rounded-lg p-12">
          No cars match your filters. Try widening your search.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paged.map((c) => (
            <CarCard key={c.id} car={c} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="mt-10 flex justify-center items-center gap-2">
          {Array.from({ length: totalPages }).map((_, i) => {
            const p = i + 1;
            const active = p === page;
            return (
              <a
                key={p}
                href={buildHref(p)}
                className={`w-10 h-10 inline-flex items-center justify-center rounded-md text-sm border ${
                  active
                    ? "bg-accent-500 border-accent-500 text-white"
                    : "border-ink-700 text-slate-300 hover:border-ink-500"
                }`}
              >
                {p}
              </a>
            );
          })}
        </nav>
      )}
    </div>
  );
}
