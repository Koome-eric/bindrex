import { Building2 } from "lucide-react";

export default function AllEntitiesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">All Entities</h1>
      <div className="flex h-[60vh] flex-col items-center justify-center rounded-lg border-2 border-dashed">
        <Building2 className="mb-4 h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">No Entities Created</h2>
        <p className="text-muted-foreground">
          Your workspaces and entities will appear here.
        </p>
      </div>
    </div>
  );
}
