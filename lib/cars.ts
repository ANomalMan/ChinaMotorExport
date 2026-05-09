export type CarStatus = "available" | "deposit-locked" | "sold";

export type Car = {
  id: string;
  brand: string;
  model: string;
  year: number;
  mileage: number;
  engine: string;
  transmission: "Automatic" | "Manual";
  color: string;
  priceFob: number;
  status: CarStatus;
  images: string[];
  highlights: string[];
};

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const CARS: Car[] = [
  {
    id: "tc-001",
    brand: "Toyota",
    model: "Camry 2.5L Hybrid",
    year: 2021,
    mileage: 48000,
    engine: "2.5L Hybrid",
    transmission: "Automatic",
    color: "Pearl White",
    priceFob: 15800,
    status: "available",
    images: [
      u("photo-1549317661-bd32c8ce0db2"),
      u("photo-1494976388531-d1058494cdd8"),
      u("photo-1503376780353-7e6692767b70"),
    ],
    highlights: ["One-owner", "Full service history", "Sunroof", "Leather seats"],
  },
  {
    id: "hd-002",
    brand: "Honda",
    model: "Accord 1.5T Sport",
    year: 2020,
    mileage: 62000,
    engine: "1.5L Turbo",
    transmission: "Automatic",
    color: "Crystal Black",
    priceFob: 13200,
    status: "available",
    images: [
      u("photo-1606664515524-ed2f786a0bd6"),
      u("photo-1542362567-b07e54358753"),
    ],
    highlights: ["Honda Sensing", "Apple CarPlay", "Sport rims"],
  },
  {
    id: "vw-003",
    brand: "Volkswagen",
    model: "Passat 380TSI",
    year: 2019,
    mileage: 89000,
    engine: "2.0L TSI",
    transmission: "Automatic",
    color: "Reflex Silver",
    priceFob: 11500,
    status: "deposit-locked",
    images: [
      u("photo-1547038577-da80abbc4f19"),
      u("photo-1502877338535-766e1452684a"),
    ],
    highlights: ["DSG gearbox", "Pano roof", "Dynaudio sound"],
  },
  {
    id: "ns-004",
    brand: "Nissan",
    model: "X-Trail 2.5L 4WD",
    year: 2020,
    mileage: 71000,
    engine: "2.5L",
    transmission: "Automatic",
    color: "Gun Metallic",
    priceFob: 14200,
    status: "available",
    images: [
      u("photo-1606611013016-969c19ba27bb"),
      u("photo-1533473359331-0135ef1b58bf"),
    ],
    highlights: ["AWD", "7 seats", "360 camera"],
  },
  {
    id: "mb-005",
    brand: "Mercedes-Benz",
    model: "C260 L AMG Line",
    year: 2019,
    mileage: 58000,
    engine: "1.5L Turbo + EQ Boost",
    transmission: "Automatic",
    color: "Obsidian Black",
    priceFob: 23800,
    status: "deposit-locked",
    images: [
      u("photo-1606664515524-ed2f786a0bd6"),
      u("photo-1503376780353-7e6692767b70"),
    ],
    highlights: ["AMG Line", "Burmester audio", "MBUX"],
  },
  {
    id: "tc-006",
    brand: "Toyota",
    model: "RAV4 2.0L 4WD",
    year: 2021,
    mileage: 39000,
    engine: "2.0L",
    transmission: "Automatic",
    color: "Magnetic Gray",
    priceFob: 17900,
    status: "available",
    images: [
      u("photo-1503376780353-7e6692767b70"),
      u("photo-1494976388531-d1058494cdd8"),
    ],
    highlights: ["Toyota Safety Sense", "AWD", "JBL audio"],
  },
  {
    id: "hd-007",
    brand: "Honda",
    model: "CR-V 1.5T Hybrid",
    year: 2020,
    mileage: 64000,
    engine: "1.5L Turbo Hybrid",
    transmission: "Automatic",
    color: "Lunar Silver",
    priceFob: 16500,
    status: "available",
    images: [
      u("photo-1568844293986-8d0400bd4745"),
      u("photo-1542282088-fe8426682b8f"),
    ],
    highlights: ["Hybrid", "Honda Sensing", "Power tailgate"],
  },
  {
    id: "vw-008",
    brand: "Volkswagen",
    model: "Tiguan L 380TSI",
    year: 2019,
    mileage: 95000,
    engine: "2.0L TSI",
    transmission: "Automatic",
    color: "Pure White",
    priceFob: 12800,
    status: "sold",
    images: [
      u("photo-1494976388531-d1058494cdd8"),
      u("photo-1502877338535-766e1452684a"),
    ],
    highlights: ["7 seats", "4MOTION AWD", "Pano roof"],
  },
  {
    id: "ns-009",
    brand: "Nissan",
    model: "Sylphy 1.6L XL",
    year: 2020,
    mileage: 78000,
    engine: "1.6L",
    transmission: "Automatic",
    color: "Brilliant Silver",
    priceFob: 8500,
    status: "deposit-locked",
    images: [
      u("photo-1542362567-b07e54358753"),
      u("photo-1503376780353-7e6692767b70"),
    ],
    highlights: ["Fuel-efficient", "Spacious cabin", "Reverse camera"],
  },
  {
    id: "mb-010",
    brand: "Mercedes-Benz",
    model: "GLC 260 L 4MATIC",
    year: 2020,
    mileage: 67000,
    engine: "2.0L Turbo",
    transmission: "Automatic",
    color: "Polar White",
    priceFob: 24500,
    status: "available",
    images: [
      u("photo-1503376780353-7e6692767b70"),
      u("photo-1606611013016-969c19ba27bb"),
    ],
    highlights: ["4MATIC AWD", "Burmester", "Head-up display"],
  },
  {
    id: "tc-011",
    brand: "Toyota",
    model: "Corolla 1.2T",
    year: 2019,
    mileage: 112000,
    engine: "1.2L Turbo",
    transmission: "Automatic",
    color: "Celestite Gray",
    priceFob: 9200,
    status: "deposit-locked",
    images: [
      u("photo-1606664515524-ed2f786a0bd6"),
      u("photo-1494976388531-d1058494cdd8"),
    ],
    highlights: ["TSS 2.0", "LED headlights", "Smart entry"],
  },
  {
    id: "hd-012",
    brand: "Honda",
    model: "Civic 1.5T",
    year: 2018,
    mileage: 145000,
    engine: "1.5L Turbo",
    transmission: "Automatic",
    color: "Modern Steel",
    priceFob: 8200,
    status: "sold",
    images: [
      u("photo-1542362567-b07e54358753"),
      u("photo-1568844293986-8d0400bd4745"),
    ],
    highlights: ["Sport mode", "Sunroof", "Leather"],
  },
];

export const BRANDS = ["Toyota", "Honda", "Volkswagen", "Nissan", "Mercedes-Benz"];

export function getCarById(id: string) {
  return CARS.find((c) => c.id === id);
}

export function statusLabel(s: CarStatus) {
  if (s === "available") return "Available";
  if (s === "deposit-locked") return "Deposit Locked";
  return "Sold";
}

export function formatPrice(n: number) {
  return "$" + n.toLocaleString("en-US");
}

export function formatMileage(n: number) {
  return n.toLocaleString("en-US") + " km";
}
