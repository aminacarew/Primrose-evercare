import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function EarringsPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="bg-[#FFF5FA] px-6 py-20 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
            Goddess Empire
          </p>

          <h1 className="mb-6 text-5xl font-heading text-[#71304F]">
            Earrings
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#8B6478]">
            Discover beautiful earrings designed to make every Goddess feel
            special. From elegant everyday pieces to statement styles,
            something beautiful is coming.
          </p>
        </section>

        <section className="px-6 py-20 text-center">
          <div className="mx-auto max-w-2xl rounded-2xl border border-[#F0D8E6] bg-[#FFF8FC] px-8 py-16">
            <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#D4A631]">
              Coming Soon
            </p>

            <h2 className="mb-5 text-3xl font-heading text-[#71304F]">
              Something Beautiful Is Coming
            </h2>

            <p className="leading-relaxed text-[#8B6478]">
              Our earrings collection is being prepared. Please check back
              soon to discover your next favourite pieces.
            </p>

            <p className="mt-8 text-xl font-heading text-[#D43185]">
              Shine Like the Goddess You Are
            </p>
          </div>
        </section>

        <section className="bg-[#FFF5FA] px-6 py-12 text-center">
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
