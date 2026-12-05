"use client";

import { useEffect, useRef } from "react";
import { User, ChevronDown } from "lucide-react";
import LogoutButton from "@/components/LogoutButton";

export default function ProfileDropdown({ name }: { name: string }) {
  const dropdownRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function handleClickOutside(event: PointerEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        dropdownRef.current.open = false;
      }
    }

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  return (
    <details ref={dropdownRef} className="dropdown dropdown-end">
      <summary className="btn btn-ghost rounded-full font-medium hover:text-red-600">
        <User size={18} />
        {name}
        <ChevronDown size={14} />
      </summary>

      <div className="dropdown-content card z-50 mt-3 w-64 rounded-2xl border border-base-300 bg-base-100 shadow-lg">
        <div className="card-body gap-2 p-4">
          <div>
            <p className="text-xs text-base-content/50">Akun saya</p>

            <p className="mt-1 text-sm font-semibold">{name}</p>
          </div>

          <div className="divider my-0"></div>

          <div
            onClick={() => {
              if (dropdownRef.current) {
                dropdownRef.current.open = false;
              }
            }}
          >
            <LogoutButton />
          </div>
        </div>
      </div>
    </details>
  );
}
