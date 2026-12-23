import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const productName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <>
      <Navbar />

      <main className="bg-white">
        <section className="mx-auto max-w-7xl px-6 py-16">
          <Link
            href="/shop"
            className="text-sm text-[#D43185] transition hover:text-[#71304F]"
          >
            ← Back to Shop
          </Link>

          <div className="mt-10 grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="flex aspect-square items-center justify-center border border-[#F0D8E6] bg-[#FFF8FC] px-6 text-center">
              <div>
                <p className="font-heading text-4xl text-[#D43185]">
                  Goddess Empire
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#8B6478]">
                  Product photograph coming soon
                </p>
              </div>
            </div>

            <div className="py-8">
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
                Goddess Empire Jewellery
              </p>

              <h1 className="font-heading text-4xl text-[#71304F] md:text-5xl">
                {productName}
              </h1>

              <p className="mt-5 text-lg font-semibold text-[#D43185]">
                Price coming soon
              </p>

              <div className="my-8 border-t border-[#F0D8E6]" />

              <h2 className="font-heading text-2xl text-[#71304F]">
                Product Description
              </h2>

              <p className="mt-4 text-sm leading-8 text-[#8B6478]">
                Discover a beautiful piece from Goddess Empire.
                Full product details, materials and care information
                will be added soon.
              </p>

              <div className="mt-8">
                <p className="text-sm font-semibold text-[#71304F]">
                  Available Options
                </p>

                <p className="mt-2 text-sm text-[#8B6478]">
                  Product options will be available soon.
                </p>
              </div>

              <button
                type="button"
                disabled
                className="mt-8 w-full cursor-not-allowed bg-[#D43185] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white opacity-60"
              >
                Coming Soon
              </button>

              <p className="mt-4 text-center text-xs text-[#8B6478]">
                Online shopping will be available soon.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#FFC2F8] px-6 py-14 text-center">
          <h2 className="font-heading text-3xl text-white">
            Discover More Beautiful Pieces
          </h2>

          <Link
            href="/shop"
            className="mt-7 inline-block border border-[#D43185] bg-[#D43185] px-8 py-3 text-sm font-semibold tracking-wider text-white transition hover:bg-white hover:text-[#D43185]"
          >
            EXPLORE THE SHOP
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
