import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { Users, User, Calendar, Image as ImageIcon, Settings } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Dashboard() {
    const [showDevNotesBanner, setShowDevNotesBanner] = useState(false);

    useEffect(() => {
        const hasRead = localStorage.getItem('hasReadDevNotes');
        if (hasRead !== 'true') {
            setShowDevNotesBanner(true);
        }
    }, []);

    const shortcuts = [
        {
            title: 'Divisi',
            description: 'Kelola divisi organisasi MAHUPA',
            icon: Users,
            href: '/dashboard/divisions',
            color: 'text-blue-500',
            bg: 'bg-blue-50 dark:bg-blue-900/20'
        },
        {
            title: 'Anggota',
            description: 'Kelola data anggota dan pengurus',
            icon: User,
            href: '/dashboard/members',
            color: 'text-green-500',
            bg: 'bg-green-50 dark:bg-green-900/20'
        },
        {
            title: 'Acara Mendatang',
            description: 'Kelola jadwal acara organisasi',
            icon: Calendar,
            href: '/dashboard/events',
            color: 'text-orange-500',
            bg: 'bg-orange-50 dark:bg-orange-900/20'
        },
        {
            title: 'Aktivitas & Galeri',
            description: 'Kelola log aktivitas dan galeri foto',
            icon: ImageIcon,
            href: '/dashboard/activities',
            color: 'text-purple-500',
            bg: 'bg-purple-50 dark:bg-purple-900/20'
        },
        {
            title: 'Pengaturan Situs',
            description: 'Kelola teks beranda, hero, dan visi misi',
            icon: Settings,
            href: '/dashboard/site-settings',
            color: 'text-slate-500',
            bg: 'bg-slate-50 dark:bg-slate-900/20'
        },
        {
            title: 'Pengguna CMS',
            description: 'Kelola akses admin website',
            icon: Users,
            href: '/dashboard/users',
            color: 'text-red-500',
            bg: 'bg-red-50 dark:bg-red-900/20'
        }
    ];

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-4 md:p-8">
                
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Content Management System</h1>
                    <p className="text-muted-foreground">Pilih menu di bawah ini untuk mengelola konten website publik.</p>
                </div>

                {showDevNotesBanner && (
                    <div className="my-2">
                        <div className="rounded-lg border-2 border-amber-500/50 bg-amber-50 dark:bg-amber-500/10 p-5 shadow-sm">
                            <div className="flex items-start gap-4">
                                <div className="rounded-full bg-amber-100 dark:bg-amber-900/50 p-2 shrink-0">
                                    <Settings className="h-6 w-6 text-amber-600 dark:text-amber-500" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg text-amber-900 dark:text-amber-500">Developer Notes (PENTING!)</h3>
                                    <p className="text-sm text-amber-800 dark:text-amber-400 mt-1 mb-4 leading-relaxed max-w-3xl">
                                        Mohon baca catatan pengembang terlebih dahulu sebelum menggunakan CMS ini. 
                                        Catatan ini berisi panduan penting mengenai cara kerja sistem, batasan ukuran file, 
                                        dan tips penggunaan agar website Anda tetap berjalan optimal.
                                    </p>
                                    <Link 
                                        href="/dashboard/developer-notes" 
                                        className="inline-flex h-9 items-center justify-center rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-amber-700 transition-colors"
                                    >
                                        Baca Catatan Pengembang Sekarang
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {shortcuts.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <Link href={item.href} key={index}>
                                <Card className="hover:border-primary/50 transition-colors h-full cursor-pointer group">
                                    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                                        <div className={`p-3 rounded-lg ${item.bg}`}>
                                            <Icon className={`h-6 w-6 ${item.color}`} />
                                        </div>
                                        <div className="space-y-1">
                                            <CardTitle className="text-xl group-hover:text-primary transition-colors">{item.title}</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-sm">
                                            {item.description}
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
