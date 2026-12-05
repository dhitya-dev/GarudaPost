import Link from "next/link";
import { cookies } from "next/headers";
import { redirect, notFound } from "next/navigation";
import { getUser } from "@/lib/auth";
import DeletePostButton from "@/components/DeletePostButton";
import { ArrowLeft, Pencil, BookOpen, AlertCircle } from "lucide-react";

export default async function DetailPost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  const response = await fetch(
    `http://127.0.0.1:8000/api/posts/${encodeURIComponent(id)}`,
    {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  ).catch(() => null);

  if (response?.status === 401) {
    redirect("/login");
  }

  if (response?.status === 404) {
    notFound();
  }

  if (!response || !response.ok) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20 text-red-600">
        <AlertCircle size={36} />
        <p>Gagal mengambil artikel.</p>

        <Link
          href="/"
          className="mt-4 rounded-full bg-red-600 px-5 py-2 text-sm text-white hover:bg-red-700"
        >
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const post = await response.json();
  const user = await getUser();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-red-600 transition-colors hover:border-red-200 hover:bg-red-50"
        >
          <ArrowLeft size={18} />
          Kembali
        </Link>

        <article className="rounded-3xl border border-gray-200 bg-white p-6 md:p-10">
          <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-red-600">
            <BookOpen size={16} />
            Detail Artikel
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 md:text-4xl">
            {post.title}
          </h1>

          <p className="mt-6 text-sm text-gray-500">
            Ditulis oleh{" "}
            <span className="font-semibold text-gray-700">
              {post.user.name}
            </span>
          </p>

          <div className="my-8 border-t border-gray-200"></div>

          <p className="whitespace-pre-wrap break-words text-base leading-8 text-gray-700">
            {post.content}
          </p>

          {user && user.id === post.user_id && (
            <div className="mt-10 flex flex-wrap items-center justify-end gap-3 border-t border-gray-200 pt-6">
              <Link
                href={`/posts/${post.id}/edit`}
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-700"
              >
                <Pencil size={16} />
                Edit Artikel
              </Link>

              <DeletePostButton id={post.id} />
            </div>
          )}
        </article>
      </div>
    </main>
  );
}
