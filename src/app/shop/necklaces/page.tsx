import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase-server";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number | null;
  currency: string;
  images: string[];
};

export default async function NecklacesPage() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from("products")
    .select("id, name, slug, description, price, currency, images")
    .eq("category", "necklaces")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  return (
    <>
      <Navbar />

      <main className="bg-white">
        <section className="bg-[#FFC2F8] px-6 py-20 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
            Goddess Empire Jewellery
          </p>

          <h1 className="font-heading text-5xl text-white md:text-6xl">
            Necklaces
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white">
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
          </div>

          {products && products.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product: Product) => (
                <Link
                  key={product.id}
                  href={`/shop/product/${product.slug}`}
                  className="group block overflow-hidden border border-[#F0D8E6] bg-white transition hover:shadow-lg"
                >
                  <div className="flex aspect-square items-center justify-center overflow-hidden bg-[#FFF8FC]">
                    {product.images?.[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="px-6 text-center">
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

                    <p className="mt-3 text-sm leading-7 text-[#8B6478]">
                      {product.description}
                    </p>

                    <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-[#D43185]">
                      {product.price !== null
                        ? new Intl.NumberFormat("en-GB", {
                            style: "currency",
                            currency: product.currency || "GBP",
                          }).format(product.price)
                        : "Price coming soon"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-12 py-12 text-center">
              <p className="font-heading text-2xl text-[#71304F]">
                Beautiful Pieces Are Coming
              </p>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#8B6478]">
                Our necklace collection is being prepared. Please check
                back soon for something beautiful.
              </p>
            </div>
          )}
        </section>

        <section className="bg-[#FFC2F8] px-6 py-14 text-center">
          <h2 className="font-heading text-3xl text-white">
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