import Link from "next/link";

const specialCountryNames: Record<string, string> = {
  "ethiopia-tigray-region": "Ethiopia (Tigray Region)",
  "sint-maarten-and-saint-martin": "Sint Maarten & Saint-Martin",
  "sao-tome-and-principe": "São Tomé and Príncipe",
  "st-kitts-and-nevis": "St Kitts and Nevis",
  "st-lucia": "St Lucia",
  "st-vincent": "St Vincent",
  "curacao": "Curaçao",
};

const formatName = (value: string) => {
  const smallWords = ["and", "of", "the"];

  return value
    .split("-")
    .map((word, index) => {
      const lowerWord = word.toLowerCase();

      if (index > 0 && smallWords.includes(lowerWord)) {
        return lowerWord;
      }

      return lowerWord.charAt(0).toUpperCase() + lowerWord.slice(1);
    })
    .join(" ");
};

export default async function CountryPage({
  params,
}: {
  params: Promise<{ region: string; country: string }>;
}) {
  const { region, country } = await params;

  const countryName =
    specialCountryNames[country] || formatName(country);

  const regionName = formatName(region);

  return (
    <main className="min-h-screen bg-white px-6 py-16">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
          Goddess Globe Collection
        </p>

        <h1 className="font-heading text-4xl font-semibold text-[#D43185] sm:text-5xl">
          {countryName}
        </h1>

        <p className="mt-4 text-[#71304F]">
          {regionName} Collection
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#71304F]">
          Discover jewellery inspired by the heritage, culture and identity
          of {countryName}. Beautiful pieces are being prepared for our
          Goddess Globe Collection.
        </p>

        <div className="mx-auto mt-14 max-w-2xl rounded-2xl border border-[#FFC2F8] bg-[#FFF5FC] px-8 py-16">
          <p className="font-heading text-3xl text-[#D43185]">
            Something Beautiful Is Coming
          </p>

          <p className="mt-4 text-[#71304F]">
            Our {countryName} jewellery collection is coming soon.
          </p>
        </div>

        <div className="mt-12">
          <Link
            href={`/collections/goddess-globe/${region}`}
            className="inline-block rounded-full bg-[#D43185] px-8 py-3 text-white transition hover:bg-[#71304F]"
          >
            Back to {regionName}
          </Link>
        </div>
      </div>
    </main>
  );
}
