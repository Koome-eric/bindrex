import { Users } from "lucide-react";

export default function SharedPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Shared With Me</h1>
      <div className="flex h-[60vh] flex-col items-center justify-center rounded-lg border-2 border-dashed">
        <Users className="mb-4 h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">No Shared Documents</h2>
        <p className="text-muted-foreground">
          Documents and folders shared with you will appear here.
        </p>
      </div>
    </div>
  );
}
