
"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-white pt-32 sm:pt-36">
      <div className="relative mx-auto w-full">
        <div className="relative min-h-[520px] w-full sm:min-h-[620px] lg:min-h-[700px]">
          <Image
            src="/IMG_1703.png"
            alt="Goddess Empire jewellery collection"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-black/15" />

          <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
            <div className="max-w-3xl">
              <h1 className="font-heading text-4xl font-semibold leading-tight text-white drop-shadow-lg sm:text-5xl lg:text-7xl">
                Jewellery That Makes You Feel Like a Goddess
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base font-medium text-white drop-shadow-md sm:text-lg">
                Discover your next favourite piece and let your style shine.
              </p>

              <Link
                href="/shop"
                className="mt-8 inline-flex items-center justify-center border-2 border-[#FFC2F8] bg-[#FFC2F8] px-8 py-4 text-sm font-semibold tracking-[0.16em] text-[#D43185] transition-all duration-300 hover:bg-white hover:border-white"
              >
                SHOP THE COLLECTION
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

