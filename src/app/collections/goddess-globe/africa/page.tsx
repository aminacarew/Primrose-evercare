import Link from "next/link";

const countries = [
  "Algeria",
  "Angola",
  "Benin",
  "Botswana",
  "Burkina Faso",
  "Burundi",
  "Cabo Verde",
  "Cameroon",
  "Central African Republic",
  "Chad",
  "Comoros",
  "Democratic Republic of Congo",
  "Djibouti",
  "Egypt",
  "Equatorial Guinea",
  "Eritrea",
  "Eswatini",
  "Ethiopia",
  "Ethiopia (Tigray Region)",
  "Gabon",
  "Gambia",
  "Ghana",
  "Guinea",
  "Ivory Coast",
  "Kenya",
  "Lesotho",
  "Liberia",
  "Libya",
  "Madagascar",
  "Malawi",
  "Mali",
  "Mauritania",
  "Mauritius",
  "Morocco",
  "Mozambique",
  "Namibia",
  "Niger",
  "Nigeria",
  "Republic of the Congo",
  "Rwanda",
  "São Tomé and Príncipe",
  "Senegal",
  "Seychelles",
  "Sierra Leone",
  "Somalia",
  "South Africa",
  "South Sudan",
  "Sudan",
  "Tanzania",
  "Togo",
  "Tunisia",
  "Uganda",
  "Zambia",
  "Zimbabwe",
];

const createSlug = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function AfricaPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-16">
      <div className="mx-auto max-w-6xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#D43185]">
          Goddess Globe Collection
        </p>

        <h1 className="font-heading text-4xl font-semibold text-[#D43185] sm:text-5xl">
          Africa Collection
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#71304F]">
          Celebrate African heritage, culture and identity with our Goddess
          Globe map flag necklace collection.
        </p>

        <h2 className="mt-14 font-heading text-3xl font-semibold text-[#D43185]">
          Explore by Country
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <Link
              key={country}
              href={`/collections/goddess-globe/africa/${createSlug(country)}`}
              className="flex min-h-32 items-center justify-center rounded-2xl border border-[#FFC2F8] bg-[#FFF5FC] p-6 font-heading text-2xl font-semibold text-[#D43185] transition-all duration-300 hover:bg-[#FFC2F8]"
            >
              {country}
            </Link>
          ))}
        </div>

        <div className="mt-16">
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
