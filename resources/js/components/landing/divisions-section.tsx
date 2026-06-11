import { Link } from '@inertiajs/react';
import type { Division } from '@/types';

interface Props {
    divisions: Division[];
}

export default function DivisionsSection({ divisions }: Props) {
    return (
        <section id="divisions" className="flex w-full items-center justify-center py-8">
            <div className="w-full max-w-5xl">
                
                <div className="mb-8 border-b border-[#e3e3e0] pb-4">
                    <h2 className="text-2xl font-bold uppercase tracking-wide text-[#0A1F15] mb-1">Divisi</h2>
                    <p className="text-[#4A6455] font-medium text-sm tracking-widest">Organisasi MAHUPA memiliki beberapa divisi antara lain: Gunung Hutan, Rock Climbing, Caving, dan Rafting.</p>
                </div>

                {divisions.length === 0 ? (
                    <div className="bg-white p-8 rounded-lg shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] flex items-center justify-center text-sm text-[#4A6455]">
                        Belum ada divisi yang ditambahkan.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {divisions.map((division) => (
                            <Link 
                                href={`/divisions/${division.id}`}
                                key={division.id}
                                className="group relative flex flex-col bg-white rounded-lg transition-all duration-300 overflow-hidden cursor-pointer after:absolute after:inset-0 after:rounded-lg after:pointer-events-none after:shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] hover:after:shadow-[inset_0px_0px_0px_1px_rgba(26,77,46,0.5)] after:transition-shadow after:duration-300"
                            >
                                {/* Image Area */}
                                {division.image && (
                                    <div className="relative h-48 w-full border-b border-[#e3e3e0] bg-[#EFECE6] overflow-hidden">
                                        <img 
                                            src={`/storage/${division.image}`} 
                                            alt={division.name} 
                                            className="w-full h-full object-cover transition-transform duration-500"
                                        />
                                    </div>
                                )}
                                
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="font-semibold text-lg text-[#0A1F15] mb-2 group-hover:text-[#1A4D2E] transition-colors">
                                        {division.name}
                                    </h3>
                                    
                                    <p className="text-[#4A6455] text-sm leading-relaxed flex-grow">
                                        {division.description ? 
                                            (division.description.split(/\s+/).length > 10 
                                                ? division.description.split(/\s+/).slice(0, 10).join(' ') + '...' 
                                                : division.description) 
                                            : ''}
                                    </p>
                                    
                                    <div className="mt-4 pt-3 border-t border-[#e3e3e0] text-[#D4A853] text-[12px] font-bold uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all">
                                        Lihat Detail <span className="text-lg leading-none">&rarr;</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
