import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  try {
    if (token) {
      const response = await fetch("http://127.0.0.1:8000/api/logout", {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Status:", response.status);
      console.log("Response:", await response.text());

      if (!response.ok && response.status !== 401) {
        return NextResponse.json(
          {
            message: "Logout gagal",
          },
          { status: response.status },
        );
      }
    }

    const result = NextResponse.json({
      message: "Logout berhasil",
    });

    result.cookies.delete("token");

    return result;
  } catch {
    return NextResponse.json(
      {
        message: "Gagal terhubung ke server",
      },
      { status: 500 },
    );
  }
}
