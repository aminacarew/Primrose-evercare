import Link from "next/link";

const regions = [
  "Africa",
  "Asia",
  "Caribbean",
  "Europe",
  "North America",
  "Oceania",
  "South America",
];

export default function GoddessGlobePage() {
  return (
    <main className="min-h-screen bg-white px-6 py-16">
      <div className="mx-auto max-w-6xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#D43185]">
          Discover the world in jewellery
        </p>

        <h1 className="font-heading text-4xl font-semibold text-[#D43185] sm:text-5xl">
          Goddess Globe Collection
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#71304F]">
          Celebrate your roots, your culture and your connection to the world.
          Discover our map flag necklaces, inspired by countries and cultures
          across the globe.
        </p>

        <div className="mt-14">
          <h2 className="font-heading text-3xl font-semibold text-[#D43185]">
            Explore by Region
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((region) => (
              <Link
                key={region}
                href={`/collections/goddess-globe/${region
                  .toLowerCase()
                  .replaceAll(" ", "-")}`}
                className="flex min-h-32 items-center justify-center rounded-2xl border border-[#FFC2F8] bg-[#FFF5FC] p-6 font-heading text-2xl font-semibold text-[#D43185] transition-all duration-300 hover:bg-[#FFC2F8]"
              >
                {region}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
