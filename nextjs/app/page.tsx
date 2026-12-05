import Link from "next/link";
import { getUser } from "@/lib/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import {
  PenLine,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from "lucide-react";

type Post = {
  id: number;
  user_id: number;
  title: string;
  content: string;
  user: {
    id: number;
    name: string;
  };
};

export default function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner text-red-600"></span>
        </div>
      }
    >
      <HomeContent searchParams={searchParams} />
    </Suspense>
  );
}

async function HomeContent({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;

  const user = await getUser();

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!user || !token) {
    redirect("/login");
  }

  const response = await fetch(`http://127.0.0.1:8000/api/posts?page=${page}`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  }).catch(() => null);

  if (response?.status === 401) {
    redirect("/login");
  }

  if (!response || !response.ok) {
    return (
      <div className="p-10 text-center text-red-600">
        Gagal mengambil artikel.
      </div>
    );
  }

  const data = await response.json();
  const posts: Post[] = data.data;

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-red-600">
            GarudaPost / Explore
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">
              Semua Artikel
            </h1>

            <Link
              href="/posts/create"
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-700"
            >
              <PenLine size={16} />
              Buat Artikel
            </Link>
          </div>

          <p className="mt-3 text-gray-500">
            Temukan wawasan, cerita, dan pengetahuan baru.
          </p>
        </div>

        <div className="space-y-5">
          {posts.length === 0 && (
            <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center">
              <BookOpen size={40} className="mx-auto mb-4 text-red-500" />

              <h2 className="text-lg font-semibold text-gray-800">
                Belum ada artikel
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Jadilah orang pertama yang membagikan cerita.
              </p>
            </div>
          )}

          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-3xl border border-gray-200 bg-white p-6 transition-all duration-200 hover:border-red-200 hover:shadow-sm md:p-8"
            >
              <h2 className="mb-3 text-xl font-bold text-gray-900">
                {post.title}
              </h2>

              <p className="line-clamp-2 leading-relaxed text-gray-500">
                {post.content}
              </p>

              <div className="mt-6 flex justify-end">
                <Link
                  href={`/posts/${post.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-red-600 bg-white px-5 py-2.5 text-sm font-medium text-red-600 transition-colors hover:border-red-800 hover:text-red-800"
                >
                  Selengkapnya
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}

          <div className="flex items-center justify-center gap-4 pt-8">
            {data.current_page > 1 && (
              <Link
                href={`/?page=${data.current_page - 1}`}
                className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:border-red-600"
              >
                <ChevronLeft size={18} />
                Previous
              </Link>
            )}

            <span className="text-sm font-medium text-gray-500">
              {data.current_page} / {data.last_page}
            </span>

            {data.current_page < data.last_page && (
              <Link
                href={`/?page=${data.current_page + 1}`}
                className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:border-red-600"
              >
                Next
                <ChevronRight size={18} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
