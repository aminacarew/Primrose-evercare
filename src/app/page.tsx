import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

const categories = [
  "Bangles",
  "Necklaces",
  "Bracelets",
  "Rings",
  "Earrings",
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        {/* Shop by Piece */}
        <section id="shop-by-piece" className="bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
              Find Your Signature Style
            </p>

            <h2 className="font-heading text-4xl text-[#71304F] md:text-5xl">
              Shop by Piece
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#8B6478]">
              Discover beautiful pieces to express your style and celebrate
              the goddess within.
            </p>
<div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
  {categories.map((category) => (
    <Link
      key={category}
      href={`/shop/${category.toLowerCase()}`}
      className="flex min-h-36 items-center justify-center border border-[#F0D8E6] bg-[#FFF5FA] p-5 transition-all duration-300 hover:border-[#D4A631] hover:bg-[#FFEAF5]"
    >
      <h3 className="font-heading text-2xl text-[#71304F]">
        {category}
      </h3>
    </Link>
  ))}
</div>
              {categories.map((category) => (
                <div
                  key={category}
                  className="flex min-h-36 items-center justify-center border border-[#F0D8E6] bg-[#FFF5FA] p-5 transition-all duration-300 hover:border-[#D4A631] hover:bg-[#FFEAF5]"
                >
                  <h3 className="font-heading text-2xl text-[#71304F]">
                    {category}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Goddess Globe Collection */}
        <section className="bg-[#FFF5FA] px-6 py-20">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
              Jewellery Without Borders
            </p>

            <h2 className="font-heading text-4xl text-[#71304F] md:text-5xl">
              The Goddess Globe Collection
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#8B6478]">
              Celebrate the beauty, culture and inspiration of the world
              through our Goddess Globe Collection. Explore jewellery
              inspired by different regions and their unique stories.
            </p>

            <Link
              href="/collections/goddess-globe"
              className="mt-9 inline-flex border-2 border-[#D43185] bg-[#D43185] px-8 py-4 text-sm font-semibold tracking-[0.16em] text-white transition-all duration-300 hover:bg-white hover:text-[#D43185]"
            >
              EXPLORE THE COLLECTION
            </Link>
          </div>
        </section>

        {/* Best Sellers */}
        <section className="bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
              A Little Something Special
            </p>

            <h2 className="font-heading text-4xl text-[#71304F] md:text-5xl">
              Our Jewellery Collection
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#8B6478]">
              Beautiful pieces are on their way. Keep an eye out for the
              first Goddess Empire collection.
            </p>

            <div className="mx-auto mt-10 max-w-2xl border border-[#F0D8E6] bg-[#FFF8FC] px-6 py-12">
              <p className="font-heading text-3xl text-[#D43185]">
                Something Beautiful Is Coming
              </p>
              <p className="mt-3 text-sm text-[#8B6478]">
                Our first pieces will be revealed here.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="bg-[#FFF5FA] px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
              Welcome to Our World
            </p>

            <h2 className="font-heading text-4xl text-[#71304F] md:text-5xl">
              Every Goddess Deserves to Shine
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#8B6478]">
              Goddess Empire is a celebration of individuality, confidence
              and self-expression. We believe jewellery is more than an
              accessory — it is a way to tell your story, express your
              personality and let your inner goddess shine.
            </p>
          </div>
        </section>

        {/* Social Invitation */}
        <section className="bg-white px-6 py-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
            Join the Goddess Community
          </p>

          <h2 className="font-heading text-4xl text-[#71304F]">
            Follow the Goddess Empire
          </h2>

          <p className="mt-5 text-sm text-[#8B6478]">
            Follow us for inspiration, updates and a little everyday sparkle.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a
              href="https://www.instagram.com/goddessempirex/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#D43185] px-7 py-3 text-sm font-semibold tracking-wider text-[#D43185] transition-colors hover:bg-[#D43185] hover:text-white"
            >
              INSTAGRAM
            </a>

            <a
              href="https://www.tiktok.com/@goddessempirex"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#D43185] px-7 py-3 text-sm font-semibold tracking-wider text-[#D43185] transition-colors hover:bg-[#D43185] hover:text-white"
            >
              TIKTOK
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
