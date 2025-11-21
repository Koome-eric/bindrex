
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const notificationSettings = [
  {
    id: 'comments',
    name: 'Comments',
    description: 'Get notified when someone comments on your documents.',
    email: true,
    inApp: true,
  },
  {
    id: 'mentions',
    name: 'Mentions',
    description: 'Get notified when someone mentions you in a document or comment.',
    email: true,
    inApp: true,
  },
  {
    id: 'shares',
    name: 'Document Shares',
    description: 'Get notified when a document is shared with you.',
    email: true,
    inApp: true,
  },
  {
    id: 'approvals',
    name: 'Approval Requests',
    description: 'Get notified about requests to approve documents.',
    email: false,
    inApp: true,
  },
   {
    id: 'tasks',
    name: 'Task Assignments',
    description: 'Get notified when you are assigned a new task.',
    email: true,
    inApp: true,
  },
];

export default function NotificationsPage() {
    const { toast } = useToast();

    const handleSaveChanges = async () => {
        toast({
            title: 'Saving preferences...',
        });

        await new Promise(resolve => setTimeout(resolve, 1000));

        toast({
            title: 'Preferences Saved',
            description: 'Your notification settings have been updated.',
        });
    }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
          <CardDescription>
            Choose what you want to be notified about and where.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {notificationSettings.map((setting) => (
            <div key={setting.id} className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-start">
              <div className="md:col-span-1">
                <h3 className="font-semibold">{setting.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {setting.description}
                </p>
              </div>
              <div className="flex items-center justify-between space-x-4 rounded-md border p-4 md:col-span-2 md:justify-start">
                <div className="flex flex-1 items-center justify-between space-x-2">
                    <Label htmlFor={`${setting.id}-email`} className="flex flex-col space-y-1">
                        <span>Email</span>
                    </Label>
                    <Switch id={`${setting.id}-email`} defaultChecked={setting.email} />
                </div>
                <div className="flex flex-1 items-center justify-between space-x-2">
                     <Label htmlFor={`${setting.id}-in-app`} className="flex flex-col space-y-1">
                        <span>In-App</span>
                    </Label>
                    <Switch id={`${setting.id}-in-app`} defaultChecked={setting.inApp} />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
        <CardFooter className="border-t px-6 py-4">
            <div className="flex justify-end w-full">
                <Button onClick={handleSaveChanges}>Save Changes</Button>
            </div>
        </CardFooter>
      </Card>
    </div>
  );
}
