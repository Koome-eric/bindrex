
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SETTINGS_LINKS } from "@/lib/constants";
import { SETTINGS_LINK } from "@/lib/constants";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>Manage your account settings, including profile and notification preferences.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
            {SETTINGS_LINKS.map(link => (
                <Card key={link.href}>
                    <CardHeader>
                        <CardTitle className="text-xl flex items-center gap-2"><link.icon /> {link.label}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Link href={link.href}>
                            <Button variant="outline">Go to {link.label}</Button>
                        </Link>
                    </CardContent>
                </Card>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
