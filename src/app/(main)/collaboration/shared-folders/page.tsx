import { FolderGit2 } from "lucide-react";

export default function SharedFoldersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Shared Folders</h1>
      <div className="flex h-[60vh] flex-col items-center justify-center rounded-lg border-2 border-dashed">
        <FolderGit2 className="mb-4 h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">No Shared Folders</h2>
        <p className="text-muted-foreground">
          Folders that are shared with you or by you will appear here.
        </p>
      </div>
    </div>
  );
}
