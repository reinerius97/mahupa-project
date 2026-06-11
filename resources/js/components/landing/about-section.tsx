interface Props {
    settings: Record<string, string | null>;
}

export default function AboutSection({ settings }: Props) {
    return (
        <section id="about" className="flex w-full items-center justify-center py-8">
            <div className="w-full max-w-5xl">
                
                <div className="mb-8 border-b border-[#e3e3e0] pb-4">
                    <h2 className="text-2xl font-bold tracking-wide text-[#0A1F15] mb-1">TENTANG KAMI</h2>
                    <p className="text-[#4A6455] font-medium text-sm  tracking-widest">Organisasi, Visi dan Misi</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* About Card */}
                    <div className="col-span-1 md:col-span-2 bg-white p-8 rounded-lg shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)]">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-3 h-1 bg-[#D4A853] rounded-full"></div>
                            <h3 className="font-semibold text-lg text-[#0A1F15]">MAHUPA</h3>
                        </div>
                        <p className="text-[#4A6455] leading-relaxed whitespace-pre-line text-sm md:text-base">
                            {settings.about_text || 'MAHUPA adalah organisasi mahasiswa pencinta alam dari Fakultas Hukum, Universitas Tarumanagara.'}
                        </p>
                    </div>

                    {/* Vision Card */}
                    <div className="bg-white p-8 rounded-lg shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)]">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-3 h-1 bg-[#1A4D2E] rounded-full"></div>
                            <h3 className="font-semibold text-lg text-[#0A1F15]">Visi</h3>
                        </div>
                        <p className="text-[#4A6455] leading-relaxed whitespace-pre-line text-sm">
                            {settings.vision || 'Menjadi organisasi mahasiswa pencinta alam terdepan yang menghasilkan profesional hukum berwawasan lingkungan.'}
                        </p>
                    </div>

                    {/* Mission Card */}
                    <div className="bg-white p-8 rounded-lg shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)]">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-3 h-1 bg-[#1A4D2E] rounded-full"></div>
                            <h3 className="font-semibold text-lg text-[#0A1F15]">Misi</h3>
                        </div>
                        <p className="text-[#4A6455] leading-relaxed whitespace-pre-line text-sm">
                            {settings.mission || 'Menumbuhkan jiwa petualangan dan kepedulian terhadap lingkungan binaan hukum.'}
                        </p>
                    </div>

                    
                </div>

            </div>
        </section>
    );
}
