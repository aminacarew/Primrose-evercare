import Link from "next/link";

const countries = [
  "Albania",
  "Andorra",
  "Austria",
  "Belarus",
  "Belgium",
  "Bosnia and Herzegovina",
  "Bulgaria",
  "Croatia",
  "Czechia",
  "Denmark",
  "Estonia",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hungary",
  "Iceland",
  "Ireland",
  "Italy",
  "Kosovo",
  "Latvia",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Malta",
  "Moldova",
  "Monaco",
  "Montenegro",
  "Netherlands",
  "North Macedonia",
  "Poland",
  "Portugal",
  "Romania",
  "Russia",
  "San Marino",
  "Serbia",
  "Slovakia",
  "Slovenia",
  "Spain",
  "Sweden",
  "Switzerland",
  "Turkey",
  "Ukraine",
  "United Kingdom",
  "Vatican City",
];

const createSlug = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function EuropePage() {
  return (
    <main className="min-h-screen bg-white px-6 py-16">
      <div className="mx-auto max-w-6xl text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
          Goddess Globe Collection
        </p>

        <h1 className="font-heading text-4xl font-semibold text-[#D43185] sm:text-5xl">
          Europe
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-[#71304F]">
          Explore our selected European countries and discover jewellery
          inspired by their heritage, culture and beauty.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <Link
              key={country}
              href={`/collections/goddess-globe/europe/${createSlug(country)}`}
              className="rounded-2xl border border-[#FFC2F8] bg-[#FFF5FC] px-6 py-8 text-center font-heading text-2xl text-[#D43185] shadow-sm transition hover:-translate-y-1 hover:bg-[#FFE6F7] hover:shadow-md"
            >
              {country}
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/collections/goddess-globe"
            className="inline-block rounded-full bg-[#D43185] px-8 py-3 text-white transition hover:bg-[#71304F]"
          >
            Back to All Regions
          </Link>
        </div>
      </div>
    </main>
  );
}
