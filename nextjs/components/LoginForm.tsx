"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, LogIn } from "lucide-react";

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push("/");
        router.refresh();
      } else {
        alert(data.message);
      }
    } catch {
      alert("Gagal terhubung ke server");
    }
  }

  return (
    <div className="card w-full max-w-md bg-base-100 border border-base-300 rounded-3xl">
      <div className="card-body p-8 md:p-10">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold">Sign In</h1>

          <p className="mt-2 text-sm text-base-content/60">
            Selamat datang kembali di GarudaPost.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email</legend>

            <label className="input w-full rounded-2xl h-12">
              <Mail size={18} className="opacity-50" />

              <input
                id="email"
                type="email"
                placeholder="Masukkan email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                aria-label="Email"
                required
              />
            </label>
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Password</legend>

            <label className="input w-full rounded-2xl h-12">
              <Lock size={18} className="opacity-50" />

              <input
                id="password"
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                aria-label="Password"
                required
              />
            </label>
          </fieldset>

          <button
            type="submit"
            className="btn btn-error w-full rounded-full h-12 bg-red-600 border-red-600 text-white hover:bg-red-700 hover:border-red-700"
          >
            <LogIn size={18} />
            Sign In
          </button>
        </form>

        <div className="divider"></div>

        <p className="text-center text-sm text-base-content/60">
          Belum punya akun?{" "}
          <Link
            href="/register"
            className="link link-hover font-semibold text-red-600"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
