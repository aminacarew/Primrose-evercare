import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-[#EAD5DF] bg-[#FFF8FC] text-[#71304F]">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">

          {/* Brand */}
          <div className="flex flex-col items-start">
            <Link href="/" aria-label="Goddess Empire home">
              <Image
                src="/goddess-empire-logo-transparent.PNG"
                alt="Goddess Empire"
                width={220}
                height={120}
                className="h-auto w-48 object-contain"
              />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#8B6478]">
              A world of beautiful jewels, made to celebrate your
              individuality and your inner goddess.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#D43185]">
              Explore
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-[#D43185]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/goddess-globe"
                  className="transition-colors hover:text-[#D43185]"
                >
                  Goddess Globe Collection
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#D43185]">
              Follow Our World
            </h3>

            <p className="mb-5 text-sm leading-6 text-[#8B6478]">
              Stay connected for jewellery inspiration, new collections
              and all things Goddess Empire.
            </p>

            <div className="flex flex-col gap-4 text-sm">
              <a
                href="https://www.instagram.com/goddessempirex/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-[#D43185]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                Instagram
              </a>

              <a
                href="https://www.tiktok.com/@goddessempirex"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-[#D43185]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M19.6 7.2a5.7 5.7 0 0 1-3.5-1.2v8.1a5.8 5.8 0 1 1-5-5.7v3.1a2.8 2.8 0 1 0 2 2.7V2h3a5.7 5.7 0 0 0 3.5 5.2v0Z" />
                </svg>
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#EAD5DF] pt-7 text-center">
          <p className="text-xs tracking-wide text-[#9A7185]">
            © {new Date().getFullYear()} Goddess Empire. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
