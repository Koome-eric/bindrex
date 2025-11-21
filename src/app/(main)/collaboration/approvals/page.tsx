import { CheckCircle } from "lucide-react";

export default function ApprovalsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Approvals</h1>
      <div className="flex h-[60vh] flex-col items-center justify-center rounded-lg border-2 border-dashed">
        <CheckCircle className="mb-4 h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">No Pending Approvals</h2>
        <p className="text-muted-foreground">
          Document approvals awaiting your action will appear here.
        </p>
      </div>
    </div>
  );
}
