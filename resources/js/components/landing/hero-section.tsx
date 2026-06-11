interface Props {
    settings: Record<string, string | null>;
}

export default function HeroSection({ settings }: Props) {
    return (
        <section id="home" className="flex w-full items-center justify-center pb-8 px-4 lg:px-8">
            <div className="relative w-full max-w-[335px] lg:max-w-5xl rounded-xl overflow-hidden shadow-2xl min-h-[500px] flex items-center group">
                
                {/* Background Image */}
                {settings.hero_image ? (
                    <img 
                        src={`/storage/${settings.hero_image}`} 
                        alt="Hero" 
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                ) : (
                    <div className="absolute inset-0 w-full h-full bg-[#EFECE6] flex items-center justify-center">
                        <svg
                            className="w-full h-full text-[#1A4D2E] opacity-20 object-cover"
                            viewBox="0 0 438 376"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            preserveAspectRatio="none"
                        >
                            <path d="M0 376L219 120L438 376H0Z" fill="currentColor" fillOpacity="0.5" />
                            <path d="M100 376L280 180L438 376H100Z" fill="currentColor" />
                            <path d="M150 250L219 180L288 250" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                )}
                
                {/* Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

                {/* Content Box */}
                <div className="relative z-10 p-8 lg:p-16 text-white w-full lg:w-2/3">
                    <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-white/20 bg-white/10 text-white text-xs font-semibold tracking-widest uppercase backdrop-blur-md">
                        Organisasi Mahasiswa
                    </div>
                    
                    <h1 className="mb-4 text-4xl font-extrabold tracking-tight lg:text-5xl drop-shadow-lg leading-tight">
                        {settings.hero_title || 'Jelajahi Alam Bersama Kami'}
                    </h1>
                    
                    <p className="mb-10 text-white/90 text-lg lg:text-xl leading-relaxed max-w-xl drop-shadow-md font-medium">
                        {settings.hero_tagline || 'Bergabunglah dengan MAHUPA dan temukan arti persaudaraan sejati melalui konservasi alam dan petualangan.'}
                    </p>
                    
                    <ul className="flex gap-4 text-sm leading-normal">
                        <li>
                            <a
                                href="#about"
                                className="inline-flex items-center justify-center rounded-md bg-[#1A4D2E] px-8 py-3.5 text-base font-semibold tracking-wide text-white hover:bg-[#133A22] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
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
