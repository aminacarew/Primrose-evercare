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

          {/* Soft pink tint over the original silk background */}
          <div className="absolute inset-0 bg-[#FFC2F8]/60" />

          <div className="absolute inset-0 bg-black/10" />

          <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
            <div className="max-w-3xl">
              <h1 className="whitespace-nowrap font-heading text-3xl font-semibold leading-tight text-[#FFC2F8] drop-shadow-lg sm:text-5xl lg:text-7xl">
                Goddess Girl Goddess Jewels
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base font-medium text-[#D4A631] drop-shadow-md sm:text-lg">
                Build your Stack, Exclusive Jewel Pieces
              </p>

              <Link
                href="/collections/goddess-globe"
                className="mt-8 inline-flex items-center justify-center border-2 border-[#FFC2F8] bg-[#FFC2F8] px-8 py-4 text-sm font-semibold tracking-[0.16em] text-[#D43185] transition-all duration-300 hover:border-white hover:bg-white"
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
