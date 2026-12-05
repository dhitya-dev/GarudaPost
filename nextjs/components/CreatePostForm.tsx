"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Send, X } from "lucide-react";

export default function CreatePostForm() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          title,
          content,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push("/");
        router.refresh();
      } else if (response.status === 401) {
        router.push("/login");
      } else {
        alert(data.message);
      }
    } catch {
      alert("Gagal terhubung ke server");
    }
  }

  return (
    <main className="min-h-screen bg-base-200 px-6 py-10">
      <div className="card mx-auto max-w-3xl rounded-3xl border border-base-300 bg-base-100">
        <div className="card-body p-6 md:p-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Buat Artikel</h1>

            <p className="mt-1 text-sm text-base-content/60">
              Bagikan cerita dan pengetahuanmu.
            </p>
          </div>

          <div className="divider"></div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Judul</legend>

              <input
                id="title"
                type="text"
                className="input w-full h-12 rounded-2xl focus:border-red-600"
                placeholder="Masukkan judul artikel"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-label="Judul"
                maxLength={255}
                required
              />

              <p className="label justify-end">{title.length}/255</p>
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Isi Artikel</legend>

              <textarea
                id="content"
                className="textarea min-h-64 w-full resize-y rounded-2xl leading-relaxed focus:border-red-600"
                placeholder="Tuliskan isi artikelmu..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                aria-label="Isi Artikel"
                required
              />
            </fieldset>

            <div className="divider"></div>

            <div className="card-actions justify-end gap-3">
              <Link
                href="/"
                className="btn btn-outline rounded-full hover:border-red-600 hover:bg-transparent hover:text-red-600"
              >
                <X size={16} />
                Batal
              </Link>

              <button
                type="submit"
                className="btn btn-error rounded-full bg-red-600 border-red-600 text-white hover:bg-red-700 hover:border-red-700"
              >
                <Send size={16} />
                Publikasikan
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
