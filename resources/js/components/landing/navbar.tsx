import { Link, usePage } from '@inertiajs/react';
import type { SharedData } from '@/types';

interface Props {
    settings: Record<string, string | null>;
}

export default function Navbar({ settings }: Props) {
    const { auth } = usePage<SharedData>().props;

    const navLinks = [
        { name: 'Tentang Kami', href: '/#about' },
        { name: 'Divisi', href: '/#divisions' },
        { name: 'Struktur', href: '/#structure' },
        { name: 'Acara', href: '/#events' },
        { name: 'Aktivitas', href: '/#activities' },
    ];

    return (
        <header className="w-full flex justify-center p-6 lg:p-8 relative z-50">
            <div className="w-full max-w-7xl flex items-center justify-between">
                {/* Logo */}
                <a href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                    <img src="/logomhp.png" alt="MAHUPA Logo" className="h-10 w-auto object-contain" />
                    <span className="font-bold text-lg tracking-tight text-[#0A1F15] hidden sm:block">
                        {settings.hero_title || 'MAHUPA'}
                    </span>
                </a>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-[#4A6455] hover:text-[#0A1F15] transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

            </div>
        </header>
    );
}
