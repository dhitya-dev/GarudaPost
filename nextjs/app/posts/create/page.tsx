import { getUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import CreatePostForm from "@/components/CreatePostForm";

export default async function CreatePost() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  return <CreatePostForm />;
}
