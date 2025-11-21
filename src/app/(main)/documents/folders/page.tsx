import { Folder } from "lucide-react";

export default function FoldersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Folders</h1>
      <div className="flex h-[60vh] flex-col items-center justify-center rounded-lg border-2 border-dashed">
        <Folder className="mb-4 h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">No Folders</h2>
        <p className="text-muted-foreground">
          Your folders will appear here.
        </p>
      </div>
    </div>
  );
}
