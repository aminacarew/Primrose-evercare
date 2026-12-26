import Link from "next/link";
import { notFound } from "next/navigation";

const regions: Record<string, { name: string; countries: string[] }> = {
  africa: {
    name: "Africa",
    countries: [
      "Algeria", "Angola", "Benin", "Botswana", "Burkina Faso",
      "Burundi", "Cabo Verde", "Cameroon", "Central African Republic",
      "Chad", "Comoros", "Democratic Republic of Congo", "Djibouti",
      "Egypt", "Equatorial Guinea", "Eritrea", "Eswatini", "Ethiopia",
      "Ethiopia (Tigray Region)", "Gabon", "Gambia", "Ghana", "Guinea",
      "Ivory Coast", "Kenya", "Lesotho", "Liberia", "Libya", "Madagascar",
      "Malawi", "Mali", "Mauritania", "Mauritius", "Morocco",
      "Mozambique", "Namibia", "Niger", "Nigeria", "Republic of the Congo",
      "Rwanda", "São Tomé and Príncipe", "Senegal", "Seychelles",
      "Sierra Leone", "Somalia", "South Africa", "South Sudan", "Sudan",
      "Tanzania", "Togo", "Tunisia", "Uganda", "Zambia", "Zimbabwe",
    ],
  },

  asia: {
    name: "Asia",
    countries: [
      "Afghanistan", "Armenia", "Azerbaijan", "Bahrain", "Bangladesh",
      "Bhutan", "Brunei", "Cambodia", "China", "Cyprus", "Georgia",
      "India", "Indonesia", "Iran", "Iraq", "Israel", "Japan", "Jordan",
      "Kazakhstan", "Kurdistan", "Kuwait", "Kyrgyzstan", "Laos",
      "Lebanon", "Maldives", "Mongolia", "Myanmar", "Nepal",
      "North Korea", "Oman", "Pakistan", "Palestine", "Philippines",
      "Qatar", "Saudi Arabia", "Singapore", "South Korea", "Sri Lanka",
      "Syria", "Thailand", "Timor-Leste", "Turkey", "United Arab Emirates",
      "Uzbekistan", "Vietnam", "Yemen",
    ],
  },

  caribbean: {
    name: "Caribbean",
    countries: [
      "Antigua and Barbuda", "Aruba", "Bahamas", "Barbados", "Bonaire",
      "British Virgin Islands", "Cayman Islands", "Cuba", "Curaçao",
      "Dominica", "Dominican Republic", "Grenada", "Guadeloupe", "Haiti",
      "Jamaica", "Martinique", "Montserrat", "Puerto Rico",
      "Sint Maarten & Saint-Martin", "St Kitts and Nevis", "St Lucia",
      "St Vincent", "Trinidad and Tobago",
    ],
  },

  europe: {
    name: "Europe",
    countries: [
      "Albania", "Andorra", "Austria", "Belarus", "Belgium",
      "Bosnia and Herzegovina", "Bulgaria", "Croatia", "Czechia",
      "Denmark", "Estonia", "Finland", "France", "Germany", "Greece",
      "Hungary", "Iceland", "Ireland", "Italy", "Kosovo", "Latvia",
      "Liechtenstein", "Lithuania", "Luxembourg", "Malta", "Moldova",
      "Monaco", "Montenegro", "Netherlands", "North Macedonia", "Norway",
      "Poland", "Portugal", "Romania", "Russia", "San Marino", "Serbia",
      "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland",
      "Turkey", "Ukraine", "United Kingdom", "Vatican City",
    ],
  },

  "north-america": {
    name: "North America",
    countries: [
      "Belize", "Canada", "Costa Rica", "El Salvador", "Guatemala",
      "Honduras", "Mexico", "Nicaragua", "Panama", "United States",
    ],
  },

  oceania: {
    name: "Oceania",
    countries: [
      "Australia", "Fiji", "Guam", "Kiribati", "Marshall Islands",
      "Micronesia", "Nauru", "New Zealand", "Palau", "Papua New Guinea",
      "Samoa", "Solomon Islands", "Tonga", "Tuvalu", "Vanuatu",
    ],
  },

  "south-america": {
    name: "South America",
    countries: [
      "Argentina", "Bolivia", "Brazil", "Colombia", "Ecuador", "Guyana",
      "Paraguay", "Peru", "Suriname", "Uruguay", "Venezuela",
    ],
  },
};

const createSlug = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default async function RegionPage({
  params,
}: {
  params: Promise<{ region: string }>;
}) {
  const { region } = await params;
  const selectedRegion = regions[region];

  if (!selectedRegion) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white px-6 py-16">
      <div className="mx-auto max-w-6xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#D4A631]">
          Goddess Globe Collection
        </p>

        <h1 className="font-heading text-4xl font-semibold text-[#D43185] sm:text-5xl">
          {selectedRegion.name}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#71304F]">
          Explore jewellery inspired by the countries, cultures and
          identities of {selectedRegion.name}. Find the places that
          connect you to your heritage and your golden energy.
        </p>

        <div className="mt-14">
          <h2 className="font-heading text-3xl font-semibold text-[#D43185]">
            Explore Countries
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {selectedRegion.countries.map((country) => (
              <Link
                key={country}
                href={`/collections/goddess-globe/${region}/${createSlug(country)}`}
                className="flex min-h-24 items-center justify-center rounded-2xl border border-[#FFC2F8] bg-[#FFF5FC] p-6 font-heading text-xl font-semibold text-[#D43185] transition-all duration-300 hover:bg-[#FFC2F8]"
              >
                {country}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <Link
            href="/collections/goddess-globe"
            className="inline-block rounded-full bg-[#D43185] px-8 py-3 text-white transition hover:bg-[#71304F]"
          >
            Back to Goddess Globe
          </Link>
        </div>
      </div>
    </main>
  );
}
