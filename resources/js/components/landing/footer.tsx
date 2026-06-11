import { Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';

interface Props {
    settings: Record<string, string | null>;
}

export default function Footer({ settings }: Props) {
    const currentYear = new Date().getFullYear();

    const TikTokIcon = ({ className }: { className?: string }) => (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={className}
        >
            <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
    );

    return (
        <footer className="w-full border-t border-[#e3e3e0] flex justify-center py-8 mt-8 bg-transparent">
            <div className="w-full max-w-5xl px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-12">
                    
                    {/* Brand */}
                    <div className="md:col-span-5 flex flex-col items-start">
                        <a href="/" className="flex items-center gap-3 mb-4 hover:opacity-80 transition-opacity">
                            <img src="/logomhp.png" alt="MAHUPA Logo" className="h-12 w-auto object-contain" />
                            <span className="font-bold text-xl tracking-tight text-[#0A1F15]">
                                {settings.hero_title || 'MAHUPA'}
                            </span>
                        </a>
                        <p className="text-[#4A6455] text-sm leading-relaxed mb-6">
                            {settings.hero_tagline || 'Mahasiswa Hukum Pencinta Alam — Universitas Tarumanagara'}
                        </p>
                        <div className="flex gap-3">
                            {settings.instagram_url && (
                                <a href={`https://instagram.com/${settings.instagram_url}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#e3e3e0] bg-white text-[#0A1F15] hover:border-[#1A4D2E] transition-colors shadow-sm">
                                    <Instagram size={14} />
                                    <span className="sr-only">Instagram</span>
                                </a>
                            )}
                            {settings.youtube_url && (
                                <a href={`https://youtube.com/@${settings.youtube_url}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#e3e3e0] bg-white text-[#0A1F15] hover:border-[#1A4D2E] transition-colors shadow-sm">
                                    <Youtube size={14} />
                                    <span className="sr-only">YouTube</span>
                                </a>
                            )}
                            {settings.tiktok_url && (
                                <a href={`https://tiktok.com/@${settings.tiktok_url}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#e3e3e0] bg-white text-[#0A1F15] hover:border-[#1A4D2E] transition-colors shadow-sm">
                                    <TikTokIcon className="w-3.5 h-3.5" />
                                    <span className="sr-only">TikTok</span>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="md:col-span-3">
                        <h4 className="font-semibold text-sm mb-4 text-[#0A1F15]">Jelajahi</h4>
                        <ul className="space-y-3 text-sm text-[#4A6455]">
                            <li><a href="/#about" className="hover:text-[#1A4D2E] transition-colors">Tentang Kami</a></li>
                            <li><a href="/#divisions" className="hover:text-[#1A4D2E] transition-colors">Divisi</a></li>
                            <li><a href="/#structure" className="hover:text-[#1A4D2E] transition-colors">Struktur Organisasi</a></li>
                            <li><a href="/#events" className="hover:text-[#1A4D2E] transition-colors">Acara</a></li>
                            <li><a href="/#activities" className="hover:text-[#1A4D2E] transition-colors">Aktivitas</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="md:col-span-4">
                        <h4 className="font-semibold text-sm mb-4 text-[#0A1F15]">Kontak</h4>
                        <ul className="space-y-4 text-sm text-[#4A6455]">
                            {settings.contact_email && (
                                <li className="flex items-center gap-3">
                                    <Mail className="w-4 h-4 shrink-0 text-[#1A4D2E]" />
                                    <a href={`mailto:${settings.contact_email}`} className="hover:text-[#1A4D2E] transition-colors">
                                        {settings.contact_email}
                                    </a>
                                </li>
                            )}
                            {settings.contact_phone && (
                                <li className="flex items-center gap-3">
                                    <Phone className="w-4 h-4 shrink-0 text-[#1A4D2E]" />
                                    <a href={`tel:${settings.contact_phone}`} className="hover:text-[#1A4D2E] transition-colors">
                                        {settings.contact_phone}
                                    </a>
                                </li>
                            )}
                            {settings.contact_address && (
                                <li className="flex items-start gap-3">
                                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#1A4D2E]" />
                                    <span className="leading-relaxed whitespace-pre-line">{settings.contact_address}</span>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-[#e3e3e0] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#4A6455]">
                    <p>&copy; {currentYear} {settings.hero_title || 'MAHUPA'} — Universitas Tarumanagara.</p>
                    <p>Designed with <span className="text-[#1A4D2E] font-bold">♥</span> for nature.</p>
                </div>
            </div>
        </footer>
    );
}
