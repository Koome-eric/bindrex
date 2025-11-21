import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { UploadDialog } from "@/components/upload-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FileText, Clock, Users, Upload, Award } from "lucide-react";

const recentFiles = [
  { name: "Project Proposal Q3.docx", type: "docx", lastModified: "2 hours ago", owner: "Alice" },
  { name: "Marketing Budget.xlsx", type: "xlsx", lastModified: "1 day ago", owner: "Bob" },
  { name: "Design Mockups.fig", type: "fig", lastModified: "3 days ago", owner: "You" },
  { name: "Onboarding Presentation.pptx", type: "pptx", lastModified: "1 week ago", owner: "Charlie" },
];

const activityFeed = [
    { user: { name: "David", avatar: "/avatars/01.png" }, action: "uploaded", document: "Financials.xlsx", time: "15m ago" },
    { user: { name: "Emily", avatar: "/avatars/02.png" }, action: "shared", document: "Team Offsite Plan", time: "1h ago" },
    { user: { name: "You", avatar: "" }, action: "viewed", document: "Design Mockups.fig", time: "3h ago" },
    { user: { name: "Frank", avatar: "/avatars/03.png" }, action: "commented on", document: "Project Proposal Q3.docx", time: "5h ago" },
];

export default function DashboardPage() {
  const storageUsed = 2.5;
  const storageTotal = 10;
  const storagePercentage = (storageUsed / storageTotal) * 100;

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <UploadDialog>
                <Upload /> Upload Document
            </UploadDialog>
        </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
            <FileText className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            <Upload className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{storageUsed} GB</div>
            <p className="text-xs text-muted-foreground mb-2">of {storageTotal} GB used</p>
            <Progress value={storagePercentage} aria-label={`${storagePercentage}% storage used`} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Collaboration Streak</CardTitle>
            <Users className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 days</div>
            <p className="text-xs text-muted-foreground">Keep it up!</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Award className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">"Uploader" badge earned</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
            <CardHeader>
                <CardTitle>Recent Files</CardTitle>
                <CardDescription>Quickly access your most recent documents.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Last Modified</TableHead>
                            <TableHead className="text-right">Owner</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentFiles.map((file) => (
                            <TableRow key={file.name}>
                                <TableCell className="font-medium flex items-center gap-2">
                                    <FileText className="text-muted-foreground" />
                                    {file.name}
                                </TableCell>
                                <TableCell className="text-muted-foreground">{file.lastModified}</TableCell>
                                <TableCell className="text-right text-muted-foreground">{file.owner}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Activity Feed</CardTitle>
            <CardDescription>What's happening in your workspace.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
                {activityFeed.map((activity, index) => (
                    <div key={index} className="flex items-start gap-4">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={activity.user.avatar} alt="Avatar" />
                            <AvatarFallback>{activity.user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="text-sm">
                            <p className="font-medium">
                                {activity.user.name}
                                <span className="font-normal text-muted-foreground"> {activity.action} </span>
                                {activity.document}
                            </p>
                            <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
