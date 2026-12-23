import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = [
  {
    name: "Bangles",
    description: "Discover beautiful pieces to build your signature stack.",
  },
  {
    name: "Necklaces",
    description: "Find the perfect finishing touch for every look.",
  },
  {
    name: "Bracelets",
    description: "Celebrate your style with beautiful wristwear.",
  },
  {
    name: "Rings",
    description: "Make a statement with pieces you'll love to wear.",
  },
  {
    name: "Earrings",
    description: "Add a little sparkle to your everyday style.",
  },
];

export default function ShopPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        <section className="bg-[#FFC2F8] px-6 py-20 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
            Welcome to Goddess Empire
          </p>

          <h1 className="font-heading text-5xl text-white md:text-6xl">
            Shop Our Jewellery
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white">
            Discover beautiful jewellery to express your individuality,
            celebrate your style and let your inner goddess shine.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
              Find Your Favourite
            </p>

            <h2 className="font-heading text-4xl text-[#71304F] md:text-5xl">
              Shop by Category
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/shop/${category.name.toLowerCase()}`}
                className="border border-[#F0D8E6] bg-[#FFF8FC] px-7 py-12 text-center transition-all duration-300 hover:border-[#D4A631] hover:bg-[#FFF5FA]"
              >
                <h3 className="font-heading text-3xl text-[#71304F]">
                  {category.name}
                </h3>

                <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#8B6478]">
                  {category.description}
                </p>

                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#D43185]">
                  Explore Collection
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-[#FFC2F8] px-6 py-16 text-center">
          <h2 className="font-heading text-4xl text-white">
            Explore the Goddess Globe Collection
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white">
            Discover jewellery inspired by the beauty and cultures
            of the world.
          </p>

          <Link
            href="/collections/goddess-globe"
            className="mt-8 inline-flex border-2 border-[#D43185] bg-[#D43185] px-8 py-4 text-sm font-semibold tracking-[0.16em] text-white transition-all duration-300 hover:bg-white hover:text-[#D43185]"
          >
            EXPLORE THE COLLECTION
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
