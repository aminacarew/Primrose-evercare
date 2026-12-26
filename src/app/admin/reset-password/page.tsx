"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function AdminResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleUpdatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Your password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setError(
        "Your reset link may have expired. Please request a new password reset."
      );
      setLoading(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FFF8FC] px-6 py-12">
      <div className="w-full max-w-md border border-[#F0D8E6] bg-white px-8 py-12 shadow-sm">
        <div className="text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
            Goddess Empire
          </p>

          <h1 className="font-heading text-4xl text-[#71304F]">
            Create New Password
          </h1>

          <p className="mt-4 text-sm text-[#8B6478]">
            Choose a new password for your admin account.
          </p>
        </div>

        <form onSubmit={handleUpdatePassword} className="mt-10 space-y-6">
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#71304F]"
            >
              New Password
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
              className="w-full border border-[#F0D8E6] px-4 py-3 text-sm outline-none focus:border-[#D43185]"
              placeholder="At least 8 characters"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-medium text-[#71304F]"
            >
              Confirm New Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
              className="w-full border border-[#F0D8E6] px-4 py-3 text-sm outline-none focus:border-[#D43185]"
              placeholder="Enter your new password again"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#D43185] px-6 py-4 text-sm font-semibold tracking-[0.16em] text-white transition-colors hover:bg-[#71304F] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "SAVING..." : "SAVE NEW PASSWORD"}
          </button>
        </form>
      </div>
    </main>
  );
}