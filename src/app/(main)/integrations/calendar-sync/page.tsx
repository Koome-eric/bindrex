import { Calendar } from "lucide-react";

export default function CalendarSyncPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Calendar Sync</h1>
      <div className="flex h-[60vh] flex-col items-center justify-center rounded-lg border-2 border-dashed">
        <Calendar className="mb-4 h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Sync Your Calendar</h2>
        <p className="text-muted-foreground">
          Connect your calendar to sync document expiry dates and reminders.
        </p>
      </div>
    </div>
  );
}
