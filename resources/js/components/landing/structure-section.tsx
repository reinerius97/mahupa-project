import { Link, router } from '@inertiajs/react';
import { User, ChevronDown } from 'lucide-react';
import type { OrganizationMember } from '@/types';

interface Props {
    structures: any[];
    currentPeriod: string;
    availablePeriods: string[];
}

export default function StructureSection({ structures, currentPeriod, availablePeriods }: Props) {
    const leadership = structures.filter(s => !s.member.division_id);
    const divisionalMembers = structures.filter(s => s.member.division_id);

    const handlePeriodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        router.get('/', { period: e.target.value }, { preserveState: true, preserveScroll: true });
    };

    return (
        <section id="structure" className="flex w-full items-center justify-center py-8">
            <div className="w-full max-w-5xl">
                
                <div className="mb-8 border-b border-[#e3e3e0] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold uppercase tracking-wide text-[#0A1F15] mb-1">Struktur Organisasi</h2>
                        <p className="text-[#4A6455] font-medium text-sm tracking-widest">Badan Pengurus Harian MAHUPA</p>
                    </div>
                    <div className="relative inline-flex items-center">
                        <select 
                            value={currentPeriod}
                            onChange={handlePeriodChange}
                            className="appearance-none cursor-pointer rounded-sm border border-[#1A4D2E]/20 bg-[#1A4D2E]/5 hover:bg-[#1A4D2E]/10 px-3 py-1 pr-7 text-xs font-semibold tracking-wider text-[#1A4D2E] uppercase transition-colors outline-none focus:ring-2 focus:ring-[#1A4D2E]/50"
                        >
                            {availablePeriods.map(period => (
                                <option key={period} value={period}>
                                    Periode {period}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-2 w-3.5 h-3.5 text-[#1A4D2E] pointer-events-none" />
                    </div>
                </div>

                {structures.length === 0 ? (
                    <div className="bg-white p-8 rounded-lg shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] flex items-center justify-center text-sm text-[#4A6455]">
                        Belum ada anggota yang ditambahkan untuk periode ini.
                    </div>
                ) : (
                    <div className="space-y-12">
                        {/* Leadership */}
                        {leadership.length > 0 && (
                            <div>
                                <h3 className="font-semibold text-lg mb-6 border-b-2 border-[#D4A853] pb-2 inline-block text-[#0A1F15]">Pengurus Inti</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                    {leadership.map((structure) => (
                                        <Link href={`/members/${structure.member.id}`} key={structure.id} className="group flex bg-white rounded-lg p-5 shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] hover:shadow-[inset_0px_0px_0px_1px_rgba(26,77,46,0.5)] items-center gap-4 cursor-pointer transition-all">
                                            <div className="w-14 h-14 shrink-0 rounded-full overflow-hidden border-2 border-[#D4A853] bg-[#EFECE6] flex items-center justify-center">
                                                {structure.member.photo ? (
                                                    <img src={`/storage/${structure.member.photo}`} alt={structure.member.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <User className="w-6 h-6 text-[#A8C5B0]" />
                                                )}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-[#D4A853] text-[11px] font-bold uppercase tracking-wider mb-1 border-b border-[#e3e3e0] pb-1">
                                                    {structure.position}
                                                </span>
                                                <span className="font-semibold text-[14px] text-[#0A1F15] mt-1 leading-tight group-hover:text-[#1A4D2E] transition-colors">
                                                    {structure.member.name}
                                                </span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Divisional Members */}
                        {divisionalMembers.length > 0 && (
                            <div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                    {divisionalMembers.map((structure) => (
                                        <Link href={`/members/${structure.member.id}`} key={structure.id} className="group flex bg-white rounded-lg p-5 shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] hover:shadow-[inset_0px_0px_0px_1px_rgba(26,77,46,0.5)] items-center gap-4 cursor-pointer transition-all">
                                            <div className="w-14 h-14 shrink-0 rounded-full overflow-hidden border-2 border-[#1A4D2E] bg-[#EFECE6] flex items-center justify-center">
                                                {structure.member.photo ? (
                                                    <img src={`/storage/${structure.member.photo}`} alt={structure.member.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <User className="w-6 h-6 text-[#A8C5B0]" />
                                                )}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-[#1A4D2E] text-[11px] font-bold uppercase tracking-wider mb-1 border-b border-[#e3e3e0] pb-1">
                                                    {structure.position}
                                                </span>
                                                <span className="font-semibold text-[14px] text-[#0A1F15] mt-1 leading-tight group-hover:text-[#1A4D2E] transition-colors">
                                                    {structure.member.name}
                                                </span>
                                                <span className="text-[#4A6455] text-[11px] mt-0.5">
                                                    Divisi {structure.member.division?.name || '-'}
                                                </span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
