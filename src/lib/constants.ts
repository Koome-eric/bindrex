import {
  LayoutDashboard,
  FolderKanban,
  Folder,
  Users,
  Star,
  Trash2,
  Building2,
  PlusCircle,
  FolderGit2,
  CheckSquare,
  CheckCircle,
  History,
  Settings,
  User,
  Bell,
  Calendar,
  Cable,
} from 'lucide-react';

export const MY_DOCUMENTS_LINKS = [
  {
    href: '/documents/all-files',
    label: 'All Files',
    icon: FolderKanban,
  },
  {
    href: '/documents/folders',
    label: 'Folders',
    icon: Folder,
  },
  {
    href: '/documents/shared',
    label: 'Shared With Me',
    icon: Users,
  },
  {
    href: '/documents/starred',
    label: 'Starred',
    icon: Star,
  },
  {
    href: '/documents/trash',
    label: 'Trash',
    icon: Trash2,
  },
];

export const WORKSPACES_LINKS = [
  {
    href: '/workspaces/all',
    label: 'All Entities',
    icon: Building2,
  },
  {
    href: '/workspaces/create',
    label: 'Create Entity',
    icon: PlusCircle,
  },
];

export const COLLABORATION_LINKS = [
    {
        href: '/collaboration/shared-folders',
        label: 'Shared Folders',
        icon: FolderGit2,
    },
    {
        href: '/collaboration/tasks',
        label: 'Tasks',
        icon: CheckSquare,
    },
    {
        href: '/collaboration/approvals',
        label: 'Approvals',
        icon: CheckCircle,
    },
    {
        href: '/collaboration/activity-log',
        label: 'Activity Log',
        icon: History,
    }
]

export const INTEGRATIONS_LINKS = [
    {
        href: '/integrations/google',
        label: 'Google',
        icon: Cable,
    },
    {
        href: '/integrations/calendar-sync',
        label: 'Calendar Sync',
        icon: Calendar,
    }
]


export const SETTINGS_LINKS = [
    {
        href: '/settings/profile',
        label: 'Profile',
        icon: User,
    },
    {
        href: '/settings/notifications',
        label: 'Notifications',
        icon: Bell,
    }
]

export const DASHBOARD_LINK = {
  href: '/dashboard',
  label: 'Dashboard',
  icon: LayoutDashboard,
};

export const SETTINGS_LINK = {
    href: '/settings',
    label: 'Settings',
    icon: Settings,
  };
