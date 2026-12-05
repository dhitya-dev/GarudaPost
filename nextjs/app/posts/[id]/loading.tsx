import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center gap-3">
      <LoaderCircle size={40} className="animate-spin text-red-600" />

      <p className="text-sm font-medium text-gray-500">Loading ..</p>
    </div>
  );
}
