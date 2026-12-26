import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const adminUserId = process.env.SUPABASE_ADMIN_USER_ID;

  if (!user || !adminUserId || user.id !== adminUserId) {
    redirect("/admin/login");
  }

  const { count, error } = await supabase
    .from("products")
    .select("id", { count: "exact", head: true });

  return (
    <main className="min-h-screen bg-[#FFF8FC] px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.3em] text-[#D4A631]">
          Goddess Empire
        </p>

        <h1 className="mt-4 font-heading text-4xl text-[#71304F]">
          Admin Dashboard
        </h1>

        <p className="mt-3 text-[#8B6478]">
          Welcome to your private store administration area.
        </p>

        <div className="mt-10 border border-[#F0D8E6] bg-white p-8 shadow-sm">
          <h2 className="font-heading text-2xl text-[#71304F]">
            Your Jewellery Store
          </h2>

          <p className="mt-4 text-sm text-[#8B6478]">
            Total products in your store
          </p>

          <p className="mt-2 text-4xl font-semibold text-[#D43185]">
            {error ? "—" : count ?? 0}
          </p>
        </div>
      </div>
    </main>
  );
}