'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  DASHBOARD_LINK, 
  MY_DOCUMENTS_LINKS, 
  WORKSPACES_LINKS, 
  COLLABORATION_LINKS,
  INTEGRATIONS_LINKS,
  SETTINGS_LINKS
} from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ScrollArea } from '../ui/scroll-area';

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  isCollapsed: boolean;
}

const NavGroup = ({ title, links, pathname, isCollapsed }: { title: string; links: { href: string; label: string; icon: React.ElementType }[]; pathname: string; isCollapsed: boolean }) => (
  <div className="space-y-1">
    {!isCollapsed && <h3 className="px-4 py-2 text-xs font-semibold uppercase text-sidebar-foreground/70">{title}</h3>}
    {links.map((link) => {
      const isActive = pathname.startsWith(link.href);
      return (
        <Tooltip key={link.href}>
          <TooltipTrigger asChild>
            <Link href={link.href}>
              <Button
                variant={isActive ? 'sidebar' : 'ghost'}
                className={cn(
                  'w-full justify-start hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                  isActive && 'bg-sidebar-accent text-sidebar-accent-foreground',
                  isCollapsed && 'justify-center'
                )}
                aria-label={link.label}
              >
                <link.icon className="h-5 w-5" />
                {!isCollapsed && <span className="ml-3">{link.label}</span>}
              </Button>
            </Link>
          </TooltipTrigger>
          {isCollapsed && <TooltipContent side="right">{link.label}</TooltipContent>}
        </Tooltip>
      );
    })}
  </div>
);


export function Sidebar({ className, isCollapsed }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className={cn('flex h-full flex-col bg-sidebar text-sidebar-foreground', className)}>
      <div className="flex h-16 items-center justify-center border-b border-sidebar-border">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-sidebar-foreground">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <path d="M4 6h12v12H4z" />
            <path d="M16 6l-3.5 3.5" />
            <path d="M16 18H8" />
            <path d="M12 18v-6" />
            <path d="M8 12h4" />
          </svg>
          {!isCollapsed && <span className="">Bindrex Pro</span>}
        </Link>
      </div>
      
      <ScrollArea className="flex-1">
        <nav className="space-y-4 px-2 py-4">
          <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href={DASHBOARD_LINK.href}>
                    <Button
                      variant={pathname === DASHBOARD_LINK.href ? 'sidebar' : 'ghost'}
                      className={cn(
                        'w-full justify-start hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                        pathname === DASHBOARD_LINK.href && 'bg-sidebar-accent text-sidebar-accent-foreground',
                        isCollapsed && 'justify-center'
                      )}
                      aria-label={DASHBOARD_LINK.label}
                    >
                      <DASHBOARD_LINK.icon className="h-5 w-5" />
                      {!isCollapsed && <span className="ml-3">{DASHBOARD_LINK.label}</span>}
                    </Button>
                  </Link>
                </TooltipTrigger>
                {isCollapsed && <TooltipContent side="right">{DASHBOARD_LINK.label}</TooltipContent>}
              </Tooltip>
            
            <NavGroup title="My Documents" links={MY_DOCUMENTS_LINKS} pathname={pathname} isCollapsed={isCollapsed} />
            <NavGroup title="Workspaces / Entities" links={WORKSPACES_LINKS} pathname={pathname} isCollapsed={isCollapsed} />
            <NavGroup title="Collaboration" links={COLLABORATION_LINKS} pathname={pathname} isCollapsed={isCollapsed} />
            <NavGroup title="Integrations" links={INTEGRATIONS_LINKS} pathname={pathname} isCollapsed={isCollapsed} />

          </TooltipProvider>
        </nav>
      </ScrollArea>

      <Separator className="bg-sidebar-border" />

      <div className="px-2 py-4">
        <TooltipProvider delayDuration={0}>
          <NavGroup title="Settings" links={SETTINGS_LINKS} pathname={pathname} isCollapsed={isCollapsed} />
        </TooltipProvider>
      </div>
    </div>
  );
}
