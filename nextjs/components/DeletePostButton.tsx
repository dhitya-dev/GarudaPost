"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export default function DeletePostButton({ id }: { id: number }) {
  const router = useRouter();

  async function handleDelete() {
    const confirmed = confirm("Yakin ingin menghapus artikel ini?");

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: "DELETE",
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
    <button
      type="button"
      onClick={handleDelete}
      className="btn btn-error rounded-full px-5"
    >
      <Trash2 size={16} />
      Hapus
    </button>
  );
}
