"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("Your email or password is incorrect. Please try again.");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  async function handlePasswordReset() {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Please enter your Gmail address first.");
      return;
    }

    setResetLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: `${window.location.origin}/admin/reset-password`,
      }
    );

    if (error) {
      setError("We couldn't send the reset email. Please try again.");
    } else {
      setMessage("Password reset email sent. Please check your Gmail inbox.");
    }

    setResetLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FFF8FC] px-6 py-12">
      <div className="w-full max-w-md border border-[#F0D8E6] bg-white px-8 py-12 shadow-sm">
        <div className="text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#D4A631]">
            Goddess Empire
          </p>

          <h1 className="font-heading text-4xl text-[#71304F]">
            Welcome Back
          </h1>

          <p className="mt-4 text-sm text-[#8B6478]">
            Sign in to manage your Goddess Empire store.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-10 space-y-6">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[#71304F]"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
              className="w-full border border-[#F0D8E6] px-4 py-3 text-sm outline-none focus:border-[#D43185]"
              placeholder="Enter your admin email"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#71304F]"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              autoComplete="current-password"
              className="w-full border border-[#F0D8E6] px-4 py-3 text-sm outline-none focus:border-[#D43185]"
              placeholder="Enter your password"
            />
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={handlePasswordReset}
              disabled={resetLoading}
              className="text-sm text-[#D43185] underline underline-offset-4 disabled:opacity-60"
            >
              {resetLoading ? "SENDING..." : "Forgot password?"}
            </button>
          </div>

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          {message && (
            <p className="text-sm text-green-700" role="status">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#D43185] px-6 py-4 text-sm font-semibold tracking-[0.16em] text-white transition-colors hover:bg-[#71304F] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "SIGNING IN..." : "SIGN IN"}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-[#8B6478]">
          Private Goddess Empire Administration
        </p>
      </div>
    </main>
  );
}