import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const products = [
  {
    name: "Everyday Elegance",
    slug: "earrings-everyday-elegance",
    description: "A beautiful addition to your everyday jewellery collection.",
  },
  {
    name: "Timeless Statement",
    slug: "earrings-timeless-statement",
    description: "A standout piece to bring your personal style to life.",
  },
  {
    name: "Classic Charm",
    slug: "earrings-classic-charm",
    description: "A timeless design for every occasion.",
  },
];

export default function EarringsPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="bg-[#FFC2F8] px-6 py-20 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
            Goddess Empire
          </p>

          <h1 className="mb-6 text-5xl font-heading text-white">
            Earrings
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white">
            Discover beautiful earrings designed to make every Goddess feel
            special. From elegant everyday pieces to statement styles,
            something beautiful is coming.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#D4A631]">
              Coming Soon
            </p>

            <h2 className="mb-5 text-3xl font-heading text-[#71304F]">
              Something Beautiful Is Coming
            </h2>

            <p className="mx-auto max-w-2xl leading-relaxed text-[#8B6478]">
              Our earrings collection is being prepared. Please check back
              soon to discover your next favourite pieces.
            </p>

            <p className="mt-8 text-xl font-heading text-[#D43185]">
              Shine Like the Goddess You Are
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/shop/product/${product.slug}`}
                className="group block overflow-hidden rounded-2xl border border-[#F0D8E6] bg-white transition hover:shadow-lg"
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

        <section className="bg-[#FFC2F8] px-6 py-12 text-center">
          <Link
            href="/shop"
            className="mx-3 inline-block rounded-full bg-[#D43185] px-8 py-3 text-white transition hover:bg-[#71304F]"
          >
            Back to Shop
          </Link>

          <Link
            href="/collections/goddess-globe"
            className="mx-3 inline-block rounded-full border border-[#D43185] px-8 py-3 text-[#D43185] transition hover:bg-[#D43185] hover:text-white"
          >
            Explore Goddess Globe
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
