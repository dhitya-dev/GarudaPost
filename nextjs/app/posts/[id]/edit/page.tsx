import { cookies } from "next/headers";
import { redirect, notFound } from "next/navigation";
import { getUser } from "@/lib/auth";
import EditPostForm from "@/components/EditPostForm";

export default async function EditPost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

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
    return <p>Gagal mengambil artikel.</p>;
  }

  const post = await response.json();

  if (post.user_id !== user.id) {
    redirect(`/posts/${post.id}`);
  }

  return <EditPostForm post={post} />;
}
