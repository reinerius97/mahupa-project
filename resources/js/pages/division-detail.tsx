import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, User } from 'lucide-react';
import Navbar from '@/components/landing/navbar';
import Footer from '@/components/landing/footer';
import type { Division, OrganizationMember } from '@/types';

interface Props {
    division: Division;
    structures: any[];
    settings: Record<string, string | null>;
}

export default function DivisionDetail({ division, structures, settings }: Props) {
    return (
        <div className="min-h-screen bg-[#F3F5F4] text-[#0F2318] font-sans selection:bg-[#1A4D2E] selection:text-white flex flex-col">
            <Head title={`${division.name} - MAHUPA`} />
            
            <Navbar settings={settings} />
            
            <main className="flex flex-col items-center w-full px-6 lg:px-8 flex-grow pb-20">
                <div className="w-full max-w-4xl">
                    
                    <Link href="/#divisions" className="inline-flex items-center text-sm font-medium text-[#4A6455] hover:text-[#1A4D2E] mb-6 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Kembali ke Beranda
                    </Link>

                    <article className="bg-white rounded-xl shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] overflow-hidden mb-12">
                        {/* Cover Image */}
                        {division.image && (
                            <div className="relative w-full h-64 md:h-80 bg-[#EFECE6] border-b border-[#e3e3e0]">
                                <img 
                                    src={`/storage/${division.image}`} 
                                    alt={division.name}
                                    className="w-full h-full object-cover" 
                                />
                            </div>
                        )}

                        {/* Content */}
                        <div className="p-8 md:p-12">
                            <h1 className="text-3xl md:text-4xl font-bold text-[#0A1F15] mb-6 leading-tight border-b-2 border-[#1A4D2E] pb-4 inline-block">
                                {division.name}
                            </h1>
                            
                            <p className="whitespace-pre-line text-[#4A6455] text-base md:text-lg leading-relaxed max-w-3xl">
                                {division.description}
                            </p>
                        </div>
                    </article>

                    {/* Members List */}
                    <div>
                        <h2 className="text-2xl font-bold text-[#0A1F15] mb-6">Anggota Divisi</h2>
                        {structures.length === 0 ? (
                            <div className="bg-white p-8 rounded-lg shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] flex items-center justify-center text-sm text-[#4A6455]">
                                Belum ada anggota yang terdaftar di divisi ini pada periode aktif.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                                {structures.map((structure) => (
                                    <Link href={`/members/${structure.member.id}`} key={structure.id} className="group flex bg-white rounded-lg p-5 shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] hover:shadow-[inset_0px_0px_0px_1px_rgba(26,77,46,0.5)] items-center gap-4 cursor-pointer transition-all">
                                        <div className="w-14 h-14 shrink-0 rounded-full overflow-hidden border-2 border-[#1A4D2E] bg-[#EFECE6] flex items-center justify-center">
                                            {structure.member.photo ? (
                                                <img src={`/storage/${structure.member.photo}`} alt={structure.member.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <User className="w-6 h-6 text-[#A8C5B0]" />
                                            )}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-[14px] text-[#0A1F15] mt-1 leading-tight group-hover:text-[#1A4D2E] transition-colors border-b border-[#e3e3e0] pb-1">
                                                {structure.member.name}
                                            </span>

                                            {structure.member.batch && (
                                                <span className="text-[#1A4D2E] text-[11px] font-bold uppercase tracking-wider mb-1 pt-1">
                                                    Angkatan: {structure.member.batch}
                                                </span>
                                            )}
                                            
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                    
                </div>
            </main>
            
            <Footer settings={settings} />
        </div>
    );
}
