import { Compass, Map, Tent } from 'lucide-react';

interface Props {
    settings: Record<string, string | null>;
}

export default function HeroSection({ settings }: Props) {
    return (
        <section id="home" className="flex w-full items-center justify-center pt-4 pb-8">
            {/* Mempertahankan ukuran asli kontainer, ditambahkan 'relative' dan 'overflow-hidden' */}
            <div className="relative flex w-full max-w-[335px] overflow-hidden rounded-lg lg:max-w-5xl">
                
                {/* Background Image / Graphic (Sekarang Absolute Menutup Seluruh Wadah) */}
                <div className="absolute inset-0 z-0 bg-[#EFECE6]">
                    {settings.hero_image ? (
                        <img 
                            src={`/storage/${settings.hero_image}`} 
                            alt="Hero" 
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <svg
                                className="w-full max-w-none text-[#1A4D2E] opacity-10"
                                viewBox="0 0 438 376"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M0 376L219 120L438 376H0Z" fill="currentColor" fillOpacity="0.5" />
                                <path d="M100 376L280 180L438 376H100Z" fill="currentColor" />
                                <path d="M150 250L219 180L288 250" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </div>
                    )}
                    {/* Dark Overlay opsional agar teks putih/gelap lebih kontras dengan gambar */}
                    <div className="absolute inset-0 bg-black/20" />
                </div>

                {/* Content Box (Berada di atas gambar, posisi teks Center) */}
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 pb-12 text-[13px] leading-[20px] text-center lg:p-16">
                    <div className="inline-block px-3 py-1 mb-4 rounded-sm border border-[#D4A853]/50 bg-[#D4A853]/10 text-[#0F2318] text-xs font-semibold tracking-wider uppercase">
                        Organisasi Mahasiswa
                    </div>
                    
                    {/* Mengubah warna teks ke putih agar kontras dengan background gambar */}
                    <h1 className="mb-3 text-3xl font-bold tracking-tight text-white drop-shadow lg:text-4xl">
                        {settings.hero_title || 'MAHUPA'}
                    </h1>
                    <p className="mb-8 text-gray-200 text-base leading-relaxed max-w-md drop-shadow">
                        {settings.hero_tagline || 'Mahasiswa Hukum Pencinta Alam Universitas Tarumanagara'}
                    </p>
                    
                    <ul className="flex gap-3 text-sm leading-normal">
                        <li>
                            <a
                                href="#about"
                                className="inline-block rounded-sm border border-[#1A4D2E] bg-[#1A4D2E] px-6 py-2.5 text-sm font-semibold tracking-wide leading-normal text-white hover:bg-[#133A22] hover:border-[#133A22] transition-colors shadow-sm"
                            >
                                Pelajari Lebih Lanjut
                            </a>
                        </li>
                    </ul>
                </div>

            </div>
        </section>
    );
}
