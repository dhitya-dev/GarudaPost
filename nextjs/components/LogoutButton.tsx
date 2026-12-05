"use client";

import { useRouter } from "next/navigation";
import { LogOut, ChevronRight } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    try {
      const response = await fetch("/api/logout", {
        method: "POST",
      });

      const data = await response.json();

      if (response.ok) {
        router.replace("/");
        router.refresh();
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
      onClick={handleLogout}
      className="btn btn-ghost w-full justify-between rounded-xl text-red-600 font-medium hover:bg-red-50 hover:text-red-800"
    >
      <span className="flex items-center gap-2">
        <LogOut size={18} />
        Logout
      </span>

      <ChevronRight size={16} />
    </button>
  );
}
