import { Link } from '@inertiajs/react';
import {
    BookOpen,
    CalendarDays,
    FolderGit2,
    Globe,
    LayoutGrid,
    Mountain,
    Settings,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Divisions',
        href: '/dashboard/divisions',
        icon: Mountain,
    },
    {
        title: 'Members',
        href: '/dashboard/members',
        icon: Users,
    },
    {
        title: 'Structure',
        href: '/dashboard/structures',
        icon: FolderGit2,
    },
    {
        title: 'Events',
        href: '/dashboard/events',
        icon: CalendarDays,
    },
    {
        title: 'Activities',
        href: '/dashboard/activities',
        icon: Globe,
    },
    {
        title: 'Site Settings',
        href: '/dashboard/site-settings',
        icon: Settings,
    },
    {
        title: 'Pengguna CMS',
        href: '/dashboard/users',
        icon: Users,
    },
    {
        title: 'Developer Notes',
        href: '/dashboard/developer-notes',
        icon: BookOpen,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'View Website',
        href: '/',
        icon: Globe,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
