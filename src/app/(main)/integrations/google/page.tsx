import { Cable } from "lucide-react";

export default function GooglePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Google Integration</h1>
      <div className="flex h-[60vh] flex-col items-center justify-center rounded-lg border-2 border-dashed">
        <Cable className="mb-4 h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Connect to Google</h2>
        <p className="text-muted-foreground">
          Integrate with Google Drive, Docs, and more.
        </p>
      </div>
    </div>
  );
}
