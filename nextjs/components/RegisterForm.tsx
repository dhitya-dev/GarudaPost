"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Mail, Lock, UserPlus } from "lucide-react";

export default function RegisterForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push("/login");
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
          <h1 className="text-3xl font-bold">Sign Up</h1>

          <p className="mt-2 text-sm text-base-content/60">
            Buat akun dan mulai berbagi di GarudaPost.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Nama</legend>

            <label className="input input-bordered w-full rounded-2xl h-12">
              <User size={18} className="opacity-50" />

              <input
                id="name"
                type="text"
                placeholder="Masukkan nama lengkap"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                aria-label="Nama"
                maxLength={255}
                required
              />
            </label>
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email</legend>

            <label className="input input-bordered w-full rounded-2xl h-12">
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

            <label className="input input-bordered w-full rounded-2xl h-12">
              <Lock size={18} className="opacity-50" />

              <input
                id="password"
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                aria-label="Password"
                minLength={8}
                required
              />
            </label>

            <p className="label">Minimal 8 karakter.</p>
          </fieldset>

          <button
            type="submit"
            className="btn btn-error w-full rounded-full h-12 bg-red-600 border-red-600 text-white hover:bg-red-700 hover:border-red-700"
          >
            <UserPlus size={18} />
            Sign Up
          </button>
        </form>

        <div className="divider"></div>

        <p className="text-center text-sm text-base-content/60">
          Sudah punya akun?{" "}
          <Link
            href="/login"
            className="link link-hover font-semibold text-red-600"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
