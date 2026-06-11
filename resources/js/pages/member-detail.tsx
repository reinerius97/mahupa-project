import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, User, Phone, Mail, Instagram, Linkedin, Briefcase, Calendar } from 'lucide-react';
import Navbar from '@/components/landing/navbar';
import Footer from '@/components/landing/footer';
import type { OrganizationMember } from '@/types';

interface Props {
    member: OrganizationMember;
    settings: Record<string, string | null>;
}

export default function MemberDetail({ member, settings }: Props) {
    return (
        <div className="min-h-screen bg-[#F3F5F4] text-[#0F2318] font-sans selection:bg-[#1A4D2E] selection:text-white flex flex-col">
            <Head title={`${member.name} - MAHUPA`} />
            
            <Navbar settings={settings} />
            
            <main className="flex flex-col items-center w-full px-6 lg:px-8 flex-grow pb-20">
                <div className="w-full max-w-3xl">
                    
                    <Link href="/#structure" className="inline-flex items-center text-sm font-medium text-[#4A6455] hover:text-[#1A4D2E] mb-6 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Kembali ke Struktur
                    </Link>

                    <div className="bg-white rounded-xl shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] overflow-hidden">
                        
                        {/* Header Area */}
                        <div className="h-32 bg-[#1A4D2E] relative">
                            {/* Simple pattern overlay */}
                            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                        </div>

                        {/* Profile Info */}
                        <div className="px-8 pb-12 pt-0 relative">
                            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-end -mt-16 mb-8 relative z-10">
                                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white bg-[#EFECE6] flex items-center justify-center shadow-md shrink-0">
                                    {member.photo ? (
                                        <img src={`/storage/${member.photo}`} alt={member.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <User className="w-12 h-12 text-[#A8C5B0]" />
                                    )}
                                </div>
                                <div className="flex-grow pt-2">
                                    {member.structures && member.structures.length > 0 && (
                                        <span className="inline-block text-[#D4A853] text-xs font-bold uppercase tracking-wider mb-2 border border-[#D4A853]/50 bg-[#D4A853]/10 px-3 py-1 rounded-sm">
                                            {member.structures[0].position}
                                        </span>
                                    )}
                                    <h1 className="text-3xl font-bold text-[#0A1F15] leading-tight mb-1">
                                        {member.name}
                                    </h1>
                                    <p className="text-[#1A4D2E] font-medium flex items-center gap-2">
                                        <Briefcase className="w-4 h-4" /> 
                                        {member.division ? member.division.name : 'Pengurus Inti'}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[#e3e3e0] pt-8">
                                
                                {/* Info Box */}
                                <div className="space-y-6">
                                    <h3 className="font-bold text-lg text-[#0A1F15] border-b border-[#e3e3e0] pb-2">Informasi Anggota</h3>
                                    
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-[#F3F5F4] flex items-center justify-center text-[#4A6455]">
                                                <Briefcase className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[11px] font-bold text-[#4A6455] uppercase tracking-wider">Riwayat Jabatan</p>
                                                <div className="space-y-1 mt-1">
                                                    {member.structures && member.structures.length > 0 ? member.structures.map((s: any) => (
                                                        <p key={s.id} className="text-[#0A1F15] font-medium text-sm">
                                                            {s.position} <span className="text-[#4A6455] font-normal">({s.period})</span>
                                                        </p>
                                                    )) : (
                                                        <p className="text-[#0A1F15] font-medium text-sm">-</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-[#F3F5F4] flex items-center justify-center text-[#4A6455]">
                                                <Calendar className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[11px] font-bold text-[#4A6455] uppercase tracking-wider">Angkatan</p>
                                                <p className="text-[#0A1F15] font-medium">{member.batch || '-'}</p>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-[#F3F5F4] flex items-center justify-center text-[#4A6455]">
                                                <div className={`w-3 h-3 rounded-full ${member.status === 'Aktif' ? 'bg-green-500' : 'bg-[#D4A853]'}`}></div>
                                            </div>
                                            <div>
                                                <p className="text-[11px] font-bold text-[#4A6455] uppercase tracking-wider">Status</p>
                                                <p className="text-[#0A1F15] font-medium">{member.status}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Contacts Box */}
                                <div className="space-y-6">
                                    <h3 className="font-bold text-lg text-[#0A1F15] border-b border-[#e3e3e0] pb-2">Kontak & Sosial</h3>
                                    
                                    <div className="space-y-4">
                                        {member.phone && (
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-[#1A4D2E]/10 flex items-center justify-center text-[#1A4D2E]">
                                                    <Phone className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-[11px] font-bold text-[#4A6455] uppercase tracking-wider">Telepon</p>
                                                    <a href={`tel:${member.phone}`} className="text-[#0A1F15] font-medium hover:text-[#1A4D2E] transition-colors">
                                                        {member.phone}
                                                    </a>
                                                </div>
                                            </div>
                                        )}

                                        {member.email && (
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-[#1A4D2E]/10 flex items-center justify-center text-[#1A4D2E]">
                                                    <Mail className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-[11px] font-bold text-[#4A6455] uppercase tracking-wider">Email</p>
                                                    <a href={`mailto:${member.email}`} className="text-[#0A1F15] font-medium hover:text-[#1A4D2E] transition-colors">
                                                        {member.email}
                                                    </a>
                                                </div>
                                            </div>
                                        )}

                                        {member.instagram_url && (
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-[#1A4D2E]/10 flex items-center justify-center text-[#1A4D2E]">
                                                    <Instagram className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-[11px] font-bold text-[#4A6455] uppercase tracking-wider">Instagram</p>
                                                    <a href={`https://instagram.com/${member.instagram_url}`} target="_blank" rel="noopener noreferrer" className="text-[#0A1F15] font-medium hover:text-[#1A4D2E] transition-colors truncate block max-w-[200px]">
                                                        @{member.instagram_url}
                                                    </a>
                                                </div>
                                            </div>
                                        )}

                                        {member.linkedin_url && (
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-[#1A4D2E]/10 flex items-center justify-center text-[#1A4D2E]">
                                                    <Linkedin className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-[11px] font-bold text-[#4A6455] uppercase tracking-wider">LinkedIn</p>
                                                    <a href={`https://linkedin.com/in/${member.linkedin_url}`} target="_blank" rel="noopener noreferrer" className="text-[#0A1F15] font-medium hover:text-[#1A4D2E] transition-colors truncate block max-w-[200px]">
                                                        {member.linkedin_url}
                                                    </a>
                                                </div>
                                            </div>
                                        )}

                                        {!member.phone && !member.email && !member.instagram_url && !member.linkedin_url && (
                                            <p className="text-sm text-[#4A6455]">Informasi kontak belum ditambahkan.</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                    
                </div>
            </main>
            
            <Footer settings={settings} />
        </div>
    );
}
