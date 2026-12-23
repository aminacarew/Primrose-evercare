import Link from "next/link";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const productName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <main className="min-h-screen bg-white px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/shop"
          className="text-sm text-[#71304F] transition hover:text-[#D43185]"
        >
          ← Back to Shop
        </Link>

        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Product Gallery */}
          <div>
            <div className="flex aspect-square items-center justify-center rounded-2xl border border-[#FFC2F8] bg-[#FFF5FC] p-8">
              <div className="text-center">
                <p className="font-heading text-3xl text-[#D43185]">
                  Goddess Empire
                </p>
                <p className="mt-3 text-sm text-[#71304F]">
                  Product photography coming soon
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex aspect-square items-center justify-center rounded-xl border border-[#FFC2F8] bg-[#FFF5FC] text-xs text-[#71304F]"
                >
                  Photo {item}
                </div>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#D4A631]">
              Goddess Empire Collection
            </p>

            <h1 className="mt-4 font-heading text-4xl font-semibold text-[#D43185] sm:text-5xl">
              {productName}
            </h1>

            <p className="mt-5 text-lg text-[#71304F]">
              Price coming soon
            </p>

            <div className="mt-8 border-t border-[#FFC2F8] pt-6">
              <h2 className="font-heading text-2xl text-[#D43185]">
                Product Details
              </h2>

              <p className="mt-3 leading-8 text-[#71304F]">
                Product description and details will be added here.
                Discover beautiful jewellery from Goddess Empire.
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-full bg-[#D43185] px-8 py-4 font-medium text-white opacity-60"
              >
                Coming Soon
              </button>

              <p className="mt-3 text-center text-xs text-[#71304F]">
                Shopping will be available soon.
              </p>
            </div>

            <div className="mt-8 border-t border-[#FFC2F8] pt-6">
              <p className="text-sm leading-7 text-[#71304F]">
                Beautifully selected jewellery, brought to you by Goddess
                Empire.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
