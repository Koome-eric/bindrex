
'use client';

import { useState } from 'react';
import {
  Folder,
  FileText,
  FolderPlus,
  Upload,
  LayoutGrid,
  List,
  MoreVertical,
  Star,
  Download,
  Share2,
  Trash2,
  Edit,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { UploadDialog } from '@/components/upload-dialog';
import { NewFolderDialog } from '@/components/new-folder-dialog';
import { cn } from '@/lib/utils';

const sampleData = [
  { type: 'folder', name: 'Project Alpha', owner: 'You', lastModified: '2024-07-20' },
  { type: 'folder', name: 'Marketing', owner: 'You', lastModified: '2024-07-18' },
  { type: 'file', name: 'Q3_report.docx', owner: 'Alice', lastModified: '2024-07-22' },
  { type: 'file', name: 'Website_mockup.fig', owner: 'You', lastModified: '2024-07-21' },
  { type: 'file', name: 'Client_presentation.pptx', owner: 'Bob', lastModified: '2024-07-19' },
  { type: 'folder', name: 'Archived', owner: 'You', lastModified: '2024-06-15' },
  { type: 'file', name: 'Financials_2024.xlsx', owner: 'Charlie', lastModified: '2024-07-22' },
];

type ViewMode = 'grid' | 'list';

export default function AllFilesPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  return (
    <div className="flex h-full flex-col space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">All Files</h1>
        <div className="flex items-center gap-2">
          <NewFolderDialog>
            <Button variant="outline">
              <FolderPlus />
              New Folder
            </Button>
          </NewFolderDialog>
          <UploadDialog>
            <Upload />
            Upload File
          </UploadDialog>
        </div>
      </div>
      <div className="flex items-center justify-between border-b pb-2">
        <div className="text-sm text-muted-foreground">My Files / Documents</div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setViewMode('grid')}
            className={cn(viewMode === 'grid' && 'bg-muted')}
            aria-label="Grid view"
          >
            <LayoutGrid className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setViewMode('list')}
            className={cn(viewMode === 'list' && 'bg-muted')}
            aria-label="List view"
          >
            <List className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid flex-1 grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {sampleData.map((item) => (
            <div
              key={item.name}
              className="group relative flex cursor-pointer flex-col items-center justify-center rounded-lg border bg-card p-4 text-card-foreground transition-shadow hover:shadow-md"
            >
              {item.type === 'folder' ? (
                <Folder className="h-16 w-16 text-primary" />
              ) : (
                <FileText className="h-16 w-16 text-muted-foreground" />
              )}
              <span className="mt-2 w-full truncate text-center text-sm font-medium">
                {item.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {item.type === 'folder' ? 'Folder' : 'File'}
              </span>
              <div className="absolute right-2 top-2">
                <ItemActions />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 overflow-auto">
            <div className="grid grid-cols-[3fr_1fr_1fr_min-content] items-center gap-4 border-b px-4 py-2 text-sm font-medium text-muted-foreground">
                <span>Name</span>
                <span>Owner</span>
                <span>Last Modified</span>
                <span className="w-[40px]"></span>
            </div>
            {sampleData.map((item) => (
                <div key={item.name} className="grid grid-cols-[3fr_1fr_1fr_min-content] items-center gap-4 rounded-md px-4 py-3 hover:bg-muted">
                    <div className="flex items-center gap-3 font-medium">
                        {item.type === 'folder' ? <Folder className="text-primary"/> : <FileText className="text-muted-foreground" />}
                        <span className="truncate">{item.name}</span>
                    </div>
                    <div className="truncate text-muted-foreground">{item.owner}</div>
                    <div className="truncate text-muted-foreground">{item.lastModified}</div>
                    <div className="flex justify-end">
                        <ItemActions />
                    </div>
                </div>
            ))}
        </div>
      )}
    </div>
  );
}

function ItemActions() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem><Star className="mr-2"/> Add to Starred</DropdownMenuItem>
                <DropdownMenuItem><Edit className="mr-2"/> Rename</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem><Share2 className="mr-2"/> Share</DropdownMenuItem>
                <DropdownMenuItem><Download className="mr-2"/> Download</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive"><Trash2 className="mr-2"/> Move to Trash</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
