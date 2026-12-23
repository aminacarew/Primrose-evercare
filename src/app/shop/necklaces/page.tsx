import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NecklacesPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        <section className="bg-[#FFF5FA] px-6 py-20 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
            Goddess Empire Jewellery
          </p>

          <h1 className="font-heading text-5xl text-[#71304F] md:text-6xl">
            Necklaces
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#8B6478]">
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

            <div className="mx-auto mt-10 max-w-2xl border border-[#F0D8E6] bg-[#FFF8FC] px-6 py-16">
              <p className="font-heading text-3xl text-[#D43185]">
                Something Beautiful Is Coming
              </p>

              <p className="mt-4 text-sm text-[#8B6478]">
                Our necklaces will be revealed here soon.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#FFF5FA] px-6 py-14 text-center">
          <h2 className="font-heading text-3xl text-[#71304F]">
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
