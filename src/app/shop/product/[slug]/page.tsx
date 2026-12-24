"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const [quantity, setQuantity] = useState(1);

  const slugParts = params.slug.split("-");
  const productName = slugParts.slice(1).join(" ");

  const formattedName = productName
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const nameParts = formattedName.split(" ");
  const finalWord = nameParts.pop() ?? formattedName;
  const mainName = nameParts.join(" ");

  return (
    <>
      <Navbar />

      <main className="bg-white">
        <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <Link
            href="/shop"
            className="text-sm text-[#D43185] transition hover:text-[#71304F]"
          >
            ← Back to Shop
          </Link>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-10 md:grid-cols-2 md:gap-12">
            <div className="flex aspect-[4/5] min-h-[420px] w-full items-center justify-center overflow-hidden rounded-3xl border border-[#F0D8E6] bg-[#FFF8FC] px-6 text-center">
              <div>
                <p className="font-heading text-4xl text-[#D43185] md:text-5xl">
                  Goddess Empire
                </p>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#8B6478]">
                  Product photograph coming soon
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center py-8">
              <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
                Goddess Empire Jewellery
              </p>

              <h1 className="flex flex-wrap items-baseline gap-x-4 gap-y-1 leading-none md:flex-nowrap">
                {mainName && (
                  <span className="font-sans text-5xl font-bold tracking-tight text-black md:text-5xl lg:text-6xl">
                    {mainName}
                  </span>
                )}

                <span className="font-callem relative top-2 text-6xl font-semibold lowercase leading-none text-[#FFC2F8] md:top-3 md:text-6xl lg:text-7xl">
                  {finalWord.toLowerCase()}
                </span>
              </h1>

              <p className="mt-6 text-lg font-semibold text-[#D43185]">
                Price coming soon
              </p>

              <div className="my-8 border-t border-[#F0D8E6]" />

              <h2 className="font-heading text-2xl text-black">
                Product Description
              </h2>

              <p className="mt-4 text-sm leading-8 text-black">
                Discover a beautiful piece from Goddess Empire.
                Full product details, materials and care information
                will be added soon.
              </p>

              <div className="mt-8">
                <p className="text-sm font-semibold text-black">
                  Available Options
                </p>

                <p className="mt-2 text-sm text-black">
                  Product options will be available soon.
                </p>
              </div>

              <div className="mt-8">
                <p className="mb-3 text-sm font-semibold text-black">
                  Quantity
                </p>

                <div className="inline-flex items-center border border-[#F0D8E6]">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((current) => Math.max(1, current - 1))
                    }
                    disabled={quantity === 1}
                    aria-label="Decrease quantity"
                    className="px-5 py-3 text-lg text-black transition hover:bg-[#FFF8FC] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    −
                  </button>

                  <span
                    className="min-w-12 text-center text-sm font-semibold text-black"
                    aria-live="polite"
                  >
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQuantity((current) => current + 1)}
                    aria-label="Increase quantity"
                    className="px-5 py-3 text-lg text-black transition hover:bg-[#FFF8FC]"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="button"
                disabled
                className="mt-8 w-full cursor-not-allowed border border-[#F0D8E6] bg-[#FFC2F8] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-black opacity-100"
              >
                Add to Basket — Coming Soon
              </button>

              <p className="mt-4 text-center text-xs text-black">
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
