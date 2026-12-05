import Link from "next/link";
import { getUser } from "@/lib/auth";
import ProfileDropdown from "@/components/ProfileDropdown";
import { connection } from "next/server";
import Image from "next/image";
import { LogIn, UserPlus } from "lucide-react";

export default async function Navbar() {
  await connection();
  const user = await getUser();

  return (
    <div className="navbar bg-base-100 shadow-sm px-6 md:px-12 lg:px-20">
      <div className="navbar-start flex-1">
        <Link href="/" className="inline-flex items-center">
          <Image
            src="/logo-horizontal.png"
            alt="GarudaPost"
            width={150}
            height={40}
            className="h-12 w-auto object-contain"
          />
        </Link>
      </div>

      <div className="navbar-end gap-3">
        {user ? (
          <ProfileDropdown name={user.name} />
        ) : (
          <>
            <Link
              href="/login"
              className="btn btn-ghost rounded-full font-medium hover:text-red-600"
            >
              <LogIn size={16} />
              Login
            </Link>

            <Link
              href="/register"
              className="btn btn-error rounded-full bg-red-600 border-red-600 text-white font-medium hover:bg-red-700 hover:border-red-700"
            >
              <UserPlus size={16} />
              Sign Up
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
