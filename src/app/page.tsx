import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase-server";

const categories = [
  "Bangles",
  "Necklaces",
  "Bracelets",
  "Rings",
  "Earrings",
];

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number | null;
  currency: string;
  images: string[];
};

export default async function Home() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from("products")
    .select("id, name, slug, description, price, currency, images")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(3);

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        {/* Shop by Piece */}
        <section id="shop-by-piece" className="bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
              PRETTY GIRLS WEAR GOLD
            </p>

            <h2 className="flex flex-nowrap items-baseline justify-center gap-x-5 whitespace-nowrap font-heading text-5xl text-[#D43185] md:text-6xl">
              <span>Stack your</span>
              <span className="font-callem font-semibold text-[#FFC2F8]">
                jewels
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-black">
              For the Girls who know their worth and wear it in Gold.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/shop/${category.toLowerCase()}`}
                  className="group relative flex h-48 items-center justify-center overflow-hidden rounded-t-full bg-[#FFC2F8] p-5 transition-colors duration-300 hover:bg-[#FFEAF5]"
                >
                  <h3 className="relative z-10 font-heading text-2xl text-white">
                    {category}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Goddess Globe Collection */}
        <section className="bg-[#FFC2F8] px-6 py-20">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
              FOR EVERY GODDESS GIRL, EVERYWHERE
            </p>

            <h2 className="font-heading text-4xl text-white md:text-5xl">
              The Goddess Globe Collection
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-black">
              Different cultures, different identities, one golden energy. Explore
              jewellery inspired by beauty &amp; Heritage.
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

            {products && products.length > 0 ? (
              <>
                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#8B6478]">
                  Discover beautiful pieces from the Goddess Empire collection.
                </p>

                <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      href={`/shop/product/${product.slug}`}
                      className="group block overflow-hidden border border-[#F0D8E6] bg-white transition hover:shadow-lg"
                    >
                      <div className="flex aspect-square items-center justify-center bg-[#FFF8FC] px-6 text-center">
                        {product.images?.[0] ? (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div>
                            <p className="font-heading text-2xl text-[#D43185]">
                              Goddess Empire
                            </p>
                            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#8B6478]">
                              Product image coming soon
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="px-5 py-6 text-center">
                        <h3 className="font-heading text-2xl text-[#71304F]">
                          {product.name}
                        </h3>

                        {product.description && (
                          <p className="mt-3 text-sm leading-7 text-[#8B6478]">
                            {product.description}
                          </p>
                        )}

                        {product.price !== null && (
                          <p className="mt-5 text-sm font-semibold text-[#D43185]">
                            {new Intl.NumberFormat("en-GB", {
                              style: "currency",
                              currency: product.currency || "GBP",
                            }).format(product.price)}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>
        </section>

        {/* Our Story */}
        <section className="bg-[#FFC2F8] px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
              Welcome to Our World
            </p>

            <h2 className="font-heading text-4xl text-white md:text-5xl">
              Every Goddess Deserves to Shine
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white">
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