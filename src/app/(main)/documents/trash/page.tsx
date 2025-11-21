import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TrashPage() {
  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold tracking-tight">Trash</h1>
            <Button variant="destructive">Empty Trash</Button>
        </div>
      <div className="flex h-[60vh] flex-col items-center justify-center rounded-lg border-2 border-dashed">
        <Trash2 className="mb-4 h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Trash is Empty</h2>
        <p className="text-muted-foreground">
          Deleted items will appear here and will be permanently deleted after 30 days.
        </p>
      </div>
    </div>
  );
}
