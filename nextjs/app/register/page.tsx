import RegisterForm from "@/components/RegisterForm";
import { getUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Register() {
  const user = await getUser();

  if (user) {
    redirect("/");
  }

  return (
    <main className="flex min-h-[85vh] items-center justify-center bg-gray-50 px-6 py-12">
      <RegisterForm />
    </main>
  );
}
