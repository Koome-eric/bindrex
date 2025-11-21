import { Star } from "lucide-react";

export default function StarredPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Starred</h1>
      <div className="flex h-[60vh] flex-col items-center justify-center rounded-lg border-2 border-dashed">
        <Star className="mb-4 h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">No Starred Documents</h2>
        <p className="text-muted-foreground">
          Mark documents as starred to see them here.
        </p>
      </div>
    </div>
  );
}
