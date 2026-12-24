import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const products = [
  {
    name: "Everyday Elegance",
    slug: "necklaces-everyday-elegance",
    description: "A beautiful addition to your everyday jewellery collection.",
  },
  {
    name: "Timeless Statement",
    slug: "necklaces-timeless-statement",
    description: "A standout piece to bring your personal style to life.",
  },
  {
    name: "Classic Charm",
    slug: "necklaces-classic-charm",
    description: "A timeless design for every occasion.",
  },
];

export default function NecklacesPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        <section className="bg-[#FFC2F8] px-6 py-20 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
            Goddess Empire Jewellery
          </p>

          <h1 className="font-heading text-5xl text-white md:text-6xl">
            Necklaces
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white">
            Discover beautiful necklaces that bring elegance and
            personality to every outfit. From delicate everyday pieces
            to eye-catching statement styles, find something that
            celebrates your inner goddess.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
              A Touch of Elegance
            </p>

            <h2 className="font-heading text-4xl text-[#71304F]">
              The Necklace Collection
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#8B6478]">
              Our beautiful necklace collection is coming soon.
              Check back to discover the pieces we've selected for you.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/shop/product/${product.slug}`}
                className="group block overflow-hidden border border-[#F0D8E6] bg-white transition hover:shadow-lg"
              >
                <div className="flex aspect-square items-center justify-center bg-[#FFF8FC] px-6 text-center">
                  <div>
                    <p className="font-heading text-2xl text-[#D43185]">
                      Goddess Empire
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#8B6478]">
                      Product image coming soon
                    </p>
                  </div>
                </div>

                <div className="px-5 py-6 text-center">
                  <h3 className="font-heading text-2xl text-[#71304F]">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#8B6478]">
                    {product.description}
                  </p>

                  <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-[#D43185]">
                    Coming Soon
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-[#FFC2F8] px-6 py-14 text-center">
          <h2 className="font-heading text-3xl text-white">
            Explore More Jewellery
          </h2>

          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              href="/shop"
              className="border border-[#D43185] px-7 py-3 text-sm font-semibold tracking-wider text-[#D43185] transition-colors hover:bg-[#D43185] hover:text-white"
            >
              BACK TO SHOP
            </Link>

            <Link
              href="/collections/goddess-globe"
              className="border border-[#D43185] bg-[#D43185] px-7 py-3 text-sm font-semibold tracking-wider text-white transition-colors hover:bg-white hover:text-[#D43185]"
            >
              GODDESS GLOBE COLLECTION
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
